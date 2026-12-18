import { describe, expect, it } from 'vitest';
import {
  MESSAGES,
  NEEDS,
  cleanText,
  normalizePhone,
  parseQuantity,
  validateContact,
} from '../../src/lib/contact-form';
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
  it('quantity: empty or a whole number from 1 to 100 000', () => {
    for (const [q, v] of [
      ['', null],
      ['1', 1],
      ['200', 200],
      ['1.000', 1000],
      ['1 000', 1000],
      ['1,000', 1000],
      ['100.000', 100000],
      [500, 500],
    ] as const) {
      const r = validateContact({ ...base, quantity: q });
      expect([q, r.errors.quantity, r.data.quantity]).toEqual([q, undefined, v]);
    }
    for (const q of ['0', '100001', '100.001', '-5', '2,5', '1.5', 'abc', '10 hộp', '1e3', '١٢']) {
      expect([q, validateContact({ ...base, quantity: q }).errors.quantity]).toEqual([
        q,
        'invalid',
      ]);
    }
    expect(parseQuantity('12.34')).toBeUndefined();
  });
  it('email: ASCII only, accented domain or name refused with the Vietnamese message', () => {
    expect(
      validateContact({ ...base, email: 'a.b+c@cong-ty.com.vn' }).errors.email,
    ).toBeUndefined();
    for (const e of ['ban@bánh.vn', 'bán@banh.vn', 'a@xn--bnh-5na', 'a@b', 'a b@c.vn'])
      expect([e, validateContact({ ...base, email: e }).errors.email]).toEqual([e, 'invalid']);
    expect(MESSAGES.email.invalid).toBe('Email chưa đúng định dạng');
  });
  it('needs: the three CEO-approved options, product page prefill kept', () => {
    expect(Object.values(NEEDS)).toEqual([
      'Tư vấn sản phẩm',
      'Đặt quà – mua số lượng',
      'Hợp tác gia công',
    ]);
    const r = validateContact({ ...base, need: 'dat-qua-so-luong', products: ' Set quà Tết ' });
    expect(r.data).toMatchObject({ need: 'dat-qua-so-luong', products: 'Set quà Tết' });
    expect(validateContact({ ...base, products: 'x'.repeat(301) }).errors.products).toBe(
      'too_long',
    );
    expect(validateContact({ ...base, address: 'x'.repeat(201) }).errors.address).toBe('too_long');
    expect('company' in validateContact({ ...base, company: 'X' }).data).toBe(false);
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

describe('F5 wording (01-yeu-cau.md)', () => {
  it('uses the approved error messages', () => {
    expect(MESSAGES.quantity.invalid).toBe('Số lượng không hợp lệ');
    expect(MESSAGES.phone.invalid).toBe('Số điện thoại không hợp lệ');
    expect(MESSAGES.email.invalid).toBe('Email chưa đúng định dạng');
  });
});
