// Runs inside workerd with a real local D1 (vitest.workers.config.ts). Turnstile and Resend are
// replaced through the injected `deps.fetch`, so no network call leaves the test.
import { env as testEnv } from 'cloudflare:test';
import { beforeEach, describe, expect, it } from 'vitest';
import { handleContact } from '../../worker/contact';
import { buildEmail, vnDateTime } from '../../worker/email';
import { ipBlock, sha256Hex, vnDay } from '../../worker/ratelimit';
import type { D1Database, Deps, Env } from '../../worker/types';

const ORIGIN = 'https://bakifood.com';
const IP = '203.0.113.9';
const valid = {
  name: 'Nguyễn Văn A',
  phone: '0777 333 868',
  email: 'a@example.com',
  need: 'dat-qua-so-luong',
  products: 'Set quà Tết Khai Hoa Phú Quý',
  quantity: '1.000',
  address: 'Cầu Giấy, Hà Nội',
  message: 'Xin báo giá',
  consent: true,
  page: '/lien-he/',
  website: '',
  token: 'tok',
};

async function rows(table: 'contact_rate' | 'daily_send'): Promise<number> {
  const r = (await (
    testEnv.DB as unknown as {
      prepare(s: string): { first(): Promise<{ n: number }> };
    }
  )
    .prepare(`SELECT COUNT(*) AS n FROM ${table}`)
    .first()) as { n: number };
  return r.n;
}

beforeEach(async () => {
  await testEnv.DB.prepare('DELETE FROM contact_rate').run();
  await testEnv.DB.prepare('DELETE FROM daily_send').run();
});

type ReqInit = {
  origin?: string | null;
  type?: string;
  method?: string;
  ip?: string;
  headers?: Record<string, string>;
  rawBody?: BodyInit;
};
function req(body: unknown, init: ReqInit = {}) {
  const headers: Record<string, string> = {
    'Content-Type': init.type ?? 'application/json',
    'CF-Connecting-IP': init.ip ?? IP,
    ...init.headers,
  };
  if (init.origin !== null) headers.Origin = init.origin ?? ORIGIN;
  const method = init.method ?? 'POST';
  const hasBody = method === 'POST';
  return new Request('https://bakifood.com/api/contact', {
    method,
    headers,
    body: hasBody
      ? (init.rawBody ?? (typeof body === 'string' ? body : JSON.stringify(body)))
      : undefined,
  });
}

