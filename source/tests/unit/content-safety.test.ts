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

const FORBIDDEN = [/<script/i, /<iframe/i, /javascript:/i, /\son[a-z]+\s*=/i];

describe('content safety', () => {
  const files = walk(path.join(ROOT, 'src/content'), '.md');

  it('has content files', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((f) => [path.relative(ROOT, f), f]))(
    '%s has no script/iframe/javascript:/on*=',
    (_n, f) => {
      const text = readFileSync(f, 'utf8');
      for (const re of FORBIDDEN) expect(text, `${re}`).not.toMatch(re);
    },
  );

  // Literal Markdown shown as text on the page (escaped "\#", "\*", or an unpaired "**").
  it.each(files.map((f) => [path.relative(ROOT, f), f]))(
    '%s body has no literal Markdown markers',
    (_n, f) => {
      const body = readFileSync(f, 'utf8').replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
      expect(body, 'escaped \\# or \\*').not.toMatch(/\\[#*]/);
      body.split(/\r?\n/).forEach((line, i) => {
        const pairs = line.match(/\*\*/g)?.length ?? 0;
        expect(pairs % 2, `unpaired ** on body line ${i + 1}: ${line.slice(0, 80)}`).toBe(0);
      });
    },
  );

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
