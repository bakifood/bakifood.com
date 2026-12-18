// Contact form rules shared by the browser (src/scripts/form.ts) and the Worker
// (worker/contact.ts). 02-ky-thuat.md section 10 and 01-yeu-cau.md F5.

export const NEEDS = {
  'tu-van-san-pham': 'Tư vấn sản phẩm',
  'hop-tac-gia-cong': 'Hợp tác gia công',
  'qua-tang-doanh-nghiep': 'Quà tặng doanh nghiệp',
} as const;
export type Need = keyof typeof NEEDS;

export const LIMITS = { name: 100, phone: 20, email: 254, company: 150, message: 2000 } as const;

export type FieldError = 'required' | 'invalid' | 'too_long';
export type ContactErrors = Partial<
  Record<'name' | 'phone' | 'email' | 'company' | 'need' | 'message' | 'consent', FieldError>
>;

export interface ContactInput {
  name: string;
  phone: string;
  email: string;
  company: string;
  need: Need;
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

const EMAIL_RE = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$/;

export function isValidEmail(email: string): boolean {
  return email.length <= LIMITS.email && EMAIL_RE.test(email);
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
  const company = cleanText(raw.company);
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
  if (company.length > LIMITS.company) errors.company = 'too_long';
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
      company,
      need,
      message,
      consent,
      page: /^\/[a-z0-9/_-]{0,199}$/.test(page) ? page : '',
      website,
    },
  };
}

/** Vietnamese messages for each field error (browser only). */
export const MESSAGES: Record<string, Partial<Record<FieldError, string>>> = {
  name: { required: 'Vui lòng nhập họ tên', too_long: 'Họ tên tối đa 100 ký tự' },
  phone: {
    required: 'Vui lòng nhập số điện thoại',
    invalid: 'Số điện thoại không hợp lệ',
    too_long: 'Số điện thoại không hợp lệ',
  },
  email: { invalid: 'Email không hợp lệ' },
  company: { too_long: 'Tên công ty tối đa 150 ký tự' },
  message: { too_long: 'Nội dung tối đa 2000 ký tự' },
  need: { invalid: 'Vui lòng chọn nhu cầu' },
  consent: { required: 'Vui lòng đồng ý để Baki liên hệ tư vấn' },
};
