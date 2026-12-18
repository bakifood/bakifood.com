// Normalise tel: links at build time ("tel:0777.333.868" -> "tel:0777333868"): dots, spaces,
// dashes and brackets are not valid in tel: URIs on every phone (QA L1).
/** @param {string} href */
export function normalizeTelHref(href) {
  if (!/^tel:/i.test(href)) return href;
  const raw = href.slice(4);
  const plus = raw.trim().startsWith('+') ? '+' : '';
  return `tel:${plus}${raw.replace(/\D/g, '')}`;
}

/** Rehype plugin (no dependency): walk the hast tree and fix <a href="tel:..."> */
export default function rehypeTel() {
  /** @param {any} node */
  const walk = (node) => {
    if (
      node.type === 'element' &&
      node.tagName === 'a' &&
      typeof node.properties?.href === 'string'
    )
      node.properties.href = normalizeTelHref(node.properties.href);
    for (const c of node.children ?? []) walk(c);
  };
  return walk;
}
