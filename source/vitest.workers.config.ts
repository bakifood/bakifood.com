// Worker tests run inside workerd (Miniflare) with a real local D1 (02-ky-thuat.md, T6).
import path from 'node:path';
import { cloudflareTest, readD1Migrations } from '@cloudflare/vitest-plugin';
import { defineConfig } from 'vitest/config';

export default defineConfig(async () => {
  const migrations = await readD1Migrations(path.join(import.meta.dirname, 'worker/migrations'));
  return {
    plugins: [
      cloudflareTest({
        // No wrangler config: no .dev.vars loading, no dist/ needed. Each test builds its own env.
        main: './worker/index.ts',
        miniflare: {
          compatibilityDate: '2026-12-01',
          d1Databases: ['DB'],
          bindings: { TEST_MIGRATIONS: migrations },
        },
      }),
    ],
    test: {
      include: ['tests/worker/**/*.test.ts'],
      setupFiles: ['./tests/worker/apply-migrations.ts'],
    },
  };
});
