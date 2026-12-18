// Uploaded files (CMS or by hand) must be plain photos: no SVG/HTML outside the brand folder,
// nothing over 10 MB (02-ky-thuat.md 18.4).
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ASSETS = path.resolve(__dirname, '../../src/assets');

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const files = readdirSync(ASSETS)
  .filter((d) => d !== 'brand')
  .flatMap((d) => walk(path.join(ASSETS, d)))
  .filter((f) => path.basename(f) !== '.gitkeep');

describe('assets safety', () => {
  it('has product photos', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((f) => [path.relative(ASSETS, f), f]))(
    '%s is a JPG/PNG/WebP of at most 10 MB',
    (_n, f) => {
      expect(path.extname(f).toLowerCase()).toMatch(/^\.(jpe?g|png|webp)$/);
      expect(statSync(f).size).toBeLessThanOrEqual(10 * 1024 * 1024);
    },
  );
});
