// Worker "bakifood-cms-auth" (cms-auth/, upstream sveltia-cms-auth pinned): sign-in only for
// our domains, CSRF state checked, secrets never in the repo (02-ky-thuat.md 18.1, 18.4).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import worker from '../../cms-auth/src/index.js';

const DIR = path.resolve(__dirname, '../../cms-auth');
const wrangler = JSON.parse(
  readFileSync(path.join(DIR, 'wrangler.jsonc'), 'utf8')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/,(\s*[}\]])/g, '$1'),
);
const env = {
  ALLOWED_DOMAINS: wrangler.vars.ALLOWED_DOMAINS as string,
  GITHUB_CLIENT_ID: 'test-client-id',
  GITHUB_CLIENT_SECRET: 'test-client-secret',
};
const BASE = 'https://bakifood-cms-auth.example.workers.dev';
const call = (p: string, init?: RequestInit, e: Record<string, string> = env) =>
  worker.fetch(new Request(BASE + p, init), e);

describe('cms-auth configuration', () => {
  it('ALLOWED_DOMAINS lists only the live CMS hosts: .com and the .vn staging address (review N2)', () => {
    // cms.bakifood.vn is added only on go-live day, after its custom domain is attached.
    expect(env.ALLOWED_DOMAINS).toBe('cms.bakifood.com,bakifood-vn-cms.bakifood-com.workers.dev');
    expect(env.ALLOWED_DOMAINS).not.toContain('cms.bakifood.vn');
  });

  it('no per-request logs are kept (review G3)', () => {
    expect(wrangler.observability).toEqual({ enabled: false });
  });

  it('no client id or secret in wrangler.jsonc', () => {
    expect(wrangler.vars).not.toHaveProperty('GITHUB_CLIENT_ID');
    expect(wrangler.vars).not.toHaveProperty('GITHUB_CLIENT_SECRET');
  });
});

describe('cms-auth worker', () => {
  it('redirects to GitHub for cms.bakifood.com with a CSRF state cookie', async () => {
    const res = await call('/auth?provider=github&site_id=cms.bakifood.com');
    expect(res.status).toBe(302);
    const loc = new URL(res.headers.get('Location')!);
    expect(loc.origin + loc.pathname).toBe('https://github.com/login/oauth/authorize');
    expect(loc.searchParams.get('client_id')).toBe('test-client-id');
    const state = loc.searchParams.get('state')!;
    expect(state).toMatch(/^[0-9a-f]{32}$/);
    const cookie = res.headers.get('Set-Cookie')!;
    expect(cookie).toContain(`csrf-token=github_${state}`);
    expect(cookie).toMatch(/HttpOnly/);
    expect(cookie).toMatch(/Secure/);
  });

  it.each(['evil.com', 'bakifood.com', 'cms.bakifood.com.evil.com', 'xcms.bakifood.com', ''])(
    'refuses site_id "%s"',
    async (site) => {
      const res = await call(`/auth?provider=github&site_id=${site}`);
      expect(res.status).toBe(200);
      expect(await res.text()).toContain('UNSUPPORTED_DOMAIN');
    },
  );

  it('reports a missing client secret instead of redirecting', async () => {
    const res = await call('/auth?provider=github&site_id=cms.bakifood.com', undefined, {
      ALLOWED_DOMAINS: env.ALLOWED_DOMAINS,
    });
    expect(await res.text()).toContain('MISCONFIGURED_CLIENT');
  });

  it('rejects a callback whose state does not match the cookie (CSRF)', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const res = await call('/callback?code=abc&state=' + 'a'.repeat(32), {
      headers: { Cookie: 'csrf-token=github_' + 'b'.repeat(32) },
    });
    expect(await res.text()).toContain('CSRF_DETECTED');
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it('hands the token only to a trusted window and never caches the page', async () => {
    const state = 'c'.repeat(32);
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(Response.json({ access_token: 'gho_secret_token' }));
    const res = await call(`/callback?code=abc&state=${state}`, {
      headers: { Cookie: `csrf-token=github_${state}` },
    });
    const html = await res.text();
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    // The page only posts the token to an opener whose origin matches ALLOWED_DOMAINS
    expect(html).toContain('if (hasToken && trustedPatterns.length && !isTrusted(origin))');
    expect(html).toContain('"^cms\\\\.bakifood\\\\.com$"');
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe('https://github.com/login/oauth/access_token');
    expect(JSON.parse(String(init!.body))).toMatchObject({
      code: 'abc',
      client_id: 'test-client-id',
    });
    fetchSpy.mockRestore();
  });

  it('refuses token refresh from another origin', async () => {
    const res = await call('/auth', {
      method: 'POST',
      headers: { Origin: 'https://evil.com', 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: 'x' }),
    });
    expect(res.status).toBe(403);
  });

  it('404 for anything else', async () => {
    expect((await call('/')).status).toBe(404);
  });
});
