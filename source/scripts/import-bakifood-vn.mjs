#!/usr/bin/env node
// One-off import from the public WooCommerce Store API / WP REST API of bakifood.vn
// (02-ky-thuat.md, section 8). Data from bakifood.vn is UNTRUSTED: it is only read,
// filtered through an allowlist, converted to Markdown and written with yaml.stringify.
//
// Usage (from source/):  node scripts/import-bakifood-vn.mjs [--skip-images]
// Writes:
//   src/content/products/<slug>.md, src/assets/products/<slug>-N.jpg
//   src/data/categories.json
//   src/content/policies/<slug>.md
//   scripts/data/danh-sach-san-pham.csv, scripts/data/bakifood-vn-urls.txt
//   ../docs/tmp/import-report.md
import { mkdir, readFile, writeFile, readdir, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import {
  IMAGE_URL_PREFIX,
  SLUG_RE,
  SUSPICIOUS_TEXT,
  applyEdits,
  auditHtml,
  cleanProductName,
  decodeEntities,
  extractImageSrcs,
  extractSections,
  htmlToMarkdown,
  isAllowedImageUrl,
  sanitizeUntrustedHtml,
  specFromName,
  toCsv,
  toMarkdownFile,
  toOriginalImageUrl,
} from './lib/import-utils.mjs';
import { slugify } from '../src/lib/text.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://bakifood.vn';
const UA = 'Mozilla/5.0 (compatible; site-migration-script/1.0)';
const MAX_JSON_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
const TIMEOUT_MS = 30_000;
const MAX_INPUT_PIXELS = 50_000_000;
// 1600px matches the largest size the site generates (lightbox); keeps images under ~30MB.
const MAX_EDGE = 1600;
const SKIP_IMAGES = process.argv.includes('--skip-images');

const PATHS = {
  products: path.join(ROOT, 'src/content/products'),
  policies: path.join(ROOT, 'src/content/policies'),
  productImages: path.join(ROOT, 'src/assets/products'),
  categories: path.join(ROOT, 'src/data/categories.json'),
  csv: path.join(ROOT, 'scripts/data/danh-sach-san-pham.csv'),
  urls: path.join(ROOT, 'scripts/data/bakifood-vn-urls.txt'),
  policyEdits: path.join(ROOT, 'scripts/data/policy-edits.json'),
  productOverrides: path.join(ROOT, 'scripts/data/product-overrides.json'),
  report: path.join(ROOT, '../docs/tmp/import-report.md'),
  imageCache: path.join(ROOT, '../docs/tmp/import/image-cache'),
};

// Category slug -> seasonal flag.
const SEASONAL = {
  'bst-set-qua-tet': 'tet',
  'san-pham-banh-keo-tet': 'tet',
  'banh-trung-thu': 'trung-thu',
};

// 7 policies: old post slug -> new slug + display order.
const POLICIES = [
  { old: 'chinh-sach-thanh-toan', slug: 'thanh-toan', order: 1 },
  { old: 'chinh-sach-doi-tra-hoan-tien', slug: 'doi-tra-hoan-tien', order: 2 },
  { old: 'chinh-sach-kiem-hang', slug: 'kiem-hang', order: 3 },
  { old: 'huong-dan-mua-hang', slug: 'huong-dan-mua-hang', order: 4 },
  { old: 'dieu-khoan', slug: 'dieu-khoan', order: 5 },
  { old: 'chinh-sach-giao-hang', slug: 'giao-hang', order: 6 },
  { old: 'chinh-sach-bao-mat', slug: 'bao-mat', order: 7 },
];

const report = {
  slugIssues: [],
  missingFields: [],
  duplicates: [],
  renamed: [],
  filtered: [],
  images: [],
  imageErrors: [],
  suspicious: [],
  policies: [],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Read a response body with a hard byte limit (Content-Length is not trusted). */
async function readLimited(res, limit) {
  const reader = res.body.getReader();
  const chunks = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      throw new Error(`response larger than ${limit} bytes`);
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}

async function fetchJson(pathname) {
  const url = new URL(pathname, BASE);
  if (url.origin !== BASE) throw new Error(`refusing to fetch ${url}`);
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    redirect: 'error',
  });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  const buf = await readLimited(res, MAX_JSON_BYTES);
  return JSON.parse(buf.toString('utf8'));
}

