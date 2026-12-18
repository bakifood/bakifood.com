// The real Markdown pipeline from astro.config.mjs (G10) and the dist/ CSP checker (S4).
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { normalizeTelHref } from '../../src/lib/rehype-tel.mjs';
import config from '../../astro.config.mjs';
import { findCspProblems } from '../../scripts/lib/csp-check.mjs';

interface Renderer {
  render(md: string): Promise<{ code: string }>;
}
interface ProcessorLike {
  createRenderer(shared: Record<string, unknown>): Promise<Renderer>;
}

async function renderMd(md: string): Promise<string> {
  const processor = (config.markdown as { processor: ProcessorLike }).processor;
  const renderer = await processor.createRenderer({ syntaxHighlight: false });
  return (await renderer.render(md)).code;
}

describe('Markdown pipeline (astro.config.mjs)', () => {
  it('drops raw HTML and event handlers', async () => {
    const html = await renderMd(
      [
        'Xin chào <img src=x onerror="alert(1)"> **đậm**',
        '',
        '<script>alert(1)</script>',
        '',
        '<iframe src="https://evil.example"></iframe>',
        '',
        '<a href="https://x" onclick="alert(1)">x</a>',
      ].join('\n'),
    );
    expect(html).toContain('<strong>đậm</strong>');
    expect(html).not.toMatch(/onerror|onclick|<script|<iframe|<img/i);
  });

  it('shows text saved by the CMS rich text editor as plain text (review N5)', async () => {
    // Exactly what Sveltia CMS 5.7.1 saved when "100% tự nhiên*", "#1 bán chạy",
    // "<script>alert(1)</script>" and "**đậm lẻ" were typed into the editor.
    const html = await renderMd(
      [
        '100% tự nhiên\\*',
        '',
        '#1 bán chạy',
        '',
        '\\<script>alert(1)\\</script>',
        '',
        '\\*\\*đậm lẻ',
      ].join('\n'),
    );
    expect(html).toContain('<p>100% tự nhiên*</p>');
    expect(html).toContain('<p>#1 bán chạy</p>');
    expect(html).toContain('<p>&#x3C;script>alert(1)&#x3C;/script></p>');
    expect(html).toContain('<p>**đậm lẻ</p>');
    expect(html).not.toMatch(/<script|<h1|<strong|<em/i);
  });

  it('removes javascript: links and keeps safe ones', async () => {
    const html = await renderMd(
      '[a](javascript:alert(1)) [b](https://bakifood.com/) [c](tel:0777333868)',
    );
    expect(html).not.toMatch(/javascript:/i);
    expect(html).toContain('href="https://bakifood.com/"');
    expect(html).toContain('href="tel:0777333868"');
  });
});

describe('tel: links (QA L1)', () => {
  it('normalizeTelHref strips separators, keeps a leading +', () => {
    expect(normalizeTelHref('tel:0777.333.868')).toBe('tel:0777333868');
    expect(normalizeTelHref('tel:+84 777-333-868')).toBe('tel:+84777333868');
    expect(normalizeTelHref('https://x/1.2')).toBe('https://x/1.2');
  });
  it('the Markdown pipeline outputs digit-only tel: links', async () => {
    const html = await renderMd('[0777.333.868](tel:0777.333.868)');
    expect(html).toContain('href="tel:0777333868"');
  });
  it('content files only use digit-only tel: links', () => {
    const dir = path.resolve(__dirname, '../../src/content');
    for (const sub of readdirSync(dir)) {
      for (const f of readdirSync(path.join(dir, sub))) {
        const text = readFileSync(path.join(dir, sub, f), 'utf8');
        for (const m of text.matchAll(/tel:([^)\s"']*)/g))
          expect(m[1], `${sub}/${f}`).toMatch(/^\+?\d+$/);
      }
    }
  });
});

describe('findCspProblems', () => {
  it('accepts external scripts and JSON-LD', () => {
    expect(
      findCspProblems(
        '<script type="module" src="/_astro/a.js"></script>' +
          '<script type="application/ld+json">{"a":"\\u003cb"}</script><p class="x">ok</p>',
      ),
    ).toEqual([]);
  });
  it.each([
    ['<script>alert(1)</script>'],
    ['<style>p{}</style>'],
    ['<p style="color:red">x</p>'],
    ['<img src="a.png" onerror="x()">'],
    ['<a href="javascript:alert(1)">x</a>'],
  ])('flags %s', (html) => {
    expect(findCspProblems(html)).not.toEqual([]);
  });
});
