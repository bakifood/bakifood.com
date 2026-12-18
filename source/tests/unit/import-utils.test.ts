import { describe, expect, it } from 'vitest';
import YAML from 'yaml';
import {
  applyEdits,
  cleanProductName,
  csvCell,
  extractSections,
  htmlToMarkdown,
  isAllowedImageUrl,
  isAllowedLink,
  sanitizeUntrustedHtml,
  toMarkdownFile,
  toOriginalImageUrl,
} from '../../scripts/lib/import-utils.mjs';

describe('sanitizeUntrustedHtml', () => {
  it('drops script/style/iframe/form with their content', () => {
    const out = sanitizeUntrustedHtml(
      '<p>ok</p><script>alert(1)</script><style>p{}</style><iframe src="https://x"></iframe><form><input></form>',
    );
    expect(out).toBe('<p>ok</p>');
  });
  it('drops on* attributes, classes and styles', () => {
    const out = sanitizeUntrustedHtml(
      '<p onclick="x()" class="a" style="color:red">t</p><img src="https://bakifood.vn/wp-content/uploads/a.jpg" onerror="x()">',
    );
    expect(out).not.toMatch(/onclick|onerror|class=|style=/);
  });
  it('keeps only http/https/tel/mailto links', () => {
    expect(sanitizeUntrustedHtml('<a href="javascript:alert(1)">x</a>')).not.toContain(
      'javascript',
    );
    expect(sanitizeUntrustedHtml('<a href="data:text/html,1">x</a>')).not.toContain('data:');
    expect(sanitizeUntrustedHtml('<a href="tel:0777333868">x</a>')).toContain('tel:0777333868');
    expect(isAllowedLink('JaVaScRiPt:alert(1)')).toBe(false);
    expect(isAllowedLink('mailto:a@b.vn')).toBe(true);
  });
  it('unwraps div/span but keeps text', () => {
    expect(sanitizeUntrustedHtml('<div><span>xin chào</span></div>')).toBe('xin chào');
  });
});

describe('htmlToMarkdown', () => {
  it('never outputs raw HTML or images', () => {
    const md = htmlToMarkdown(
      '<p><b>Thành phần:</b><br>Bột mì</p><img src="https://bakifood.vn/wp-content/uploads/x.jpg"><svg onload="x()"><script>1</script></svg><p>&lt;script&gt;alert(1)&lt;/script&gt;</p>',
    );
    expect(md).not.toMatch(/<script|<img|<svg|onload/i);
    expect(md).toContain('**Thành phần:**');
  });
});

describe('extractSections', () => {
  it('reads bold labelled paragraphs', () => {
    const md = htmlToMarkdown(
      '<p><strong>Thành phần:</strong><br>Nhân sen (56,7%), bột mì</p><p><strong>Bảo quản:</strong> Nơi khô ráo</p>',
    );
    const s = extractSections(md);
    expect(s.ingredients).toBe('Nhân sen (56,7%), bột mì');
    expect(s.storage).toBe('Nơi khô ráo');
    expect(s.spec).toBeUndefined();
  });
});

describe('images', () => {
  it('only accepts https://bakifood.vn/wp-content/uploads/ raster images', () => {
    expect(isAllowedImageUrl('https://bakifood.vn/wp-content/uploads/2026/07/a-scaled.jpg')).toBe(
      true,
    );
    expect(isAllowedImageUrl('http://bakifood.vn/wp-content/uploads/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://evil.com/wp-content/uploads/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn.evil.com/wp-content/uploads/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn@evil.com/wp-content/uploads/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn:8443/wp-content/uploads/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn/wp-content/uploads/a.svg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn/wp-content/plugins/a.jpg')).toBe(false);
    expect(isAllowedImageUrl('https://bakifood.vn/wp-content/uploads/../../a.jpg')).toBe(false);
  });
  it('maps thumbnails to the original upload', () => {
    expect(toOriginalImageUrl('https://bakifood.vn/wp-content/uploads/2026/12/4-300x300.jpg')).toBe(
      'https://bakifood.vn/wp-content/uploads/2026/12/4.jpg',
    );
  });
});

describe('names', () => {
  it('fixes known typos, caps and taglines', () => {
    expect(cleanProductName('Bagel Chips Phô Mai Baki Fô ').name).toBe(
      'Bagel Chips Phô Mai Baki Foods',
    );
    expect(cleanProductName('KẸO NOUGAT MATCHA LATTE BAKI FOODS').name).toBe(
      'Kẹo Nougat Matcha Latte Baki Foods',
    );
    const r = cleanProductName('Bơ Đậu Phộng &#8211; Hương Vị Béo Thơm');
    expect(r).toEqual({ name: 'Bơ Đậu Phộng', subtitle: 'Hương Vị Béo Thơm' });
  });
});

describe('frontmatter and CSV', () => {
  it('yaml frontmatter cannot be broken out of by data', () => {
    const evil = 'x"\n---\ndraft: true\n<script>alert(1)</script>';
    const file = toMarkdownFile({ name: evil, draft: false }, 'body');
    const fm = file.split('\n---\n')[0].replace(/^---\n/, '');
    expect(YAML.parse(fm)).toEqual({ name: evil, draft: false });
  });
  it('csv cells are quoted and formulas neutralised', () => {
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('say "hi"')).toBe('"say ""hi"""');
    expect(csvCell('=HYPERLINK("x")')).toBe(`"'=HYPERLINK(""x"")"`);
  });
});

describe('applyEdits', () => {
  it('applies exact edits and fails loudly when text is missing', () => {
    expect(
      applyEdits('a 0777 333 888 b 0777 333 888', [
        { before: '0777 333 888', after: '0777.333.868' },
      ]),
    ).toBe('a 0777.333.868 b 0777.333.868');
    expect(() => applyEdits('abc', [{ before: 'zzz', after: '' }])).toThrow();
  });
});