async function fetchText(pathname) {
  const url = new URL(pathname, BASE);
  if (url.origin !== BASE) throw new Error(`refusing to fetch ${url}`);
  const res = await fetch(url, {
    headers: { 'User-Agent': UA },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    redirect: 'error',
  });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  return (await readLimited(res, MAX_JSON_BYTES)).toString('utf8');
}

/**
 * Download one image under the rules of 02-ky-thuat.md 8.1: allowed prefix only
 * (checked again on every redirect hop), <= 25 MB, 30 s timeout, no SVG.
 */
async function downloadImage(src) {
  let url = src;
  for (let hop = 0; hop < 4; hop++) {
    if (!isAllowedImageUrl(url)) throw new Error(`URL not allowed: ${url}`);
    const res = await fetch(url, {
      headers: { 'User-Agent': UA },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      redirect: 'manual',
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) throw new Error(`redirect without location: ${url}`);
      url = new URL(loc, url).href;
      continue;
    }
    if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
    const type = (res.headers.get('content-type') ?? '').toLowerCase();
    if (!type.startsWith('image/') || type.includes('svg')) {
      throw new Error(`unexpected content-type ${type}: ${url}`);
    }
    const declared = Number(res.headers.get('content-length') ?? 0);
    if (declared > MAX_IMAGE_BYTES) throw new Error(`too large (${declared}): ${url}`);
    return { buffer: await readLimited(res, MAX_IMAGE_BYTES), finalUrl: url };
  }
  throw new Error(`too many redirects: ${src}`);
}

/** Decode with a pixel limit, auto-rotate, fit in MAX_EDGE, re-encode as JPEG (metadata dropped). */
async function reencodeImage(buffer) {
  const img = sharp(buffer, { limitInputPixels: MAX_INPUT_PIXELS, failOn: 'error' });
  const meta = await img.metadata();
  if (!['jpeg', 'png', 'webp', 'gif', 'avif', 'heif'].includes(meta.format ?? '')) {
    throw new Error(`unsupported image format ${meta.format}`);
  }
  return img
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 78, mozjpeg: true })
    .toBuffer({ resolveWithObject: true });
}

const sha256 = (data) => createHash('sha256').update(data).digest('hex');
/** Output hash -> file name already written, so identical images share one file. */
const writtenImages = new Map();

async function saveProductImage(src, slug, index) {
  const file = `${slug}-${index}.jpg`;
  const dest = path.join(PATHS.productImages, file);
  if (SKIP_IMAGES) return file;
  const cacheKey = sha256(src);
  const cacheFile = path.join(PATHS.imageCache, cacheKey);
  let buffer;
  try {
    buffer = await readFile(cacheFile);
  } catch {
    const dl = await downloadImage(src);
    buffer = dl.buffer;
    await writeFile(cacheFile, buffer);
    await sleep(300);
  }
  const { data, info } = await reencodeImage(buffer);
  const hash = sha256(data);
  const existing = writtenImages.get(hash);
  if (existing) {
    report.images.push(`${file}: trùng ${existing}, dùng chung file`);
    return existing;
  }
  writtenImages.set(hash, file);
  await writeFile(dest, data);
  report.images.push(`${file}: ${info.width}x${info.height}, ${Math.round(data.length / 1024)} KB`);
  return file;
}

async function emptyDir(dir, keep = () => false) {
  await mkdir(dir, { recursive: true });
  for (const f of await readdir(dir)) if (!keep(f)) await rm(path.join(dir, f), { force: true });
}

function checkSlug(raw, context) {
  if (SLUG_RE.test(raw)) return raw;
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // Malformed %-escape from untrusted data: slugify the raw text instead.
  }
  const fixed = slugify(decoded);
  report.slugIssues.push(`${context}: slug "${raw}" không hợp lệ -> "${fixed}"`);
  if (!SLUG_RE.test(fixed)) return null;
  return fixed;
}

function noteSuspicious(where, text) {
  const m = SUSPICIOUS_TEXT.exec(text);
  if (m) report.suspicious.push(`${where}: "${m[0]}"`);
}

function recordFiltered(where, html) {
  const a = auditHtml(html);
  const parts = [];
  if (Object.keys(a.droppedTags).length) parts.push(`thẻ bỏ: ${JSON.stringify(a.droppedTags)}`);
  if (Object.keys(a.eventAttrs).length)
    parts.push(`thuộc tính on*: ${JSON.stringify(a.eventAttrs)}`);
  if (a.badLinks.length) parts.push(`link bỏ: ${JSON.stringify(a.badLinks)}`);
  if (parts.length) report.filtered.push(`${where}: ${parts.join('; ')}`);
}

