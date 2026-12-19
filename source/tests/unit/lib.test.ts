import { describe, expect, it } from 'vitest';
import { isValidSlug, normalizeVi, slugify } from '../../src/lib/text';
import { formatPhoneDisplay, telLink, zaloLink } from '../../src/lib/contact';
import { jsonLd } from '../../src/lib/seo';
import site from '../../src/data/site.json';

describe('text', () => {
  it('normalizeVi strips diacritics and đ', () => {
    expect(normalizeVi('Bánh Dẻo Đậu Xanh')).toBe('banh deo dau xanh');
    expect(normalizeVi('  Kẹo   Sữa  ')).toBe('keo sua');
  });
  it('slugify', () => {
    expect(slugify('Bánh Táo Đỏ Mè Đen (Hộp 240g)')).toBe('banh-tao-do-me-den-hop-240g');
    expect(isValidSlug(slugify('x'.repeat(300)))).toBe(true);
    expect(isValidSlug('Bad Slug')).toBe(false);
    expect(isValidSlug('../etc')).toBe(false);
  });
});

describe('contact', () => {
  it('formats hotline from site.json', () => {
    expect(formatPhoneDisplay(site.hotline)).toBe('0777.333.868');
    expect(telLink(site.hotline)).toBe('tel:0777333868');
    expect(zaloLink(site.zalo)).toBe('https://zalo.me/0777122468');
  });
  it('site.json holds the official contacts', () => {
    expect(site.hotline).toBe('0777333868');
    expect(site.zalo).toBe('0777122468');
    expect(site.email).toBe('bakerbakingfood@gmail.com');
    expect(site.messenger).toBe('https://www.facebook.com/bakihealthyfoods');
    expect(site.factoryAddress).toBe(
      'Cụm Công Nghiệp Lại Yên, Xã Sơn Đồng, Thành phố Hà Nội, Việt Nam',
    );
  });
});

describe('jsonLd', () => {
  it('escapes <, > and & so a name cannot close the script tag', () => {
    const out = jsonLd({ name: 'Bánh </script><script>alert(1)</script> & co' });
    expect(out).not.toMatch(/[<>&]/);
    expect(out).toContain('\\u003c/script\\u003e');
    expect(out).toContain('\\u0026');
    expect(JSON.parse(out)).toEqual({ name: 'Bánh </script><script>alert(1)</script> & co' });
  });
  it('escapes line/paragraph separators', () => {
    const out = jsonLd({ a: 'x\u2028y\u2029z' });
    expect(out).toContain('\\u2028');
    expect(out).toContain('\\u2029');
    expect(JSON.parse(out).a).toBe('x\u2028y\u2029z');
  });
  it('throws on undefined', () => {
    expect(() => jsonLd(undefined)).toThrow();
  });
});
