// Sveltia CMS configuration (02-ky-thuat.md 18): branch per environment, content paths that
// exist, CMS fields that match the Astro schemas, safe upload settings, and the /admin/ CSP.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import categories from '../../src/data/categories.json';
import site from '../../src/data/site.json';
import banners from '../../src/data/banners.json';
import {
  adminCsp,
  adminHeaders,
  adminIndexHtml,
  buildCmsConfig,
  DEFAULT_AUTH_URL,
  IMAGE_TYPES,
  MAX_UPLOAD,
} from '../../scripts/lib/cms-config.mjs';

const PROJECT = path.resolve(__dirname, '../../..'); // repo root = du-an/bakifood-com
type Field = { name: string; widget?: string; fields?: Field[]; [k: string]: unknown };
type Collection = {
  name: string;
  folder?: string;
  files?: { name: string; file: string; fields: Field[] }[];
  fields?: Field[];
  [k: string]: unknown;
};
type Config = {
  backend: Record<string, unknown>;
  collections: Collection[];
  media_folder: string;
  media_libraries: {
    default: {
      config: { max_file_size: number; transformations: { raster_image: Record<string, unknown> } };
    };
    stock_assets: unknown;
  };
  slug: Record<string, unknown>;
};

const config = buildCmsConfig({ siteEnv: 'production', categories }) as Config;
const col = (name: string) => config.collections.find((c) => c.name === name)!;
const names = (fields: Field[] = []) => fields.map((f) => f.name);

describe('CMS config', () => {
  it('production edits main, staging edits cms-test, both on the private repo', () => {
    expect(config.backend).toMatchObject({
      name: 'github',
      repo: 'bakifood/bakifood.com',
      branch: 'main',
    });
    const staging = buildCmsConfig({ siteEnv: 'staging', categories }) as Config;
    expect(staging.backend.branch).toBe('cms-test');
  });

  it('every folder and file path exists in the repo', () => {
    const paths = [config.media_folder];
    for (const c of config.collections) {
      if (c.folder) paths.push(c.folder);
      for (const f of c.files ?? []) paths.push(f.file);
    }
    for (const p of paths) expect(existsSync(path.join(PROJECT, p)), p).toBe(true);
  });

  it('product fields match the products schema keys', () => {
    expect(names(col('products').fields).sort()).toEqual(
      [
        'name',
        'subtitle',
        'categories',
        'images',
        'spec',
        'ingredients',
        'benefits',
        'storage',
        'seasonal',
        'featured',
        'order',
        'related',
        'seoDescription',
        'oldSlugs',
        'draft',
        'body',
      ].sort(),
    );
  });

  it('products cannot be deleted (hide instead); policies cannot be created or deleted', () => {
    expect(col('products')).toMatchObject({ create: true, delete: false });
    expect(col('policies')).toMatchObject({ create: false, delete: false });
  });

  it('category options are exactly categories.json', () => {
    const f = col('products').fields!.find((x) => x.name === 'categories')!;
    expect((f.options as { value: string }[]).map((o) => o.value)).toEqual(
      categories.map((c) => c.slug),
    );
  });

  it('site.json and banners.json have a CMS field for every key', () => {
    const files = col('pages').files!;
    const siteFields = files.find((f) => f.name === 'site')!.fields;
    expect(names(siteFields).sort()).toEqual(Object.keys(site).sort());
    const bannerFields = files.find((f) => f.name === 'banners')!.fields;
    expect(names(bannerFields).sort()).toEqual(Object.keys(banners).sort());
    const hero = bannerFields.find((f) => f.name === 'hero')!.fields!;
    expect(names(hero).sort()).toEqual(Object.keys(banners.hero).sort());
    const seasonal = bannerFields.find((f) => f.name === 'seasonal')!.fields!;
    expect(names(seasonal).sort()).toEqual(Object.keys(banners.seasonal).sort());
  });

  it('image uploads: JPG/PNG/WebP only, WebP <= 2000px, <= 10 MB, no stock photos', () => {
    expect(IMAGE_TYPES).toBe('image/jpeg,image/png,image/webp');
    expect(MAX_UPLOAD).toBe(10 * 1024 * 1024);
    expect(config.media_libraries.default.config.max_file_size).toBe(MAX_UPLOAD);
    expect(config.media_libraries.default.config.transformations.raster_image).toMatchObject({
      format: 'webp',
      width: 2000,
      height: 2000,
    });
    expect(config.media_libraries.stock_assets).toBe(false);
    const imageFields = JSON.stringify(config.collections).match(/"widget":"image"[^}]*/g) ?? [];
    expect(imageFields.length).toBeGreaterThanOrEqual(4);
    for (const f of imageFields) {
      expect(f).toContain(`"accept":"${IMAGE_TYPES}"`);
      expect(f).toContain('"choose_url":false');
    }
  });

  it('slugs are ASCII without accents (schema allows [a-z0-9-] only)', () => {
    expect(config.slug).toMatchObject({ encoding: 'ascii', clean_accents: true });
  });
});

describe('/admin/ page and headers', () => {
  const csp = adminCsp(DEFAULT_AUTH_URL);

  it('CSP allows only self, GitHub and the auth Worker; no CDN, no eval', () => {
    expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval';");
    expect(csp).not.toMatch(/unpkg|jsdelivr|'unsafe-eval'|script-src[^;]*unsafe-inline/);
    expect(csp).toContain(new URL(DEFAULT_AUTH_URL).origin);
    expect(csp).toContain("frame-ancestors 'none'");
  });

  it('headers replace the public CSP, add noindex, never cache the page or config', () => {
    const h = adminHeaders(DEFAULT_AUTH_URL);
    expect(h).toMatch(
      /\/admin\/\*\n {2}! Content-Security-Policy-Report-Only\n {2}Content-Security-Policy: /,
    );
    expect(h).toContain('X-Robots-Tag: noindex, nofollow');
    expect(h).toMatch(/\/admin\/config\.yml\n {2}Cache-Control: no-store/);
    expect(h).toMatch(/\/admin\/\n {2}Cache-Control: no-store/);
    // Cache-Control only on exact paths, otherwise Cloudflare joins the values
    expect(h.match(/\/admin\/\*\n(?: {2}.*\n)*/)![0]).not.toContain('Cache-Control');
  });

  it('index.html is noindex and has no inline script', () => {
    const html = adminIndexHtml('/admin/_app/sveltia-cms-x.js');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow" />');
    expect(html).toMatch(/<script type="module" src="\/admin\/_app\/sveltia-cms-x\.js"><\/script>/);
    expect(html).not.toMatch(/<script>/);
  });
});