// CEO 18/12/2026: categories removed from the new site. Old URL -> 301 target is in
// scripts/data/redirect-overrides.json. Products only in a dropped category are reported.
const DROPPED_CATEGORIES = new Set(['hat-dinh-duong-tra']);

async function importProducts(overrides) {
  const products = await fetchJson('/wp-json/wc/store/v1/products?per_page=100');
  const categoriesRaw = await fetchJson('/wp-json/wc/store/v1/products/categories?per_page=100');
  if (!Array.isArray(products) || !Array.isArray(categoriesRaw))
    throw new Error('unexpected API shape');
  if (products.length >= 100) throw new Error('100+ products: add pagination');

  // Some products come back with an empty `categories` array, so membership is
  // also read from the per-category product listing.
  const membership = new Map();
  const categories = [];
  for (const c of categoriesRaw) {
    const slug = checkSlug(String(c.slug), `danh mục ${c.id}`);
    if (!slug) continue;
    if (DROPPED_CATEGORIES.has(slug)) {
      report.missingFields.push(`danh mục ${slug}: bỏ theo quyết định CEO`);
      continue;
    }
    const list = await fetchJson(
      `/wp-json/wc/store/v1/products?category=${encodeURIComponent(c.id)}&per_page=100`,
    );
    for (const p of list) {
      if (!membership.has(p.id)) membership.set(p.id, new Set());
      membership.get(p.id).add(slug);
    }
    categories.push({
      slug,
      name: decodeEntities(c.name),
      description: c.description ? htmlToMarkdown(c.description) : '',
      count: list.length,
    });
  }
  // Display order: seasonal collections last.
  const ORDER = [
    'banh-quy-keo-healthy',
    'san-pham-banh-keo-tet',
    'bst-set-qua-tet',
    'banh-trung-thu',
  ];
  categories.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));
  const categoriesJson = categories.map((c, i) => ({
    slug: c.slug,
    name: c.name,
    description: c.description,
    image: '',
    order: (i + 1) * 10,
  }));

  await emptyDir(PATHS.products);
  if (!SKIP_IMAGES) await emptyDir(PATHS.productImages, (f) => f === '.gitkeep');
  await mkdir(PATHS.imageCache, { recursive: true });

  const rows = [];
  const kept = new Map(); // slug -> {frontmatter, body}
  let order = 0;
  for (const p of products) {
    order += 10;
    const oldSlug = String(p.slug);
    const oldUrl = `${BASE}/${encodeURIComponent(oldSlug)}/`;
    const oldName = decodeEntities(p.name);
    const ov = overrides[oldSlug] ?? {};
    let slug = checkSlug(ov.slug ?? oldSlug, `sản phẩm ${p.id}`);
    const row = {
      old_url: oldUrl,
      old_name: oldName,
      name: '',
      slug: slug ?? '',
      categories: '',
      seasonal: '',
      merged_into: ov.mergeInto ?? '',
      note: ov.note ?? '',
    };
    rows.push(row);
    if (!slug) {
      row.note = `${row.note} BỎ: slug không hợp lệ`.trim();
      continue;
    }

    const cleaned = cleanProductName(p.name);
    const name = ov.name ?? cleaned.name;
    const subtitle = ov.subtitle ?? cleaned.subtitle;
    if (name !== oldName) report.renamed.push(`${oldSlug}: "${oldName}" -> "${name}"`);
    const cats = new Set(
      (p.categories ?? []).map((c) => String(c.slug)).filter((s) => SLUG_RE.test(s)),
    );
    for (const s of membership.get(p.id) ?? []) cats.add(s);
    const catList = ORDER.filter((s) => cats.has(s));
    if (!catList.length && [...cats].some((c) => DROPPED_CATEGORIES.has(c)))
      report.missingFields.push(`${slug}: chỉ thuộc danh mục đã bỏ, cần chọn danh mục mới`);
    const seasonal = catList.map((c) => SEASONAL[c]).find(Boolean) ?? null;
    row.name = name;
    row.categories = catList.join('|');
    row.seasonal = seasonal ?? '';

    if (row.merged_into) continue; // merged duplicates: CSV row only, no file

    const html = `${p.short_description ?? ''}\n${p.description ?? ''}`;
    recordFiltered(`sản phẩm ${slug}`, html);
    noteSuspicious(`sản phẩm ${slug}`, `${p.name} ${html}`);
    const body = htmlToMarkdown(html);
    const sections = extractSections(body);

    // Images: main image(s) from the API, then images embedded in the description.
    const srcs = [];
    for (const img of p.images ?? []) if (img?.src) srcs.push(String(img.src));
    for (const s of extractImageSrcs(sanitizeUntrustedHtml(html))) srcs.push(toOriginalImageUrl(s));
    const unique = [...new Set(srcs)];
    const images = [];
    for (const src of unique) {
      if (!isAllowedImageUrl(src)) {
        report.imageErrors.push(`${slug}: bỏ ảnh ngoài ${IMAGE_URL_PREFIX}: ${src.slice(0, 200)}`);
        continue;
      }
      try {
        const file = await saveProductImage(src, slug, images.length + 1);
        if (images.some((i) => i.src.endsWith(`/${file}`))) continue;
        images.push({
          src: `../../assets/products/${file}`,
          alt: images.length === 0 ? name : `${name} - ảnh ${images.length + 1}`,
        });
      } catch (err) {
        report.imageErrors.push(`${slug}: ${src} -> ${err.message}`);
      }
    }
    if (!images.length) {
      report.missingFields.push(`${slug}: KHÔNG CÓ ẢNH -> bỏ sản phẩm`);
      row.note = `${row.note} BỎ: không tải được ảnh`.trim();
      continue;
    }

    const spec = sections.spec ?? specFromName(name) ?? specFromName(oldName);
    const missing = ['ingredients', 'benefits', 'storage'].filter((k) => !sections[k]);
    if (!spec) missing.unshift('spec');
    if (missing.length) report.missingFields.push(`${slug}: thiếu ${missing.join(', ')}`);

    const frontmatter = {
      name,
      subtitle,
      categories: catList,
      images,
      spec,
      ingredients: sections.ingredients,
      benefits: sections.benefits,
      storage: sections.storage,
      seasonal,
      featured: ov.featured === true,
      order,
      related: [],
      oldSlugs: slug !== oldSlug ? [oldSlug] : [],
      seoDescription: '',
      draft: false,
    };
    if (!catList.length) {
      report.missingFields.push(`${slug}: không có danh mục -> bỏ sản phẩm`);
      row.note = `${row.note} BỎ: không có danh mục`.trim();
      continue;
    }
    kept.set(slug, { frontmatter, body });
  }

  // Merged rows: old slug goes into oldSlugs of the kept product.
  for (const row of rows) {
    if (!row.merged_into) continue;
    const target = kept.get(row.merged_into);
    if (!target) throw new Error(`merge target not found: ${row.merged_into}`);
    const oldSlug = row.old_url.replace(`${BASE}/`, '').replace(/\/$/, '');
    target.frontmatter.oldSlugs.push(oldSlug);
    report.duplicates.push(`GỘP ${oldSlug} -> ${row.merged_into} (${row.note})`);
  }
  for (const row of rows) {
    if (!row.merged_into && row.note && !row.note.startsWith('BỎ')) {
      report.duplicates.push(`Ứng viên, chưa gộp: ${row.slug} (${row.note})`);
    }
  }

  for (const [slug, { frontmatter, body }] of kept) {
    await writeFile(path.join(PATHS.products, `${slug}.md`), toMarkdownFile(frontmatter, body));
  }
  await writeFile(PATHS.categories, JSON.stringify(categoriesJson, null, 2) + '\n');
  await writeFile(
    PATHS.csv,
    toCsv(rows, [
      'old_url',
      'old_name',
      'name',
      'slug',
      'categories',
      'seasonal',
      'merged_into',
      'note',
    ]),
  );
  return { total: products.length, kept: kept.size, rows, categories: categoriesJson };
}

