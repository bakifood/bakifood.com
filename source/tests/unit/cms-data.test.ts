// Files staff edit through the CMS (src/data/*.json) are checked again at build, so a bad
// value saved from the CMS (or by hand) fails `pnpm check` and never deploys (F17, 18.4).
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import site from '../../src/data/site.json';
import banners from '../../src/data/banners.json';
import categories from '../../src/data/categories.json';
import { BANNER_LINK_RE, PHONE_RE } from '../../scripts/lib/cms-config.mjs';
import { normalizePhone } from '../../src/lib/contact-form';

const ROOT = path.resolve(__dirname, '../..');
const FORBIDDEN = [/<script/i, /<iframe/i, /javascript:/i, /\son[a-z]+\s*=/i, /data:text\/html/i];

describe('site.json (Thông tin liên hệ)', () => {
  it.each(['hotline', 'zalo'] as const)('%s is a valid VN number stored as digits', (k) => {
    expect(site[k]).toMatch(new RegExp(PHONE_RE));
    expect(normalizePhone(site[k])).toBe(site[k]);
  });

  it('the CMS phone rule matches the contact form rule (F5)', () => {
    const re = new RegExp(PHONE_RE);
    for (const v of ['0777333868', '0912345678', '02412345678', '0241234567'])
      expect([v, re.test(v)]).toEqual([v, normalizePhone(v) === v]);
    for (const v of [
      '0777 333 868',
      '0777.333.868',
      '+84777333868',
      '12345',
      '0177333868',
      '07773338681',
    ])
      expect([v, re.test(v)]).toEqual([v, false]);
  });

  it('links are https and the email is plain', () => {
    for (const k of [
      'facebook',
      'messenger',
      'instagram',
      'tiktok',
      'youtube',
      'mapLink',
      'bctUrl',
    ] as const)
      expect(site[k]).toMatch(/^(https:\/\/[^\s"<>]+)?$/);
    expect(site.email).toMatch(/^[^\s@<>"]+@[^\s@<>"]+\.[a-zA-Z]{2,}$/);
  });
});

describe('banners.json (Banner theo mùa)', () => {
  const productImage = (v: string) =>
    existsSync(path.join(ROOT, 'src/assets/products', v.split('/').pop()!));

  it('images exist in src/assets/products', () => {
    expect(productImage(banners.hero.image), banners.hero.image).toBe(true);
    expect(productImage(banners.seasonal.image), banners.seasonal.image).toBe(true);
  });

  it('button links stay inside the site', () => {
    expect(banners.hero.ctaPrimary.href).toMatch(new RegExp(BANNER_LINK_RE));
    expect(banners.hero.ctaSecondary.href).toBe('zalo');
  });

  it('seasonal block points at an existing category', () => {
    expect(categories.map((c) => c.slug)).toContain(banners.seasonal.categorySlug);
  });
});

describe('src/data/*.json has no active content', () => {
  const dir = path.join(ROOT, 'src/data');
  it.each(readdirSync(dir).filter((f) => f.endsWith('.json')))('%s', (f) => {
    const text = readFileSync(path.join(dir, f), 'utf8');
    for (const re of FORBIDDEN) expect(text, `${re}`).not.toMatch(re);
  });
});
