import { normalizeVi } from './text';

export interface ProductLike {
  id: string;
  data: {
    name: string;
    categories: string[];
    order: number;
    featured: boolean;
    draft: boolean;
    related: { id: string }[];
  };
}

/** Published products in display order. */
export function publishedSorted<T extends ProductLike>(list: T[]): T[] {
  return list
    .filter((p) => !p.data.draft)
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name, 'vi'));
}

export function inCategory<T extends ProductLike>(list: T[], slug: string): T[] {
  return list.filter((p) => p.data.categories.includes(slug));
}

/**
 * Related products: explicit `related` first, then same category, then anything,
 * until `min` items (F3: at least 3).
 */
export function relatedProducts<T extends ProductLike>(product: T, all: T[], min = 4): T[] {
  const others = all.filter((p) => p.id !== product.id);
  const picked: T[] = [];
  const add = (p: T | undefined) => {
    if (p && !picked.includes(p) && picked.length < min) picked.push(p);
  };
  for (const r of product.data.related) add(others.find((p) => p.id === r.id));
  for (const p of others)
    if (p.data.categories.some((c) => product.data.categories.includes(c))) add(p);
  for (const p of others) add(p);
  return picked;
}

/** Text used by the search box (diacritics removed). */
export function searchText(name: string, extra = ''): string {
  return normalizeVi(`${name} ${extra}`);
}

/** First ~155 chars of plain text for meta description. */
export function excerpt(markdown: string, max = 155): string {
  const text = markdown
    .replace(/<[^>]*>/g, ' ')
    .replace(/[*_#>`[\]()-]/g, ' ')
    .replace(/&lt;|&gt;|&amp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}