async function importPolicies(edits) {
  await emptyDir(PATHS.policies);
  const posts = await fetchJson(
    '/wp-json/wp/v2/posts?per_page=100&_fields=slug,title,modified,link,content',
  );
  for (const p of POLICIES) {
    const post = posts.find((x) => x.slug === p.old);
    if (!post) throw new Error(`policy post not found: ${p.old}`);
    const html = String(post.content?.rendered ?? '');
    recordFiltered(`chính sách ${p.slug}`, html);
    noteSuspicious(`chính sách ${p.slug}`, html);
    const original = htmlToMarkdown(html);
    const changes = edits[p.slug] ?? [];
    const body = applyEdits(original, changes);
    const frontmatter = {
      title: decodeEntities(post.title?.rendered ?? p.slug),
      order: p.order,
      updated: String(post.modified).slice(0, 10),
      sourceUrl: `${BASE}/${p.old}/`,
      changes: changes.map((c) => ({
        type: c.type,
        before: c.before,
        after: c.after,
        reason: c.reason,
      })),
    };
    await writeFile(path.join(PATHS.policies, `${p.slug}.md`), toMarkdownFile(frontmatter, body));
    // Keep the unedited conversion for review/diff.
    await mkdir(path.join(ROOT, '../docs/tmp/import/policies-original'), { recursive: true });
    await writeFile(
      path.join(ROOT, `../docs/tmp/import/policies-original/${p.slug}.md`),
      original + '\n',
    );
    report.policies.push(`${p.slug} <- ${p.old}: ${changes.length} chỗ bỏ/sửa`);
  }
}