interface Verify {
  success?: boolean;
  hostname?: string;
  action?: string;
}
function setup(over: Partial<Env> = {}, verify: (token: string) => Verify = defaultVerify) {
  const logs: string[] = [];
  const sent: { body: Record<string, unknown>; headers: Headers }[] = [];
  const fetchFn = async (url: string | URL | Request, init?: RequestInit) => {
    const u = String(url);
    const body = JSON.parse(String(init?.body ?? '{}'));
    if (u.includes('siteverify')) return Response.json(verify(body.response));
    // Yield so parallel requests really interleave on D1.
    await new Promise((r) => setTimeout(r, 1));
    sent.push({ body, headers: new Headers(init?.headers) });
    return new Response('{}', { status: 200 });
  };
  const deps: Deps = {
    fetch: fetchFn as typeof fetch,
    now: () => Date.UTC(2026, 11, 18, 3, 5),
    log: (c) => logs.push(c),
  };
  const env: Env = {
    ENV: 'production',
    DB: testEnv.DB,
    CONTACT_TO: 'sales@example.com, Boss@Example.com',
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
  return { env, deps, logs, sent };
}
function defaultVerify(token: string): Verify {
  return { success: token === 'tok', hostname: 'bakifood.com', action: 'contact' };
}

describe('POST /api/contact (workerd + D1)', () => {
  it('sends one text email with Idempotency-Key and returns 200', async () => {
    const { env, deps, logs, sent } = setup();
    const res = await handleContact(req(valid), env, deps);
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toBe('application/json; charset=utf-8');
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(sent).toHaveLength(1);
    expect(sent[0].body).toMatchObject({
      to: ['sales@example.com', 'boss@example.com'],
      reply_to: 'a@example.com',
      subject: '[Bakifood.com] Liên hệ tư vấn - Đặt quà – mua số lượng - Nguyễn Văn A',
    });
    expect(sent[0].body.text).toContain('Số lượng: 1.000');
    expect(sent[0].body.text).toContain('Địa chỉ/khu vực giao: Cầu Giấy, Hà Nội');
    expect(sent[0].body.html).toBeUndefined();
    expect(sent[0].headers.get('Idempotency-Key')).toBe(await sha256Hex('tok'));
    expect(logs).toEqual(['ok']);
    expect(await rows('contact_rate')).toBe(1);
    expect(await rows('daily_send')).toBe(1);
  });

  it('rejects OPTIONS/GET, wrong content type, missing or foreign Origin, bad JSON', async () => {
    const { env, deps, sent } = setup();
    expect((await handleContact(req(valid, { method: 'OPTIONS' }), env, deps)).status).toBe(405);
    expect((await handleContact(req(valid, { method: 'GET' }), env, deps)).status).toBe(405);
    expect((await handleContact(req(valid, { type: 'text/plain' }), env, deps)).status).toBe(415);
    expect(
      (await handleContact(req(valid, { type: 'Application/JSON; charset=utf-8' }), env, deps))
        .status,
    ).toBe(200);
    expect((await handleContact(req(valid, { origin: null }), env, deps)).status).toBe(403);
    expect(
      (await handleContact(req(valid, { origin: 'https://bakifood.com.evil.com' }), env, deps))
        .status,
    ).toBe(403);
    expect((await handleContact(req('{bad json'), env, deps)).status).toBe(400);
    expect((await handleContact(req('[1]'), env, deps)).status).toBe(400);
    expect(sent).toHaveLength(1);
  });

  it('counts real bytes: > 10 KB is 413 even when Content-Length lies', async () => {
    const { env, deps, sent } = setup();
    const big = JSON.stringify({ ...valid, message: 'a'.repeat(11 * 1024) });
    expect((await handleContact(req(null, { rawBody: big }), env, deps)).status).toBe(413);
    // Streamed body with a small declared length.
    const bytes = new TextEncoder().encode(big);
    const stream = new ReadableStream<Uint8Array>({
      start(c) {
        for (let i = 0; i < bytes.length; i += 1024) c.enqueue(bytes.slice(i, i + 1024));
        c.close();
      },
    });
    let lying: Request;
    try {
      lying = req(null, { rawBody: stream, headers: { 'Content-Length': '100' } });
    } catch {
      lying = req(null, { rawBody: stream });
    }
    expect((await handleContact(lying, env, deps)).status).toBe(413);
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

  it('rejects quantity outside 1..100 000 and non-ASCII email domains', async () => {
    const { env, deps, sent } = setup();
    for (const [over, errors] of [
      [{ quantity: '0' }, { quantity: 'invalid' }],
      [{ quantity: '100001' }, { quantity: 'invalid' }],
      [{ quantity: '2,5' }, { quantity: 'invalid' }],
      [{ quantity: -3 }, { quantity: 'invalid' }],
      [{ email: 'ban@bánh.vn' }, { email: 'invalid' }],
      [{ email: 'bán@banh.vn' }, { email: 'invalid' }],
      [{ need: 'qua-tang-doanh-nghiep' }, { need: 'invalid' }],
    ] as const) {
      const res = await handleContact(req({ ...valid, ...over }), env, deps);
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ ok: false, errors });
    }
    expect(sent).toHaveLength(0);
  });

  it('honeypot: fake 200, no Turnstile, no email, no D1 row', async () => {
    const { env, deps, logs, sent } = setup();
    const res = await handleContact(req({ ...valid, website: 'http://spam' }), env, deps);
    expect(res.status).toBe(200);
    expect(sent).toHaveLength(0);
    expect(logs).toEqual(['honeypot']);
    expect(await rows('contact_rate')).toBe(0);
  });

  it('no Turnstile token: 403 and nothing written to D1', async () => {
    const { env, deps, sent } = setup();
    const res = await handleContact(req({ ...valid, token: undefined }), env, deps);
    expect(res.status).toBe(403);
    expect(sent).toHaveLength(0);
    expect(await rows('contact_rate')).toBe(0);
    expect(await rows('daily_send')).toBe(0);
  });

  it('Turnstile with wrong hostname or action: 403', async () => {
    for (const v of [
      { success: true, hostname: 'evil.com', action: 'contact' },
      { success: true, hostname: 'bakifood.com', action: 'login' },
    ]) {
      const { env, deps, sent, logs } = setup({}, () => v);
      expect((await handleContact(req(valid), env, deps)).status).toBe(403);
      expect(sent).toHaveLength(0);
      expect(logs).toEqual(['turnstile_fail']);
    }
  });

  it('TURNSTILE_TEST_MODE only skips hostname/action on staging when exactly "1"', async () => {
    const wrongHost = () => ({ success: true, hostname: 'example.com', action: '' });
    const on = setup({ ENV: 'staging', TURNSTILE_TEST_MODE: '1' }, wrongHost);
    expect((await handleContact(req(valid), on.env, on.deps)).status).toBe(200);
    const off = setup({ ENV: 'staging', TURNSTILE_TEST_MODE: 'true' }, wrongHost);
    expect((await handleContact(req(valid), off.env, off.deps)).status).toBe(403);
  });

  it('rate limit: 11th request from the same IP gets 429 and no email', async () => {
    const { env, deps, sent, logs } = setup();
    for (let i = 0; i < 10; i++)
      expect((await handleContact(req(valid), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid), env, deps)).status).toBe(429);
    expect(sent).toHaveLength(10);
    expect(logs.at(-1)).toBe('rate_limited');
    // Another IP is not affected.
    expect((await handleContact(req(valid, { ip: '198.51.100.1' }), env, deps)).status).toBe(200);
  });

  it('N+5 parallel requests call Resend only N times (atomic SQL)', async () => {
    const { env, deps, sent } = setup({ RATE_LIMIT_MAX: '3' });
    const results = await Promise.all(
      Array.from({ length: 8 }, () => handleContact(req(valid), env, deps)),
    );
    const codes = results.map((r) => r.status).sort();
    expect(codes.filter((c) => c === 200)).toHaveLength(3);
    expect(codes.filter((c) => c === 429)).toHaveLength(5);
    expect(sent).toHaveLength(3);
    expect(await rows('contact_rate')).toBe(3);
  });

  it('IPv6 addresses in the same /64 share one counter', async () => {
    const { env, deps } = setup({ RATE_LIMIT_MAX: '2' });
    const a = { ip: '2001:db8:1:2::1' };
    const b = { ip: '2001:db8:1:2:ffff:ffff:ffff:ffff' };
    const c = { ip: '2001:db8:1:3::1' };
    expect((await handleContact(req(valid, a), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid, b), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid, a), env, deps)).status).toBe(429);
    expect((await handleContact(req(valid, c), env, deps)).status).toBe(200);
  });

  it('daily cap: 503 when reached', async () => {
    const { env, deps, sent, logs } = setup({ DAILY_SEND_CAP: '1' });
    expect((await handleContact(req(valid), env, deps)).status).toBe(200);
    expect((await handleContact(req(valid, { ip: '198.51.100.2' }), env, deps)).status).toBe(503);
    expect(sent).toHaveLength(1);
    expect(logs.at(-1)).toBe('daily_cap');
  });

  it('D1 error: still sends, logs ratelimit_unavailable', async () => {
    const broken: D1Database = {
      prepare() {
        throw new Error('D1 down');
      },
    };
    const { env, deps, sent, logs } = setup({ DB: broken });
    expect((await handleContact(req(valid), env, deps)).status).toBe(200);
    expect(sent).toHaveLength(1);
    expect(logs).toEqual(['ratelimit_unavailable', 'ok']);
  });

  it('Resend error: 502 with the HTTP code only', async () => {
    const { env, deps, logs } = setup();
    deps.fetch = (async (url: string) =>
      String(url).includes('siteverify')
        ? Response.json({ success: true, hostname: 'bakifood.com', action: 'contact' })
        : new Response('secret body', { status: 500 })) as unknown as typeof fetch;
    expect((await handleContact(req(valid), env, deps)).status).toBe(502);
    expect(logs).toEqual(['resend_error 500']);
  });

  it('logs never contain form data or the IP', async () => {
    const all: string[] = [];
    for (const body of [
      valid,
      { ...valid, phone: 'x' },
      { ...valid, website: 'spam' },
      { ...valid, token: 'bad' },
    ]) {
      const { env, deps, logs } = setup();
      await handleContact(req(body), env, deps);
      all.push(...logs);
    }
    const text = all.join('\n');
    for (const secret of ['Nguyễn', '0777', 'a@example.com', 'Công ty', 'báo giá', IP, 'spam'])
      expect(text).not.toContain(secret);
  });

  it('config guard: production refuses test keys, missing secrets or missing D1', async () => {
    for (const over of [
      { TURNSTILE_SECRET_KEY: '1x0000000000000000000000000000000AA' },
      { TURNSTILE_TEST_MODE: '1' },
      { RESEND_API_KEY: undefined },
      { IP_HASH_SALT: undefined },
      { DB: undefined },
      // Missing/unknown ENV follows production rules.
      { ENV: undefined, TURNSTILE_TEST_MODE: '1' },
      { ENV: 'prod', DB: undefined },
    ] as Partial<Env>[]) {
      const { env, deps, sent, logs } = setup(over);
      expect((await handleContact(req(valid), env, deps)).status).toBe(500);
      expect(sent).toHaveLength(0);
      expect(logs).toEqual(['config_error']);
    }
  });

  it('config guard: staging with empty/invalid CONTACT_TO or ALLOWED_ORIGINS is a config error', async () => {
    for (const over of [
      { CONTACT_TO: '' },
      { CONTACT_TO: ' , ' },
      { CONTACT_TO: 'sales@example.com, not-an-email' },
      { CONTACT_TO: 'sales@example.com\nBcc: x@evil.com' },
      { CONTACT_TO: 'ban@bánh.vn' },
      { ALLOWED_ORIGINS: '' },
      { TURNSTILE_SECRET_KEY: '' },
    ]) {
      const { env, deps, sent } = setup({ ENV: 'staging', ...over });
      expect((await handleContact(req(valid), env, deps)).status).toBe(500);
      expect(sent).toHaveLength(0);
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
  it('email: field order, blanks, no reply_to for bad email, subject ≤150 without controls', () => {
    const e = buildEmail(
      {
        name: 'X'.repeat(200),
        phone: '0777333868',
        email: '',
        need: 'tu-van-san-pham',
        products: '',
        quantity: null,
        address: '',
        message: '',
        consent: true,
        page: '',
        website: '',
      },
      ['to@x.vn'],
      0,
    );
    expect(e.subject.length).toBeLessThanOrEqual(150);
    expect(e.subject).not.toMatch(/\p{Cc}/u);
    expect(e.reply_to).toBeUndefined();
    const lines = e.text.split('\n');
    expect(lines[0]).toContain('chưa được xác minh');
    expect(lines.slice(2).map((l) => l.split(':')[0])).toEqual([
      'Nhu cầu',
      'Họ tên',
      'Số điện thoại',
      'Email',
      'Sản phẩm quan tâm',
      'Số lượng',
      'Địa chỉ/khu vực giao',
      'Nội dung',
      'Đã đồng ý',
      'Trang gửi form',
      'Thời gian gửi',
    ]);
    expect(e.subject).toBe(
      `[Bakifood.com] Liên hệ tư vấn - Tư vấn sản phẩm - ${'X'.repeat(200)}`.slice(0, 150),
    );
    expect(e.text).toContain('Đã đồng ý: Có');
    expect(e.text).toContain('Số lượng: (không nhập)');
    expect(e.text).toContain('Email: (không nhập)');
    expect(e.text).toContain('Trang gửi form: (không xác định)');
  });
});

describe('worker entry', () => {
  it('/api/contact answers a plain 404 while the form is switched off', async () => {
    const { default: worker } = await import('../../worker/index');
    const { default: site } = await import('../../src/data/site.json');
    const res = await worker.fetch(req(valid), {});
    if (site.contactFormEnabled) expect(res.status).not.toBe(404);
    else {
      expect(res.status).toBe(404);
      expect(res.headers.get('Cache-Control')).toBe('no-store');
    }
    expect((await worker.fetch(new Request('https://bakifood.com/api/x'), {})).status).toBe(404);
  });
});
