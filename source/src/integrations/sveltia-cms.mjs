// Astro integration: after the build, write the self-hosted Sveltia CMS to dist-cms/, served at
// https://cms.bakifood.com by the assets-only Worker in cms-site/ (02-ky-thuat.md 18, review N2).
// The CMS is bundled from its npm build with Vite (locales, fonts and the transliterate library
// included), so it loads nothing from a CDN and its CSP stays 'self'. Also writes config.yml for
// this environment and dist-cms/_headers (own CSP, noindex, no-store), and sends the public site's
// old /admin/ address to the CMS host (dist/_redirects).
import { appendFile, copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import YAML from 'yaml';
import {
  adminRedirects,
  buildCmsConfig,
  cmsHeaders,
  cmsIndexHtml,
  DEFAULT_AUTH_URL,
} from '../../scripts/lib/cms-config.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
/** Output of the CMS host, next to dist/ (git-ignored). */
export const CMS_DIST = path.join(ROOT, 'dist-cms');

/** Bundle src/cms/entry.js into <outDir>/_app/ and return the entry file name. */
async function bundleCms(outDir) {
  const result = await build({
    configFile: false,
    root: ROOT,
    base: '/',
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
        const out = CMS_DIST;
        await rm(out, { recursive: true, force: true });
        await mkdir(out, { recursive: true });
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
        await writeFile(path.join(out, 'index.html'), cmsIndexHtml(`/${entry}`));
        await writeFile(path.join(out, '_headers'), cmsHeaders(authUrl));
        await copyFile(path.join(ROOT, 'public/favicon.svg'), path.join(out, 'favicon.svg'));
        await appendFile(fileURLToPath(new URL('_redirects', dir)), adminRedirects());
        logger.info(`Sveltia CMS written to dist-cms/ (branch ${config.backend.branch})`);
      },
    },
  };
}