async function collectUrls(categories) {
  const urls = new Set([`${BASE}/`]);
  for (const sm of [
    'page-sitemap.xml',
    'post-sitemap.xml',
    'product-sitemap.xml',
    'category-sitemap.xml',
  ]) {
    try {
      const xml = await fetchText(`/${sm}`);
      for (const m of xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
        const u = decodeEntities(m[1]);
        if (u.startsWith(`${BASE}/`) && !/\.(jpe?g|png|webp|gif)$/i.test(u)) urls.add(u);
      }
    } catch (err) {
      report.imageErrors.push(`sitemap ${sm}: ${err.message}`);
    }
  }
  for (const c of categories) urls.add(`${BASE}/${c.slug}/`);
  // Category seen on 18/12/2026 morning (02-ky-thuat.md 8) but removed from bakifood.vn later that day;
  // keep the old URL so it still gets a 301 (to /san-pham/, redirect-overrides.json).
  urls.add(`${BASE}/hat-dinh-duong-tra/`);
  const sorted = [...urls].sort();
  await writeFile(PATHS.urls, sorted.join('\n') + '\n');
  return sorted.length;
}

function renderReport(stats) {
  const sec = (title, items) =>
    `## ${title}\n\n${items.length ? items.map((i) => `- ${i}`).join('\n') : '- (không có)'}\n`;
  return [
    `# Báo cáo import bakifood.vn`,
    ``,
    `Chạy lúc: ${new Date().toISOString()}`,
    ``,
    `- Sản phẩm trên web cũ: ${stats.total}`,
    `- File sản phẩm đã ghi (sau gộp/bỏ): ${stats.kept}`,
    `- URL cũ: ${stats.urlCount}`,
    ``,
    sec('Gộp trùng và ứng viên trùng', report.duplicates),
    sec('Đổi tên (sửa chính tả, tách phụ đề)', report.renamed),
    sec('Slug không hợp lệ', report.slugIssues),
    sec('Trường còn thiếu (T4 điền)', report.missingFields),
    sec('Thẻ / thuộc tính / link đã lọc bỏ', report.filtered),
    sec('Chữ đáng ngờ trong dữ liệu (có thể là chỉ dẫn chèn vào)', report.suspicious),
    sec('Lỗi ảnh / bỏ ảnh', report.imageErrors),
    sec('Chính sách', report.policies),
    sec('Ảnh đã lưu', report.images),
  ].join('\n');
}

async function main() {
  const overrides = JSON.parse(await readFile(PATHS.productOverrides, 'utf8'));
  const edits = JSON.parse(await readFile(PATHS.policyEdits, 'utf8'));
  const stats = await importProducts(overrides);
  await importPolicies(edits);
  stats.urlCount = await collectUrls(stats.categories);
  await mkdir(path.dirname(PATHS.report), { recursive: true });
  await writeFile(PATHS.report, renderReport(stats));
  console.log(
    `Products: ${stats.total} on bakifood.vn -> ${stats.kept} files. Policies: ${POLICIES.length}. URLs: ${stats.urlCount}.`,
  );
  console.log(
    `Suspicious text hits: ${report.suspicious.length}. Image errors: ${report.imageErrors.length}.`,
  );
  console.log(`Report: ${path.relative(process.cwd(), PATHS.report)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
