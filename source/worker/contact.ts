// POST /api/contact (02-ky-thuat.md 10.3). Steps run in order and stop at the first failure.
// Logs only result codes (10.5): never form fields, IPs, error messages or provider bodies.
//
// Dev mode: when ENV === "development" and a key/binding is missing, the matching step is
// skipped; with no RESEND_API_KEY the Worker answers 200 without sending (log "dev_fake").
// Outside development a missing key is a config error (500), never a fake success.
import { validateContact, type ContactErrors } from '../src/lib/contact-form';
import { buildEmail, parseRecipients, sendResend } from './email';
import { ipBlock, sha256Hex, takeDailySlot, takeRateSlot, vnDay } from './ratelimit';
import type { Deps, Env } from './types';

const MAX_BODY = 10 * 1024;
const TEST_SECRET = /^[123]x0000/;

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

const list = (v: string | undefined) =>
  (v ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
const num = (v: string | undefined, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : d;
};

async function readBody(request: Request): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(size);
  let o = 0;
  for (const c of chunks) {
    out.set(c, o);
    o += c.byteLength;
  }
  return out;
}

async function verifyTurnstile(env: Env, deps: Deps, token: string, ip: string): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  try {
    const res = await deps.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
      signal: AbortSignal.timeout(5_000),
    });
    const out = (await res.json()) as { success?: boolean; hostname?: string; action?: string };
    if (out.success !== true) return false;
    if (env.TURNSTILE_TEST_MODE === '1') return true;
    return list(env.ALLOWED_HOSTNAMES).includes(out.hostname ?? '') && out.action === 'contact';
  } catch {
    return false;
  }
}

/**
 * 0. Configuration guard. Anything other than ENV=development (including a missing or unknown
 * ENV) must have every secret, binding and recipient; production must never use test keys.
 */
export function configError(env: Env): boolean {
  if (env.ENV === 'development') return false;
  const missing =
    !env.DB ||
    !parseRecipients(env.CONTACT_TO) ||
    !list(env.ALLOWED_ORIGINS).length ||
    !env.RESEND_API_KEY ||
    !env.TURNSTILE_SECRET_KEY ||
    !env.IP_HASH_SALT;
  if (missing) return true;
  if (env.ENV === 'staging') return false;
  return env.TURNSTILE_TEST_MODE !== undefined || TEST_SECRET.test(env.TURNSTILE_SECRET_KEY ?? '');
}

export async function handleContact(request: Request, env: Env, deps: Deps): Promise<Response> {
  const dev = env.ENV === 'development';
  if (configError(env)) {
    deps.log('config_error');
    return json(500, { ok: false });
  }

  // 1. Method, size, content type.
  if (request.method !== 'POST') {
    deps.log('bad_request');
    return json(405, { ok: false });
  }
  const bytes = await readBody(request);
  if (!bytes) {
    deps.log('bad_request');
    return json(413, { ok: false });
  }
  const mediaType = (request.headers.get('Content-Type') ?? '').split(';')[0].trim().toLowerCase();
  if (mediaType !== 'application/json') {
    deps.log('bad_request');
    return json(415, { ok: false });
  }

  // 2. Origin must match exactly.
  const origin = request.headers.get('Origin');
  if (!origin || !list(env.ALLOWED_ORIGINS).includes(origin)) {
    deps.log('forbidden_origin');
    return json(403, { ok: false });
  }

  // 3. Parse + validate (shared rules). Consent must be literally true.
  let raw: unknown;
  try {
    raw = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    deps.log('bad_request');
    return json(400, { ok: false, errors: {} });
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    deps.log('bad_request');
    return json(400, { ok: false, errors: {} });
  }
  const body = raw as Record<string, unknown>;
  const { errors, data } = validateContact(body);
  const errs: ContactErrors = { ...errors };
  if (body.consent !== true) errs.consent = 'required';
  if (Object.keys(errs).length) {
    deps.log('invalid');
    return json(400, { ok: false, errors: errs });
  }

  // 4. Honeypot: pretend success.
  if (data.website) {
    deps.log('honeypot');
    return json(200, { ok: true });
  }

  // 5. Turnstile.
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  const token = typeof body.token === 'string' ? body.token : '';
  if (env.TURNSTILE_SECRET_KEY) {
    if (!(await verifyTurnstile(env, deps, token, ip))) {
      deps.log('turnstile_fail');
      return json(403, { ok: false });
    }
  }

  // 6. Rate limit + daily cap. D1 failure: still send (do not lose the lead).
  const now = deps.now();
  if (env.DB) {
    try {
      const ipKey = await sha256Hex(ipBlock(ip) + (env.IP_HASH_SALT ?? ''));
      const allowed = await takeRateSlot(
        env.DB,
        ipKey,
        Math.floor(now / 1000),
        num(env.RATE_LIMIT_WINDOW_SEC, 600),
        num(env.RATE_LIMIT_MAX, 10),
      );
      if (!allowed) {
        deps.log('rate_limited');
        return json(429, { ok: false });
      }
      if (!(await takeDailySlot(env.DB, vnDay(now), num(env.DAILY_SEND_CAP, 80)))) {
        deps.log('daily_cap');
        return json(503, { ok: false });
      }
    } catch {
      deps.log('ratelimit_unavailable');
    }
  }

  // 7. Send via Resend (or fake in development without a key).
  if (!env.RESEND_API_KEY) {
    if (dev) {
      // Only reachable in development: configError() requires the key elsewhere.
      deps.log('dev_fake');
      return json(200, { ok: true, dev: true });
    }
    deps.log('config_error');
    return json(500, { ok: false });
  }
  const to = parseRecipients(env.CONTACT_TO);
  if (!to) {
    // Only reachable in development (configError() checks the list elsewhere).
    deps.log('config_error');
    return json(500, { ok: false });
  }
  const email = buildEmail(data, to, now);
  const idem = await sha256Hex(token || `${now}-${data.phone}`);
  const status = await sendResend(deps.fetch, env.RESEND_API_KEY, email, idem);
  if (status < 200 || status >= 300) {
    deps.log(`resend_error ${status}`);
    return json(502, { ok: false });
  }

  // 8. Done.
  deps.log('ok');
  return json(200, { ok: true });
}
