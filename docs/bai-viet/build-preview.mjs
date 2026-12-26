// Build one HTML page to review a week of SEO posts (both sites). Usage: node build-preview.mjs <weekDir>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const mm = path.resolve(HERE, '../../source/node_modules/.pnpm/micromark@4.0.3_supports-color@10.2.2/node_modules/micromark/index.js');
const { micromark } = await import(pathToFileURL(mm).href);
const week = path.resolve(HERE, process.argv[2]);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, '');
  }
  return { fm, body: m[2], words: m[2].split(/\s+/).filter(Boolean).length };
}
const sections = [];
let toc = '';
let n = 0;
for (const site of ['com', 'vn']) {
  const dir = path.join(week, site);
  const files = readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  toc += `<h3>bakifood.${site} (${files.length} bài)</h3><ol>`;
  for (const f of files) {
    const { fm, body, words } = parse(path.join(dir, f));
    const id = `bai-${++n}`;
    const kwCount = (body.toLowerCase().match(new RegExp(fm.keyword.toLowerCase(), 'g')) || []).length;
    toc += `<li><a href="#${id}">${esc(fm.title)}</a> <small>· đăng ${esc(fm.date)}</small></li>`;
    sections.push(`<article id="${id}" class="post">
<div class="meta"><b>${fm.site}</b> · Đăng: <b>${esc(fm.date)}</b> · ${words} chữ · Từ khoá: <b>${esc(fm.keyword)}</b> (xuất hiện ${kwCount} lần)<br>
Đường dẫn: <code>https://${fm.site}/${site === 'com' ? 'tin-tuc/' : ''}${esc(fm.slug)}/</code></div>
<div class="serp"><div class="t">${esc(fm.metaTitle)}</div><div class="u">${fm.site} › ${esc(fm.slug)}</div><div class="d">${esc(fm.metaDescription)}</div>
<small>Xem trước trên Google · tiêu đề ${fm.metaTitle.length}/60 ký tự · mô tả ${fm.metaDescription.length}/160 ký tự</small></div>
<h1>${esc(fm.title)}</h1>${micromark(body)}</article>`);
  }
  toc += '</ol>';
}
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Duyệt bài SEO · ${path.basename(week)}</title><style>
body{font:17px/1.7 "Be Vietnam Pro",system-ui,sans-serif;color:#2a2a2a;background:#f6f1e7;margin:0}
.wrap{max-width:780px;margin:0 auto;padding:24px 18px 80px}
.toc,.post{background:#fff;border-radius:14px;padding:22px 26px;margin:0 0 28px;box-shadow:0 6px 24px -16px #0004}
h1{font:600 1.75rem/1.25 "Playfair Display",Georgia,serif;color:#24402c;margin:.6em 0 .4em}
h2{color:#24402c;font-size:1.3rem;margin:1.6em 0 .4em}h3{color:#7a5716;font-size:1.1rem}
a{color:#2f7d32}blockquote{margin:1em 0;padding:.4em 1em;border-left:3px solid #b8862c;background:#fbf6ea}
.meta{font-size:.85rem;color:#666;border-bottom:1px dashed #ddd;padding-bottom:10px}
.serp{margin:14px 0;padding:12px 14px;border:1px solid #e3e3e3;border-radius:10px;font-family:arial,sans-serif;background:#fcfcfc}
.serp .t{color:#1a0dab;font-size:19px;line-height:1.3}.serp .u{color:#006621;font-size:13px}.serp .d{color:#545454;font-size:14px;line-height:1.5}
.serp small{color:#999}code{font-size:.85em}
</style></head><body><div class="wrap"><div class="toc"><h1>Duyệt bài SEO tuần ${esc(path.basename(week))}</h1>
<p>14 bài, mỗi trang 7 bài riêng, không trùng nội dung. Mỗi bài có khung "Xem trước trên Google" (tiêu đề và mô tả hiện trên kết quả tìm kiếm).</p>${toc}</div>
${sections.join('\n')}</div></body></html>`;
const out = path.join(week, 'xem-truoc.html');
writeFileSync(out, html);
console.log('wrote', out, n, 'posts');
