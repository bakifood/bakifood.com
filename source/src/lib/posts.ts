import { getCollection, type CollectionEntry } from 'astro:content';

let cache: Promise<CollectionEntry<'posts'>[]> | undefined;

/** Published posts, newest first (F9). Read once per build (the header asks on every page).
 *  A post dated in the future stays hidden until a build runs on/after its date: the daily
 *  rebuild (.github/workflows/daily-publish.yml) publishes scheduled posts each morning. */
export function publishedPosts(): Promise<CollectionEntry<'posts'>[]> {
  cache ??= getCollection(
    'posts',
    (p) => !p.data.draft && p.data.date.getTime() <= Date.now(),
  ).then((all) => all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()));
  return cache;
}

export const formatDateVi = (d: Date) =>
  d.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Ho_Chi_Minh',
  });
