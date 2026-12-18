// Sliding-window rate limit per IP + daily email cap, stored in D1 (02-ky-thuat.md 10.1).
import type { D1Database } from './types';

/** IPv4 as is; IPv6 reduced to its /64 block (first 4 groups after expanding "::"). */
export function ipBlock(ip: string): string {
  const v = ip.trim().toLowerCase();
  if (!v.includes(':')) return v;
  const [head, tail = ''] = v.split('::');
  const h = head ? head.split(':') : [];
  const t = v.includes('::') && tail ? tail.split(':') : [];
  const groups = v.includes('::') ? [...h, ...Array(8 - h.length - t.length).fill('0'), ...t] : h;
  return groups
    .slice(0, 4)
    .map((g) => (g || '0').replace(/^0+(?=.)/, ''))
    .join(':');
}

export async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** "YYYY-MM-DD" in Vietnam time (UTC+7, no DST). */
export function vnDay(nowMs: number): string {
  return new Date(nowMs + 7 * 3600_000).toISOString().slice(0, 10);
}

/** Atomic insert-if-under-limit. true = allowed (and counted). */
export async function takeRateSlot(
  db: D1Database,
  ipKey: string,
  nowSec: number,
  windowSec: number,
  max: number,
): Promise<boolean> {
  const r = await db
    .prepare(
      `INSERT INTO contact_rate (ip_key, ts)
       SELECT ?1, ?2
       WHERE (SELECT COUNT(*) FROM contact_rate WHERE ip_key = ?1 AND ts > ?2 - ?3) < ?4`,
    )
    .bind(ipKey, nowSec, windowSec, max)
    .run();
  return r.meta.changes === 1;
}

/** Atomic daily counter. true = under the cap (and counted). */
export async function takeDailySlot(db: D1Database, day: string, cap: number): Promise<boolean> {
  const r = await db
    .prepare(
      `INSERT INTO daily_send (day, count) VALUES (?1, 1)
       ON CONFLICT(day) DO UPDATE SET count = count + 1 WHERE count < ?2`,
    )
    .bind(day, cap)
    .run();
  return r.meta.changes === 1;
}

/** Hourly cron: drop rate rows older than 1 hour and daily rows older than 7 days. */
export async function cleanup(db: D1Database, nowMs: number): Promise<void> {
  const nowSec = Math.floor(nowMs / 1000);
  await db
    .prepare('DELETE FROM contact_rate WHERE ts < ?1')
    .bind(nowSec - 3600)
    .run();
  await db
    .prepare('DELETE FROM daily_send WHERE day < ?1')
    .bind(vnDay(nowMs - 7 * 86400_000))
    .run();
}
