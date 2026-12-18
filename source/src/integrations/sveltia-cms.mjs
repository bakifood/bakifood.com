// Astro integration: after the build, add the self-hosted Sveltia CMS at /admin/
// (02-ky-thuat.md 18). The CMS is bundled from its npm build with Vite (locales, fonts and the
// transliterate library included), so /admin/ loads nothing from a CDN and its CSP stays 'self'.
// Also writes config.yml for this environment and the /admin/ headers (own CSP, noindex,
// no-store) appended to dist/_headers.
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import YAML from 'yaml';
import {
  adminHeaders,
  adminIndexHtml,
  buildCmsConfig,
  DEFAULT_AUTH_URL,
} from '../../scripts/lib/cms-config.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

/** Bundle src/cms/entry.js into <outDir>/_app/ and return the entry file name. */
async function bundleCms(outDir) {
  const result = await build({
    configFile: false,
    root: ROOT,
    base: '/admin/',
    logLevel: 'warn',
    publicDir: false,
    build: {
      outDir,
      emptyOutDir: true,
      sourcemap: false,
      modulePreload: false,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 10000,
      rollupOptions: {
        input: { 'sveltia-cms': path.join(ROOT, 'src/cms/entry.js') },
        output: {
          entryFileNames: '_app/[name]-[hash].js',
          chunkFileNames: '_app/[name]-[hash].js',
          assetFileNames: '_app/[name]-[hash][extname]',
        },
      },
    },
  });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((r) => r.output ?? []);
  const entry = outputs.find((o) => o.type === 'chunk' && o.isEntry);
  if (!entry) throw new Error('Sveltia CMS bundle: no entry chunk');
  return entry.fileName;
}

/** @param {{ siteEnv: string }} opts */
export default function sveltiaCms({ siteEnv }) {
  return {
    name: 'baki-sveltia-cms',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(new URL('admin/', dir));
        const entry = await bundleCms(out);
        const categories = JSON.parse(
          await readFile(path.join(ROOT, 'src/data/categories.json'), 'utf8'),
        );
        const authUrl = process.env.CMS_AUTH_URL || DEFAULT_AUTH_URL;
        const config = buildCmsConfig({
          siteEnv,
          repo: process.env.CMS_GITHUB_REPO,
          authUrl,
          categories,
        });
        await writeFile(
          path.join(out, 'config.yml'),
          '# Generated at build by src/integrations/sveltia-cms.mjs. Do not edit.\n' +
            YAML.stringify(config),
        );
        await writeFile(path.join(out, 'index.html'), adminIndexHtml(`/admin/${entry}`));
        await appendFile(fileURLToPath(new URL('_headers', dir)), adminHeaders(authUrl));
        logger.info(`Sveltia CMS written to /admin/ (branch ${config.backend.branch})`);
      },
    },
  };
}
