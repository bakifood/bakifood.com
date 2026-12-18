// "Liên hệ tư vấn" form rules shared by the browser (src/scripts/form.ts) and the Worker
// (worker/contact.ts). 02-ky-thuat.md section 10 and 01-yeu-cau.md F5.

/** Need codes sent by the form; the Vietnamese labels are mapped here, on the server side too. */
export const NEEDS = {
  'tu-van-san-pham': 'Tư vấn sản phẩm',
  'dat-qua-so-luong': 'Đặt quà – mua số lượng',
  'hop-tac-gia-cong': 'Hợp tác gia công',
} as const;
export type Need = keyof typeof NEEDS;

export const LIMITS = {
  name: 100,
  phone: 20,
  email: 254,
  products: 300,
  quantity: 20,
  address: 200,
  message: 2000,
} as const;
export const MAX_QUANTITY = 100_000;

export type FieldName =
  'name' | 'phone' | 'email' | 'need' | 'products' | 'quantity' | 'address' | 'message' | 'consent';
export type FieldError = 'required' | 'invalid' | 'too_long';
export type ContactErrors = Partial<Record<FieldName, FieldError>>;

export interface ContactInput {
  name: string;
  phone: string;
  email: string;
  need: Need;
  /** "Sản phẩm quan tâm": prefilled on a product page, staff may add more. */
  products: string;
  /** Integer 1..100 000, or null when left empty. */
  quantity: number | null;
  /** "Địa chỉ / khu vực giao". */
  address: string;
  message: string;
  consent: boolean;
  page: string;
  website: string;
}

/** Remove control/invisible format characters; keep newlines only when asked. */
export function cleanText(value: unknown, keepNewlines = false): string {
  let s = typeof value === 'string' ? value : '';
  s = s.replace(/[\u2028\u2029]/g, keepNewlines ? '\n' : ' ');
  s = keepNewlines
    ? s.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n]/gu, '')
    : s.replace(/\p{Cc}/gu, ' ');
  return s.replace(/\p{Cf}/gu, '').trim();
}

/** "+84 777 333 868" -> "0777333868". Returns null when not a valid VN number. */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/[\s.-]/g, '');
  if (d.startsWith('+84')) d = '0' + d.slice(3);
  else if (/^84\d{9,10}$/.test(d)) d = '0' + d.slice(2);
  if (/^0[35789]\d{8}$/.test(d) || /^02\d{8,9}$/.test(d)) return d;
  return null;
}

// ASCII only, local part and domain: "a@bánh.vn" is refused (Resend and most mail servers
// would not deliver a reply to it, and IDN look-alikes are a phishing risk in reply_to).
const EMAIL_RE = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$/;

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
}

/**
 * "200", "1.000", "1 000", "1,000" -> integer; null when empty.
 * Returns undefined when it is not a whole number from 1 to 100 000.
 */
export function parseQuantity(raw: string): number | null | undefined {
  if (!raw) return null;
  if (!/^\d{1,3}(?:[., ]?\d{3})*$/.test(raw)) return undefined;
  const n = Number(raw.replace(/[., ]/g, ''));
  return Number.isSafeInteger(n) && n >= 1 && n <= MAX_QUANTITY ? n : undefined;
}

/** Validate and clean raw form data (object from JSON or FormData). */
export function validateContact(raw: Record<string, unknown>): {
  ok: boolean;
  errors: ContactErrors;
  data: ContactInput;
} {
  const errors: ContactErrors = {};
  const name = cleanText(raw.name);
  const phoneRaw = cleanText(raw.phone);
  const email = cleanText(raw.email);
  const products = cleanText(raw.products);
  const quantityRaw = cleanText(
    typeof raw.quantity === 'number' ? String(raw.quantity) : raw.quantity,
  );
  const address = cleanText(raw.address);
  const message = cleanText(raw.message, true);
  const needRaw = cleanText(raw.need);
  const page = cleanText(raw.page);
  const website = cleanText(raw.website);

  if (!name) errors.name = 'required';
  else if (name.length > LIMITS.name) errors.name = 'too_long';

  let phone = '';
  if (!phoneRaw) errors.phone = 'required';
  else if (phoneRaw.length > LIMITS.phone) errors.phone = 'too_long';
  else {
    const p = normalizePhone(phoneRaw);
    if (p) phone = p;
    else errors.phone = 'invalid';
  }

  if (email && !isValidEmail(email)) errors.email = 'invalid';
  if (products.length > LIMITS.products) errors.products = 'too_long';

  let quantity: number | null = null;
  if (quantityRaw.length > LIMITS.quantity) errors.quantity = 'invalid';
  else {
    const q = parseQuantity(quantityRaw);
    if (q === undefined) errors.quantity = 'invalid';
    else quantity = q;
  }

  if (address.length > LIMITS.address) errors.address = 'too_long';
  if (message.length > LIMITS.message) errors.message = 'too_long';

  const need: Need = needRaw in NEEDS ? (needRaw as Need) : 'tu-van-san-pham';
  if (needRaw && !(needRaw in NEEDS)) errors.need = 'invalid';

  const consent = raw.consent === true || raw.consent === 'on' || raw.consent === 'true';
  if (!consent) errors.consent = 'required';

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    data: {
      name,
      phone,
      email,
      need,
      products,
      quantity,
      address,
      message,
      consent,
      page: /^\/[a-z0-9/_-]{0,199}$/.test(page) ? page : '',
      website,
    },
  };
}

/** Vietnamese messages for each field error (browser only). */
export const MESSAGES: Record<FieldName, Partial<Record<FieldError, string>>> = {
  name: { required: 'Vui lòng nhập họ tên', too_long: 'Họ tên tối đa 100 ký tự' },
  phone: {
    required: 'Vui lòng nhập số điện thoại',
    invalid: 'Số điện thoại không hợp lệ',
    too_long: 'Số điện thoại không hợp lệ',
  },
  email: { invalid: 'Email chưa đúng định dạng' },
  need: { invalid: 'Vui lòng chọn nhu cầu' },
  products: { too_long: 'Tối đa 300 ký tự' },
  quantity: { invalid: 'Số lượng là số nguyên từ 1 đến 100.000' },
  address: { too_long: 'Tối đa 200 ký tự' },
  message: { too_long: 'Nội dung tối đa 2000 ký tự' },
  consent: { required: 'Vui lòng đồng ý để Baki liên hệ tư vấn' },
};
