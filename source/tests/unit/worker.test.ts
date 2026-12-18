import { describe, expect, it, vi } from 'vitest';
import { handleContact } from '../../worker/contact';
import { buildEmail, vnDateTime } from '../../worker/email';
import { ipBlock, vnDay } from '../../worker/ratelimit';
import type { D1Database, Deps, Env } from '../../worker/types';

/** In-memory stand-in for the two D1 statements used by ratelimit.ts. */
function fakeDb(): D1Database & { rate: { k: string; ts: number }[]; daily: Map<string, number> } {
  const rate: { k: string; ts: number }[] = [];
  const daily = new Map<string, number>();
  return {
    rate,
    daily,
    prepare(sql: string) {
      let args: unknown[] = [];
      const stmt = {
        bind(...v: unknown[]) {
          args = v;
          return stmt;
        },
        async run() {
          if (sql.includes('INSERT INTO contact_rate')) {
            const [k, ts, win, max] = args as [string, number, number, number];
            const n = rate.filter((r) => r.k === k && r.ts > ts - win).length;
            if (n >= max) return { meta: { changes: 0 } };
            rate.push({ k, ts });
            return { meta: { changes: 1 } };
          }
          if (sql.includes('INSERT INTO daily_send')) {
            const [day, cap] = args as [string, number];
            const c = daily.get(day) ?? 0;
            if (c >= cap) return { meta: { changes: 0 } };
            daily.set(day, c + 1);
            return { meta: { changes: 1 } };
          }
          return { meta: { changes: 0 } };
        },
      };
      return stmt;
    },
  };
}

const ORIGIN = 'https://bakifood.com';
const valid = {
  name: 'Nguyễn Văn A',
  phone: '0777 333 868',
  email: 'a@example.com',
  need: 'hop-tac-gia-cong',
  message: 'Xin báo giá',
  consent: true,
  page: '/lien-he/',
  website: '',
  token: 'tok',
};

