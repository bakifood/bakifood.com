// Minimal Cloudflare Workers types used by this Worker (avoids a global types package
// that would clash with the DOM types used by the Astro site).

export interface D1Result {
  meta: { changes: number };
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1Result>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
}
export interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS?: AssetsFetcher;
  DB?: D1Database;
  /** "production" | "staging" | "development" */
  ENV?: string;
  /** Secret: comma separated recipient addresses (never in wrangler.jsonc / git). */
  CONTACT_TO?: string;
  /** Comma separated exact origins, e.g. "https://bakifood.com". */
  ALLOWED_ORIGINS?: string;
  /** Comma separated hostnames accepted in the Turnstile response. */
  ALLOWED_HOSTNAMES?: string;
  RATE_LIMIT_MAX?: string;
  RATE_LIMIT_WINDOW_SEC?: string;
  DAILY_SEND_CAP?: string;
  TURNSTILE_TEST_MODE?: string;
  // Secrets
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  IP_HASH_SALT?: string;
}

export interface Ctx {
  waitUntil(p: Promise<unknown>): void;
}

/** Injected so tests can replace network calls and the clock. */
export interface Deps {
  fetch: typeof fetch;
  now: () => number;
  log: (code: string) => void;
}
