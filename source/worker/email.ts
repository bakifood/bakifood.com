// Build the notification email (text only) and send it via Resend (02-ky-thuat.md 10.4).
import { NEEDS, isValidEmail, type ContactInput } from '../src/lib/contact-form';

export const FROM = 'Website Bakifood <website@mail.bakifood.com>';
const EMPTY = '(không nhập)';

/** dd/mm/yyyy HH:mm in Vietnam time. */
export function vnDateTime(nowMs: number): string {
  const d = new Date(nowMs + 7 * 3600_000);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

/** 100000 -> "100.000" (Vietnamese thousands separator). */
export const groupThousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** CONTACT_TO secret: comma separated addresses. Null when empty or any address is invalid. */
export function parseRecipients(value: string | undefined): string[] | null {
  const list = (value ?? '')
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean);
  if (!list.length || list.length > 10 || !list.every(isValidEmail)) return null;
  return [...new Set(list.map((a) => a.toLowerCase()))];
}

export function buildEmail(data: ContactInput, to: string[], nowMs: number) {
  const need = NEEDS[data.need];
  const or = (s: string) => s || EMPTY;
  // 01-yeu-cau.md F5: "[Bakifood.com] Liên hệ tư vấn - <Nhu cầu> - <Họ tên>".
  const subject = `[Bakifood.com] Liên hệ tư vấn - ${need} - ${data.name}`.slice(0, 150);
  const text = [
    'Thông tin dưới đây do khách tự nhập trên website, chưa được xác minh. Không mở link lạ trong nội dung.',
    '',
    `Nhu cầu: ${need}`,
    `Họ tên: ${data.name}`,
    `Số điện thoại: ${data.phone}`,
    `Email: ${or(data.email)}`,
    `Sản phẩm quan tâm: ${or(data.products)}`,
    `Số lượng: ${data.quantity === null ? EMPTY : groupThousands(data.quantity)}`,
    `Địa chỉ/khu vực giao: ${or(data.address)}`,
    `Nội dung: ${or(data.message)}`,
    // Only sent after consent (validateContact refuses otherwise).
    `Đã đồng ý: ${data.consent ? 'Có' : 'Không'}`,
    `Trang gửi form: ${data.page || '(không xác định)'}`,
    `Thời gian gửi: ${vnDateTime(nowMs)}`,
  ].join('\n');
  const email: { from: string; to: string[]; subject: string; text: string; reply_to?: string } = {
    from: FROM,
    to,
    subject,
    text,
  };
  if (data.email && isValidEmail(data.email)) email.reply_to = data.email;
  return email;
}

/** Returns the Resend HTTP status (0 on timeout/network error). */
export async function sendResend(
  fetchFn: typeof fetch,
  apiKey: string,
  email: ReturnType<typeof buildEmail>,
  idempotencyKey: string,
): Promise<number> {
  try {
    const res = await fetchFn('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey,
      },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(10_000),
    });
    return res.status;
  } catch {
    return 0;
  }
}
