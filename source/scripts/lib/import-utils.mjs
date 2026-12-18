// Pure helpers for scripts/import-bakifood-vn.mjs.
// Everything coming from bakifood.vn is UNTRUSTED data (02-ky-thuat.md, 8.1).
import sanitizeHtml from 'sanitize-html';
import TurndownService from 'turndown';
import YAML from 'yaml';

export const IMAGE_URL_PREFIX = 'https://bakifood.vn/wp-content/uploads/';
export const SLUG_RE = /^[a-z0-9-]{1,120}$/;

export const ALLOWED_TAGS = [
  'p',
  'h2',
  'h3',
  'h4',
  'ul',
  'ol',
  'li',
  'strong',
  'em',
  'a',
  'img',
  'br',
];
export const ALLOWED_SCHEMES = ['http', 'https', 'tel', 'mailto'];

// Tags whose content is dropped entirely (not just the tag).
const DROP_WITH_CONTENT = [
  'script',
  'style',
  'iframe',
  'frame',
  'frameset',
  'form',
  'textarea',
  'select',
  'option',
  'button',
  'noscript',
  'object',
  'embed',
  'svg',
  'math',
  'template',
  'video',
  'audio',
];

/** Decode the HTML entities WordPress puts in titles/names (&#8211;, &amp;, ...). Returns plain text. */
export function decodeEntities(text) {
  return sanitizeHtml(String(text), { allowedTags: [], allowedAttributes: {} })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Report what the allowlist filter will drop: tag names, on* attributes and
 * links with a non-allowed scheme. Used for the import report only; the actual
 * filtering is done by sanitizeUntrustedHtml().
 */
export function auditHtml(html) {
  const droppedTags = new Map();
  const eventAttrs = new Map();
  const badLinks = [];
  for (const m of String(html).matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    const normalized = tag === 'b' ? 'strong' : tag === 'i' ? 'em' : tag;
    if (!ALLOWED_TAGS.includes(normalized)) droppedTags.set(tag, (droppedTags.get(tag) ?? 0) + 1);
    for (const a of m[2].matchAll(/\s(on[a-z]+)\s*=/gi)) {
      const name = a[1].toLowerCase();
      eventAttrs.set(name, (eventAttrs.get(name) ?? 0) + 1);
    }
    if (tag === 'a') {
      const href = /\shref\s*=\s*["']?([^"'\s>]*)/i.exec(m[2])?.[1];
      if (href && !isAllowedLink(href)) badLinks.push(href.slice(0, 200));
    }
  }
  return {
    droppedTags: Object.fromEntries(droppedTags),
    eventAttrs: Object.fromEntries(eventAttrs),
    badLinks,
  };
}

export function isAllowedLink(href) {
  try {
    const url = new URL(href, 'https://bakifood.vn/');
    return ALLOWED_SCHEMES.includes(url.protocol.replace(/:$/, ''));
  } catch {
    return false;
  }
}

/** Allowlist filter (02-ky-thuat.md, 8.1). Must run BEFORE turndown. */
export function sanitizeUntrustedHtml(html) {
  return sanitizeHtml(String(html), {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { a: ['href'], img: ['src', 'alt'] },
    allowedSchemes: ALLOWED_SCHEMES,
    allowedSchemesByTag: { img: ['https'] },
    allowedSchemesAppliedToAttributes: ['href', 'src'],
    allowProtocolRelative: false,
    nonTextTags: DROP_WITH_CONTENT,
    transformTags: { b: 'strong', i: 'em', h1: 'h2', h5: 'h4', h6: 'h4' },
  });
}

/** Collect <img src> from (already sanitized) HTML. */
export function extractImageSrcs(html) {
  const out = [];
  for (const m of String(html).matchAll(/<img\b[^>]*\bsrc\s*=\s*"([^"]+)"/gi)) {
    out.push(m[1].replace(/&amp;/g, '&'));
  }
  return out;
}

/**
 * WordPress thumbnail URL -> original upload URL:
 * ".../4-300x300.jpg" -> ".../4.jpg". "-scaled" is kept (that is the full-size file WP serves).
 */
export function toOriginalImageUrl(src) {
  return src.replace(/-\d{2,5}x\d{2,5}(\.[a-z0-9]+)$/i, '$1');
}

/** Only https://bakifood.vn/wp-content/uploads/ is accepted, no SVG, no tricks in the path. */
export function isAllowedImageUrl(src) {
  let url;
  try {
    url = new URL(src);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:' || url.hostname !== 'bakifood.vn' || url.port !== '') return false;
  if (url.username || url.password) return false;
  if (!url.href.startsWith(IMAGE_URL_PREFIX)) return false;
  if (url.pathname.includes('..') || url.pathname.includes('%2e') || url.pathname.includes('%2E')) {
    return false;
  }
  if (/\.svgz?$/i.test(url.pathname)) return false;
  return /\.(jpe?g|png|webp|gif|avif)$/i.test(url.pathname);
}

let turndown;
function getTurndown() {
  if (turndown) return turndown;
  turndown = new TurndownService({
    headingStyle: 'atx',
    bulletListMarker: '-',
    emDelimiter: '*',
    strongDelimiter: '**',
  });
  // Images are collected separately into frontmatter `images`; never in the body.
  turndown.addRule('dropImages', { filter: 'img', replacement: () => '' });
  return turndown;
}

/** Untrusted HTML -> safe Markdown: allowlist filter first, then turndown. */
export function htmlToMarkdown(html) {
  const clean = sanitizeUntrustedHtml(html);
  let md = getTurndown().turndown(clean);
  // Text such as "&lt;script&gt;" decodes to "<script>"; turndown does not escape
  // angle brackets, so write them as entities (rendered as plain text, never as HTML).
  md = md
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+$/gm, (m) => (m.length >= 2 ? '  ' : ''))
    .replace(/^\*\*\s*\*\*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return md;
}

const SECTION_LABELS = {
  ingredients: /^(thành phần|nguyên liệu)/i,
  spec: /^(quy cách|khối lượng|trọng lượng|đóng gói|khối lượng tịnh|định lượng)/i,
  benefits: /^(công dụng|lợi ích)/i,
  storage: /^(bảo quản|hướng dẫn bảo quản|cách bảo quản)/i,
};

/**
 * Try to pull "Thành phần", "Quy cách", "Công dụng", "Bảo quản" out of the Markdown.
 * Looks for paragraphs that start with a bold label, e.g. "**Thành phần:**  \nNhân sen ...".
 */
export function extractSections(markdown) {
  /** @type {Record<string, string>} */
  const result = {};
  const blocks = markdown.split(/\n{2,}/);
  for (const block of blocks) {
    const m = /^\*\*([^*\n]{2,60}?)\s*:?\s*\*\*\s*:?\s*([\s\S]*)$/.exec(block.trim());
    if (!m) continue;
    const label = m[1].replace(/:$/, '').trim();
    for (const [key, re] of Object.entries(SECTION_LABELS)) {
      if (result[key] || !re.test(label)) continue;
      const value = m[2]
        .replace(/\s{2,}\n/g, '\n')
        .replace(/\\([\\`*_{}[\]()#+\-.!>])/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
      if (value) result[key] = value.slice(0, 1000);
    }
  }
  return result;
}

/** Product name cleanup: entities, trailing junk, typos seen on the old site, ALL CAPS. */
export function cleanProductName(rawName) {
  let name = decodeEntities(rawName);
  let subtitle;
  // "Name – Marketing tagline" -> name + subtitle
  const dash = name.split(/\s+[–—-]\s+/);
  if (dash.length > 1) {
    name = dash[0].trim();
    subtitle = dash.slice(1).join(' - ').trim();
  }
  name = name.replace(/\bBaki Fô\s*$/u, 'Baki Foods').trim();
  if (name === name.toUpperCase() && /[A-ZÀ-Ỹ]/u.test(name)) {
    name = toTitleCaseVi(name);
  }
  return { name, subtitle };
}

function toTitleCaseVi(text) {
  return text
    .toLocaleLowerCase('vi')
    .split(' ')
    .map((w) => (w ? w[0].toLocaleUpperCase('vi') + w.slice(1) : w))
    .join(' ');
}

/** Spec guessed from the product name, e.g. "(Hộp 240g)" or "320g". */
export function specFromName(name) {
  const m = /\b(\d{2,4})\s?g\b/i.exec(name);
  return m ? `${m[1]}g` : undefined;
}

/** Remove undefined/empty values so yaml output stays clean. */
function compact(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined) continue;
    if (typeof v === 'string' && v === '' && k !== 'seoDescription') continue;
    out[k] = v;
  }
  return out;
}

/** Markdown file with YAML frontmatter, written via yaml.stringify (never string concatenation). */
export function toMarkdownFile(frontmatter, body) {
  const yaml = YAML.stringify(compact(frontmatter), { lineWidth: 0 });
  return `---\n${yaml}---\n\n${body.trim()}\n`;
}

/** CSV cell per RFC 4180; also neutralises spreadsheet formulas (=, +, -, @). */
export function csvCell(value) {
  let s = value == null ? '' : String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  if (/[",\r\n]/.test(s)) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function toCsv(rows, columns) {
  const lines = [columns.join(',')];
  for (const row of rows) lines.push(columns.map((c) => csvCell(row[c])).join(','));
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}

/** Words that would indicate instructions hidden in data (prompt injection). Report only. */
export const SUSPICIOUS_TEXT =
  /(ignore (all|previous)|bỏ qua (mọi|các)? ?(hướng dẫn|chỉ dẫn)|system prompt|you are (an?|the) (ai|assistant)|run (this|the following) command|chạy lệnh)/i;

/** Apply exact-text edits to a policy. Throws if an edit does not match (so edits never silently fail). */
export function applyEdits(markdown, edits) {
  let out = markdown;
  for (const e of edits) {
    if (!out.includes(e.before)) {
      throw new Error(`Policy edit not found: ${JSON.stringify(e.before.slice(0, 80))}`);
    }
    out = out.split(e.before).join(e.after);
  }
  return out.replace(/\n{3,}/g, '\n\n').trim();
}
