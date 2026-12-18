// Review G5: images picked from the CMS shared library inside a post body.
import { describe, expect, it } from 'vitest';
import remarkCmsImages, { cmsImageUrl } from '../../src/lib/remark-cms-images.mjs';

describe('remark-cms-images', () => {
  it('points CMS library paths at src/assets/', () => {
    expect(cmsImageUrl('/assets/products/a-1.jpg')).toBe('../../assets/products/a-1.jpg');
    expect(cmsImageUrl('/assets/posts/b.webp')).toBe('../../assets/posts/b.webp');
  });
  it('leaves everything else alone', () => {
    for (const u of [
      '../../assets/posts/b.webp',
      'https://example.com/x.jpg',
      '/assets/products/../x.jpg',
      '/assets/other/x.jpg',
      '/favicon.svg',
      '/assets/products/..\\..\\x.jpg',
      '/assets/products/..',
      '/assets/products/.hidden.jpg',
      '/assets/products/a b.jpg',
    ])
      expect(cmsImageUrl(u)).toBe(u);
  });
  it('stops the build on an odd /assets/ image path', () => {
    for (const url of ['/assets/products/../x.jpg', '/assets/products/..\\..\\x.jpg']) {
      const tree = { type: 'root', children: [{ type: 'image', url }] };
      expect(() => remarkCmsImages()(tree)).toThrow(/not allowed/);
    }
  });
  it('rewrites image nodes anywhere in the tree, not links', () => {
    const tree = {
      type: 'root',
      children: [
        { type: 'list', children: [{ type: 'image', url: '/assets/products/a.jpg' }] },
        { type: 'link', url: '/assets/products/a.jpg', children: [] },
      ],
    };
    remarkCmsImages()(tree);
    expect(JSON.stringify(tree)).toContain('"type":"image","url":"../../assets/products/a.jpg"');
    expect(JSON.stringify(tree)).toContain('"type":"link","url":"/assets/products/a.jpg"');
  });
});
