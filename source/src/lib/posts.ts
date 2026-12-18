import { getCollection, type CollectionEntry } from 'astro:content';

let cache: Promise<CollectionEntry<'posts'>[]> | undefined;

/** Published posts, newest first (F9). Read once per build (the header asks on every page). */
export function publishedPosts(): Promise<CollectionEntry<'posts'>[]> {
  cache ??= getCollection('posts', (p) => !p.data.draft).then((all) =>
    all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()),
  );
  return cache;
}

export const formatDateVi = (d: Date) =>
  d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  });
