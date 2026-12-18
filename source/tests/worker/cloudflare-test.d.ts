// Minimal types for the parts of `cloudflare:test` used here (the full package types pull in
// global Workers types that clash with the DOM types used by the Astro site).
declare module 'cloudflare:test' {
  import type { D1Database } from '../../worker/types';
  export interface D1Migration {
    name: string;
    queries: string[];
  }
  export const env: {
    DB: D1Database & { exec(sql: string): Promise<unknown> };
    TEST_MIGRATIONS: D1Migration[];
  };
  export function applyD1Migrations(db: D1Database, migrations: D1Migration[]): Promise<void>;
}
