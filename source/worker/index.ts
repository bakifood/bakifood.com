// Worker for bakifood.com: /api/contact is handled here, everything else is static assets.
import site from '../src/data/site.json';
import { handleContact, json } from './contact';
import { cleanup } from './ratelimit';
import type { Ctx, Deps, Env } from './types';

const deps: Deps = {
  fetch: (...args) => fetch(...args),
  now: () => Date.now(),
  log: (code) => console.log(`contact:${code}`),
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      // Form switched off (first release): plain 404, no config checks, no email.
      if (!site.contactFormEnabled) return json(404, { ok: false });
      return handleContact(request, env, deps);
    }
    if (url.pathname.startsWith('/api/')) return json(404, { ok: false });
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  },

  async scheduled(_event: unknown, env: Env, ctx: Ctx): Promise<void> {
    if (env.DB) ctx.waitUntil(cleanup(env.DB, Date.now()));
  },
};
