/**
 * Serialize data for <script type="application/ld+json">.
 * Escapes <, > and & so untrusted strings (e.g. a product name containing
 * "</script>") cannot break out of the script element (02-ky-thuat.md, 8.1).
 * U+2028/U+2029 are escaped too for older JS parsers.
 */
export function jsonLd(data: unknown): string {
  const json = JSON.stringify(data);
  if (json === undefined) throw new TypeError('jsonLd: value is not serializable');
  return json
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
