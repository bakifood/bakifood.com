// CSP rules for built HTML (02-ky-thuat.md 12). Used by scripts/check-dist.mjs and tests.

/** @returns {string[]} problems found in one HTML document */
export function findCspProblems(html) {
  const problems = [];
  // Drop JSON-LD bodies first (their text is data, already escaped by lib/seo.ts).
  const withoutJsonLd = html.replace(
    /<script\b[^>]*\btype\s*=\s*["']?application\/ld\+json["']?[^>]*>[\s\S]*?<\/script\s*>/gi,
    '',
  );
  for (const m of withoutJsonLd.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const attrs = m[1];
    if (!/\bsrc\s*=/i.test(attrs)) problems.push(`inline <script${attrs}>`);
    else if (m[2].trim()) problems.push(`<script src> with inline body`);
  }
  if (/<style\b/i.test(withoutJsonLd)) problems.push('<style> block');
  for (const tag of withoutJsonLd.matchAll(/<[a-zA-Z][\w:-]*(\s[^<>]*?)?\/?>/g)) {
    const attrs = tag[1] ?? '';
    if (/\sstyle\s*=/i.test(attrs)) problems.push(`style= in ${tag[0].slice(0, 80)}`);
    const on = attrs.match(/\son[a-z]+\s*=/i);
    if (on) problems.push(`${on[0].trim()} in ${tag[0].slice(0, 80)}`);
    if (/=\s*["']?\s*javascript:/i.test(attrs))
      problems.push(`javascript: in ${tag[0].slice(0, 80)}`);
  }
  return problems;
}
