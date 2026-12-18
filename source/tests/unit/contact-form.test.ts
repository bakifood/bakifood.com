import { describe, expect, it } from 'vitest';
import { cleanText, normalizePhone, validateContact } from '../../src/lib/contact-form';
import { relatedProducts } from '../../src/lib/products';

describe('normalizePhone (F5 examples)', () => {
  it.each(['0777333868', '0777.333.868', '0777 333 868', '+84777333868', '+84 777 333 868'])(
    '%s is valid',
    (p) => {
      expect(normalizePhone(p)).toBe('0777333868');
    },
  );
  it.each(['12345', '0777333', '07773338681', '0177333868', 'abc0777333868'])(
    '%s is invalid',
    (p) => {
      expect(normalizePhone(p)).toBeNull();
    },
  );
  it('accepts landlines 02x', () => {
    expect(normalizePhone('024 3333 4444')).toBe('02433334444');
  });
});

describe('validateContact', () => {
  const base = {
    name: 'Nguyễn Văn A',
    phone: '0777 333 868',
    consent: true,
    need: 'hop-tac-gia-cong',
  };
  it('accepts a valid submission', () => {
    const r = validateContact(base);
    expect(r.ok).toBe(true);
    expect(r.data.phone).toBe('0777333868');
    expect(r.data.need).toBe('hop-tac-gia-cong');
  });
  it('requires name, phone and consent', () => {
    const r = validateContact({});
    expect(r.errors).toMatchObject({ name: 'required', phone: 'required', consent: 'required' });
  });
  it('rejects bad email, unknown need, long fields', () => {
    const r = validateContact({ ...base, email: 'x@', need: 'hack', message: 'a'.repeat(2001) });
    expect(r.errors).toMatchObject({ email: 'invalid', need: 'invalid', message: 'too_long' });
  });
  it('strips control and invisible characters (header injection)', () => {
    const r = validateContact({ ...base, name: 'A\r\nBcc: x@y.z​' });
    expect(r.data.name).toBe('A  Bcc: x@y.z');
    expect(cleanText('a\r\nb c', true)).toBe('a\nb\nc');
  });
  it('page must be a safe path', () => {
    expect(validateContact({ ...base, page: '/lien-he/' }).data.page).toBe('/lien-he/');
    expect(validateContact({ ...base, page: 'https://evil' }).data.page).toBe('');
  });
});

describe('relatedProducts', () => {
  const mk = (id: string, cats: string[]) => ({
    id,
    data: { name: id, categories: cats, order: 1, featured: false, draft: false, related: [] },
  });
  it('returns at least 3, same category first', () => {
    const all = [mk('a', ['x']), mk('b', ['x']), mk('c', ['y']), mk('d', ['y']), mk('e', ['z'])];
    const r = relatedProducts(all[0], all, 4).map((p) => p.id);
    expect(r[0]).toBe('b');
    expect(r).toHaveLength(4);
    expect(r).not.toContain('a');
  });
});
