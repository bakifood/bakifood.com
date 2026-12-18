/** Lowercase, strip Vietnamese diacritics (đ -> d) and collapse whitespace. */
export function normalizeVi(input: string): string {
  return input
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export const SLUG_PATTERN = /^[a-z0-9-]{1,120}$/;

export function isValidSlug(slug: string): boolean {
  return SLUG_PATTERN.test(slug);
}

/** Vietnamese-aware slug: "Bánh Dẻo Đậu Xanh" -> "banh-deo-dau-xanh". Max 120 chars. */
export function slugify(input: string): string {
  return normalizeVi(input)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120)
    .replace(/-+$/g, '');
}
