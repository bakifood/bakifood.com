// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import tailwindcss from '@tailwindcss/vite';
import rehypeTel from './src/lib/rehype-tel.mjs';
import { existsSync, readFileSync } from 'node:fs';

// PUBLIC_SITE_ENV: empty = local build only; deploys go through scripts/build-for.mjs,
// which sets "staging" or "production". Anything else is a typo -> fail the build (G7).
const fromDotEnv = existsSync('.env')
  ? (readFileSync('.env', 'utf8').match(/^PUBLIC_SITE_ENV=(.*)$/m)?.[1] ?? '').trim()
  : '';
const siteEnv = process.env.PUBLIC_SITE_ENV ?? fromDotEnv;
if (!['', 'staging', 'production'].includes(siteEnv)) {
  throw new Error(`PUBLIC_SITE_ENV must be "staging", "production" or empty, got "${siteEnv}"`);
}

// https://docs.astro.build
export default defineConfig({
  site: 'https://bakifood.com',
  trailingSlash: 'always',
  output: 'static',
  build: {
    // Strict CSP later: no inline styles (02-ky-thuat.md, section 12).
    inlineStylesheets: 'never',
  },
  markdown: {
    // Content imported from bakifood.vn is untrusted (02-ky-thuat.md, 8.1):
    // raw HTML inside Markdown is dropped and the resulting HTML is sanitized.
    processor: unified({
      remarkRehype: { allowDangerousHtml: false },
      rehypePlugins: [
        [
          rehypeSanitize,
          {
            ...defaultSchema,
            // Links allowed by the import rules: http, https, mailto, tel.
            protocols: { ...defaultSchema.protocols, href: ['http', 'https', 'mailto', 'tel'] },
          },
        ],
        rehypeTel,
      ],
    }),
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Never inline scripts/assets: CSP without unsafe-inline (02 section 12).
    build: { assetsInlineLimit: 0 },
  },
});
