// scripts/data/danh-sach-san-pham.csv is the agreed product list (02-ky-thuat.md 5.0).
// Every row that is not merged must have exactly one product file with matching data.
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import YAML from 'yaml';
import categories from '../../src/data/categories.json';

const ROOT = path.resolve(__dirname, '../..');

function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(cell);
      cell = '';
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && s[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += c;
  }
  if (cell || row.length) rows.push([...row, cell]);
  const [header, ...data] = rows;
  return data
    .filter((r) => r.length > 1)
    .map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

function frontmatter(file: string) {
  return YAML.parse(readFileSync(file, 'utf8').split(/^---$/m)[1]);
}

const rows = parseCsv(readFileSync(path.join(ROOT, 'scripts/data/danh-sach-san-pham.csv'), 'utf8'));
const active = rows.filter((r) => !r.merged_into && !r.note.includes('BỎ'));
const categorySlugs = new Set(categories.map((c) => c.slug));

describe('danh-sach-san-pham.csv', () => {
  it('has the expected columns and rows', () => {
    expect(Object.keys(rows[0])).toEqual([
      'old_url',
      'old_name',
      'name',
      'slug',
      'categories',
      'seasonal',
      'merged_into',
      'note',
    ]);
    expect(rows.length).toBeGreaterThan(0);
  });

  it.each(active.map((r) => [r.slug, r]))('%s has a matching product file', (_s, r) => {
    const file = path.join(ROOT, 'src/content/products', `${r.slug}.md`);
    expect(existsSync(file)).toBe(true);
    const fm = frontmatter(file);
    expect(fm.name).toBe(r.name);
    expect(fm.categories.join('|')).toBe(r.categories);
    expect(fm.seasonal ?? '').toBe(r.seasonal);
    for (const c of fm.categories) expect(categorySlugs.has(c)).toBe(true);
  });

  it('merged rows point at a kept product and are listed in its oldSlugs', () => {
    for (const r of rows.filter((x) => x.merged_into)) {
      const file = path.join(ROOT, 'src/content/products', `${r.merged_into}.md`);
      expect(existsSync(file)).toBe(true);
      const oldSlug = new URL(r.old_url).pathname.replace(/^\/|\/$/g, '');
      expect(frontmatter(file).oldSlugs).toContain(oldSlug);
      expect(existsSync(path.join(ROOT, 'src/content/products', `${oldSlug}.md`))).toBe(false);
    }
  });
});
