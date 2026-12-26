// Schedule a week's bakifood.vn posts in WordPress (status "future", WP publishes them itself).
// Usage: node publish-vn.mjs <weekDir> [--apply]. Idempotent: an existing post with the same slug is updated.
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const { api } = await import(pathToFileURL(path.resolve(HERE, '../tmp/bakifood-vn/lib.mjs')).href);
const mm = path.resolve(HERE, '../../source/node_modules/.pnpm/micromark@4.0.3_supports-color@10.2.2/node_modules/micromark/index.js');
const { micromark } = await import(pathToFileURL(mm).href);
const week = path.resolve(HERE, process.argv[2]);
const APPLY = process.argv.includes('--apply');
const CAT = { slug: 'cam-nang-tet', name: 'Cẩm nang Tết', description: 'Kiến thức, phong tục và mẹo hay cho mùa Tết từ Baki Foods.' };

function parse(file) {
  const m = readFileSync(file, 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, ''); }
  return { fm, body: m[2] };
}

let cat = (await api('wp/v2/categories', { query: { slug: CAT.slug } })).json[0];
if (!cat && APPLY) cat = (await api('wp/v2/categories', { method: 'POST', body: CAT })).json;
console.log('category', cat?.id ?? '(will create)');

const dir = path.join(week, 'vn');
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const { fm, body } = parse(path.join(dir, f));
  const date = fm.date.replace(' ', 'T') + ':00';
  const post = {
    slug: fm.slug, title: fm.title, content: micromark(body), date,
    // WordPress publishes "future" posts itself; a date already passed (Vietnam time) is published now.
    status: new Date(date + '+07:00') <= new Date() ? 'publish' : 'future',
    categories: cat ? [cat.id] : [], featured_media: Number(fm.cover), comment_status: 'closed',
    excerpt: fm.metaDescription,
  };
  const found = (await api('wp/v2/posts', { query: { slug: fm.slug, status: 'publish,future,draft', context: 'edit' } })).json[0];
  if (!APPLY) { console.log('plan', found ? 'update ' + found.id : 'create', date, fm.slug); continue; }
  const r = await api(found ? `wp/v2/posts/${found.id}` : 'wp/v2/posts', { method: 'POST', body: post });
  const id = r.json.id;
  const seo = await api('rankmath/v1/updateMeta', { method: 'POST', body: { objectID: id, objectType: 'post', meta: {
    rank_math_title: fm.metaTitle, rank_math_description: fm.metaDescription, rank_math_focus_keyword: fm.keyword,
  } } });
  console.log(r.status, id, r.json.status, r.json.date, fm.slug, 'seo', seo.status);
}
