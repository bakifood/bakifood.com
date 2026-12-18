// Scans all content and brand files. Fails the test run (and `pnpm check`) if
// untrusted data from bakifood.vn ever brings active content into the repo.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import YAML from 'yaml';
import { findUnsafeSvg } from '../../scripts/lib/svg-safety.mjs';

const ROOT = path.resolve(__dirname, '../..');

function walk(dir: string, ext: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, ext));
    else if (name.endsWith(ext)) out.push(full);
  }
  return out;
}

// Content is edited in the CMS (products, posts, policies), so staff may legitimately type text
// such as "100% tự nhiên*", "#1" or "<script>" (saved escaped as "\*", "\<script>"). Safety
// therefore rests on the build, not on the source text (review N5): raw HTML is dropped and the
// HTML sanitized by rehype-sanitize (astro.config.mjs, tests/unit/build-safety.test.ts), and
// scripts/check-dist.mjs fails the deploy if any built page has a script, on*= or javascript:.
describe('content safety', () => {
  const files = walk(path.join(ROOT, 'src/content'), '.md');

  it('has content files', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it('every content slug is safe', () => {
    for (const f of files) expect(path.basename(f, '.md')).toMatch(/^[a-z0-9-]{1,120}$/);
  });
});

describe('svg safety', () => {
  it('rejects unsafe SVG', () => {
    expect(findUnsafeSvg('<svg><script>1</script></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg><foreignObject/></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg onload="x()"></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg><image href="a.png"/></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg><use href="https://evil/x.svg#a"/></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg><path style="fill:url(https://e/x)"/></svg>')).not.toEqual([]);
    expect(findUnsafeSvg('<svg><g clip-path="url(#a)"><use href="#b"/></g></svg>')).toEqual([]);
  });

  const svgs = [
    ...walk(path.join(ROOT, 'src/assets'), '.svg'),
    ...walk(path.join(ROOT, 'public'), '.svg'),
  ];
  it.each(svgs.map((f) => [path.relative(ROOT, f), f]))('%s is safe', (_n, f) => {
    expect(findUnsafeSvg(readFileSync(f, 'utf8'))).toEqual([]);
  });
});

describe('policies (F8)', () => {
  const dir = path.join(ROOT, 'src/content/policies');
  const files = walk(dir, '.md');
  it('has the 7 policies', () => {
    expect(files.map((f) => path.basename(f, '.md')).sort()).toEqual([
      'bao-mat',
      'dieu-khoan',
      'doi-tra-hoan-tien',
      'giao-hang',
      'huong-dan-mua-hang',
      'kiem-hang',
      'thanh-toan',
    ]);
  });
  it.each(files.map((f) => [path.basename(f), f]))(
    '%s has no cart/account phrases or wrong hotline',
    (_n, f) => {
      const text = readFileSync(f, 'utf8');
      const parts = text.split(/^---$/m);
      const fm = YAML.parse(parts[1]);
      const body = parts.slice(2).join('---').toLowerCase();
      for (const phrase of [
        'giỏ hàng',
        'thêm vào giỏ',
        'đăng ký tài khoản',
        'đăng nhập',
        'thanh toán trực tuyến',
        '0777333888',
        '0777 333 888',
        '0777.333.888',
      ]) {
        expect(body).not.toContain(phrase);
      }
      expect(Array.isArray(fm.changes)).toBe(true);
    },
  );
});
