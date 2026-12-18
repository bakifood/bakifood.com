/** Keep digits only. */
function digits(phone: string): string {
  return phone.replace(/\D/g, '');
}

/** "0777333868" -> "0777.333.868". Other lengths are returned as digits. */
export function formatPhoneDisplay(phone: string): string {
  const d = digits(phone);
  if (d.length === 10) return `${d.slice(0, 4)}.${d.slice(4, 7)}.${d.slice(7)}`;
  return d;
}

/** "0777333868" -> "tel:0777333868". */
export function telLink(phone: string): string {
  return `tel:${digits(phone)}`;
}

/** "0777122468" -> "https://zalo.me/0777122468". */
export function zaloLink(phone: string): string {
  return `https://zalo.me/${digits(phone)}`;
}
