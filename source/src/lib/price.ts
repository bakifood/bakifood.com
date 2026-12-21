// Retail prices (CEO 21/12/2026): shown with the label below, exactly as in the Tết 2027 catalogue.
// Display only: the site has no cart and no online ordering.

export const PRICE_LABEL = 'Giá bán lẻ (đã gồm VAT)';

export interface PriceRow {
  variant?: string;
  price: number;
  unit?: string;
  detail?: string;
}

/** 475000 -> "475.000" (Vietnamese thousands separator). */
export function formatVnd(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/** Lowest and highest price; `unit` only when every row has the same one. */
export function priceRange(
  rows: PriceRow[] | undefined,
): { min: number; max: number; unit?: string } | null {
  if (!rows?.length) return null;
  const prices = rows.map((r) => r.price);
  const units = new Set(rows.map((r) => r.unit ?? ''));
  const unit = units.size === 1 ? [...units][0] : '';
  return { min: Math.min(...prices), max: Math.max(...prices), ...(unit ? { unit } : {}) };
}

/** Plain text of the range, e.g. "395.000₫ – 475.000₫" or "210.000₫ /túi 500g". */
export function priceText(rows: PriceRow[] | undefined): string {
  const r = priceRange(rows);
  if (!r) return '';
  const amount =
    r.min === r.max ? `${formatVnd(r.min)}₫` : `${formatVnd(r.min)}₫ – ${formatVnd(r.max)}₫`;
  return r.unit ? `${amount} ${r.unit}` : amount;
}