function req(body: unknown, init: { origin?: string | null; type?: string; method?: string } = {}) {
  const headers: Record<string, string> = {
    'Content-Type': init.type ?? 'application/json',
    'CF-Connecting-IP': '203.0.113.9',
  };
  if (init.origin !== null) headers.Origin = init.origin ?? ORIGIN;
  const method = init.method ?? 'POST';
  return new Request('https://bakifood.com/api/contact', {
    method,
    headers,
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

function setup(over: Partial<Env> = {}) {
  const logs: string[] = [];
  const sent: { url: string; body: Record<string, unknown> }[] = [];
  const fetchMock = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    const u = String(url);
    const body = JSON.parse(String(init?.body ?? '{}'));
    if (u.includes('siteverify'))
      return Response.json({
        success: body.response === 'tok',
        hostname: 'bakifood.com',
        action: 'contact',
      });
    sent.push({ url: u, body });
    return new Response('{}', { status: 200 });
  });
  const deps: Deps = {
    fetch: fetchMock as unknown as typeof fetch,
    now: () => Date.UTC(2026, 11, 18, 3, 5),
    log: (c) => logs.push(c),
  };
  const db = fakeDb();
  const env: Env = {
    ENV: 'production',
    DB: db,
    CONTACT_TO: 'bakerbakingfood@gmail.com',
    ALLOWED_ORIGINS: ORIGIN,
    ALLOWED_HOSTNAMES: 'bakifood.com',
    RATE_LIMIT_MAX: '10',
    RATE_LIMIT_WINDOW_SEC: '600',
    DAILY_SEND_CAP: '80',
    RESEND_API_KEY: 're_x',
    TURNSTILE_SECRET_KEY: 'real-secret',
    IP_HASH_SALT: 'salt',
    ...over,
  };
  return { env, deps, logs, sent, db };
}

describe('POST /api/contact', () => {
  it('sends one text email and returns 200', async () => {
    const { env, deps, logs, sent } = setup();
    const res = await handleContact(req(valid), env, deps);
    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(sent).toHaveLength(1);
    expect(sent[0].body).toMatchObject({
      to: ['bakerbakingfood@gmail.com'],
      reply_to: 'a@example.com',
      subject: '[Bakifood.com] Hợp tác gia công - Nguyễn Văn A',
    });
    expect(sent[0].body.html).toBeUndefined();
    expect(logs).toEqual(['ok']);
  });

  it('rejects wrong method, content type, origin, size', async () => {
    const { env, deps, sent } = setup();
    expect((await handleContact(req(valid, { method: 'GET' }), env, deps)).status).toBe(405);
    expect((await handleContact(req(valid, { type: 'text/plain' }), env, deps)).status).toBe(415);
    expect((await handleContact(req(valid, { origin: null }), env, deps)).status).toBe(403);
    expect(
      (await handleContact(req(valid, { origin: 'https://evil.com' }), env, deps)).status,
    ).toBe(403);
    const big = { ...valid, message: 'a'.repeat(11 * 1024) };
    expect((await handleContact(req(big), env, deps)).status).toBe(413);
    expect((await handleContact(req('{bad json'), env, deps)).status).toBe(400);
    expect(sent).toHaveLength(0);
  });

  it('returns field error codes only; consent must be literally true', async () => {
    const { env, deps } = setup();
    const res = await handleContact(req({ ...valid, phone: '123', consent: 'on' }), env, deps);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({
      ok: false,
      errors: { phone: 'invalid', consent: 'required' },
    });
  });

  it('honeypot: fake 200, no email, no Turnstile call', async () => {
    const { env, deps, logs, sent } = setup();
    const res = await handleContact(req({ ...valid, website: 'http://spam' }), env, deps);
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(0);
    expect(logs).toEqual(['honeypot']);
  });

  it('Turnstile failure: 403, nothing written to D1', async () => {
    const { env, deps, sent, db } = setup();
    const res = await handleContact(req({ ...valid, token: 'bad' }), env, deps);
    expect(res.status).toBe(403);
    expect(sent).toHaveLength(0);
    expect((db as ReturnType<typeof fakeDb>).rate).toHaveLength(0);
  });

  it('rate limit: 11th request from the same IP gets 429 and no email', async () => {
    const { env, deps, sent } = setup();
    for (let i = 0; i < 10; i++)
      expect((await handleContact(req(valid), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid), env, deps)).status).toBe(429);
    expect(sent).toHaveLength(10);
  });

  it('daily cap: 503 when reached', async () => {
    const { env, deps, sent } = setup({ DAILY_SEND_CAP: '1' });
    expect((await handleContact(req(valid), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid), env, deps)).status).toBe(503);
    expect(sent).toHaveLength(1);
  });

  it('Resend error: 502', async () => {
    const { env, deps } = setup();
    deps.fetch = (async (url: string) =>
      String(url).includes('siteverify')
        ? Response.json({ success: true, hostname: 'bakifood.com', action: 'contact' })
        : new Response('', { status: 500 })) as unknown as typeof fetch;
    expect((await handleContact(req(valid), env, deps)).status).toBe(502);
  });

  it('production refuses test keys or missing secrets (500, no email)', async () => {
    for (const over of [
      { TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' },
      { TURNSTILE_TEST_MODE: '1' },
      { RESEND_API_KEY: undefined },
    ]) {
      const { env, deps, sent, logs } = setup(over);
      expect((await handleContact(req(valid), env, deps)).status).toBe(500);
      expect(sent).toHaveLength(0);
      expect(logs).toEqual(['config_error']);
    }
  });

  it('development without keys: fake 200, nothing sent', async () => {
    const { env, deps, sent, logs } = setup({
      ENV: 'development',
      RESEND_API_KEY: undefined,
      TURNSTILE_SECRET_KEY: undefined,
      DB: undefined,
    });
    const res = await handleContact(req({ ...valid, token: undefined }), env, deps);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, dev: true });
    expect(sent).toHaveLength(0);
    expect(logs).toEqual(['dev_fake']);
  });

  it('staging without Turnstile secret is a config error, not a fake success', async () => {
    const { env, deps } = setup({ ENV: 'staging', TURNSTILE_SECRET_KEY: undefined });
    expect((await handleContact(req(valid), env, deps)).status).toBe(500);
  });
});

describe('helpers', () => {
  it('ipBlock keeps IPv4 and reduces IPv6 to /64', () => {
    expect(ipBlock('203.0.113.9')).toBe('203.0.113.9');
    expect(ipBlock('2001:db8:85a3:1:2:3:4:5')).toBe('2001:db8:85a3:1');
    expect(ipBlock('2001:db8::1')).toBe('2001:db8:0:0');
    expect(ipBlock('2001:0DB8:0000:0001::')).toBe('2001:db8:0:1');
  });
  it('Vietnam time formatting', () => {
    const t = Date.UTC(2026, 11, 18, 17, 30);
    expect(vnDay(t)).toBe('2026-12-19');
    expect(vnDateTime(t)).toBe('19/12/2026 00:30');
  });
  it('email: blanks shown as "(không nhập)", no reply_to for bad email, subject ≤150', () => {
    const e = buildEmail(
      {
        name: 'X'.repeat(200),
        phone: '0777333868',
        email: '',
        company: '',
        need: 'tu-van-san-pham',
        message: '',
        consent: true,
        page: '',
        website: '',
      },
      'to@x.vn',
      0,
    );
    expect(e.subject.length).toBeLessThanOrEqual(150);
    expect(e.reply_to).toBeUndefined();
    expect(e.text).toContain('Email: (không nhập)');
    expect(e.text).toContain('Trang gửi form: (không xác định)');
    expect(e.text.split('\n')[0]).toContain('chưa được xác minh');
  });
});
