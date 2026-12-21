// Retail prices (CEO 21/12/2026, reverses Q3): formatting, ranges, and catalogue spot checks.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import YAML from 'yaml';
import { PRICE_LABEL, formatVnd, priceRange, priceText } from '../../src/lib/price';

describe('price helpers', () => {
  it('formats VND with dots', () => {
    expect(formatVnd(68000)).toBe('68.000');
    expect(formatVnd(475000)).toBe('475.000');
    expect(formatVnd(5065000)).toBe('5.065.000');
  });

  it('gives a range for gift-set variants and a unit for bags', () => {
    expect(priceRange([])).toBeNull();
    expect(priceRange([{ price: 475000 }, { price: 395000 }])).toEqual({
      min: 395000,
      max: 475000,
    });
    expect(priceText([{ price: 210000, unit: '/túi 500g' }])).toBe('210.000₫ /túi 500g');
  });

  it('uses the label the CEO chose', () => {
    expect(PRICE_LABEL).toBe('Giá bán lẻ (đã gồm VAT)');
  });
});

describe('Tết 2027 catalogue prices in content', () => {
  const dir = path.resolve(__dirname, '../../src/content/products');
  const fm = (slug: string) =>
    YAML.parse(readFileSync(path.join(dir, `${slug}.md`), 'utf8').split(/^---$/m)[1]);

  it('every Tết set has a price per variant', () => {
    const sets = readdirSync(dir).filter((f) => f.startsWith('set-qua-tet-'));
    expect(sets.length).toBe(15);
    for (const f of sets) expect(fm(f.replace(/\.md$/, '')).prices?.length, f).toBeGreaterThan(0);
  });

  it('matches catalogue spot checks', () => {
    expect(
      fm('set-qua-tet-khai-duong-tan-loc').prices.map((p: { price: number }) => p.price),
    ).toEqual([475000, 395000, 465000]);
    expect(fm('keo-nougat-cam-vang-baki-foods').prices).toEqual([
      { price: 210000, unit: '/túi 500g' },
    ]);
  });
});

// Legal guard (CEO 21/12/2026): prices are display only, the site must never gain online ordering.
describe('no online ordering', () => {
  const root = path.resolve(__dirname, '../../src');
  const files = ['components', 'pages', 'layouts'].flatMap((d) =>
    readdirSync(path.join(root, d), { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile() && /\.(astro|ts)$/.test(e.name))
      .map((e) => path.join(e.parentPath, e.name)),
  );
  it.each(files.map((f) => [path.relative(root, f), f]))('%s has no cart or checkout', (_n, f) => {
    const code = readFileSync(f, 'utf8')
      .split('\n')
      .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
      .join('\n');
    expect(code).not.toMatch(
      /thêm vào giỏ|giỏ hàng|add[-_]to[-_]cart|checkout|thanh toán trực tuyến|mua ngay/i,
    );
  });
});
