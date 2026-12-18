// The real Markdown pipeline from astro.config.mjs (G10) and the dist/ CSP checker (S4).
import { describe, expect, it } from 'vitest';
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

  it('removes javascript: links and keeps safe ones', async () => {
    const html = await renderMd(
      '[a](javascript:alert(1)) [b](https://bakifood.com/) [c](tel:0777333868)',
    );
    expect(html).not.toMatch(/javascript:/i);
    expect(html).toContain('href="https://bakifood.com/"');
    expect(html).toContain('href="tel:0777333868"');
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
