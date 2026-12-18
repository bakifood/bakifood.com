// Safety check for SVG files used on the site (02-ky-thuat.md, section 7 and 8.1).
// Returns a list of problems; empty list = safe.
export function findUnsafeSvg(svg) {
  const problems = [];
  const text = String(svg);
  if (/<script\b/i.test(text)) problems.push('<script');
  if (/<foreignObject\b/i.test(text)) problems.push('<foreignObject');
  if (/<image\b/i.test(text)) problems.push('<image');
  if (/\son[a-z]+\s*=/i.test(text)) problems.push('on*= attribute');
  if (/javascript:/i.test(text)) problems.push('javascript:');
  // Any href / xlink:href must be a same-document reference (#id).
  for (const m of text.matchAll(/\s(?:xlink:)?href\s*=\s*["']([^"']*)["']/gi)) {
    if (!m[1].startsWith('#')) problems.push(`external href: ${m[1].slice(0, 80)}`);
  }
  // url(...) in styles/attributes must also be local.
  for (const m of text.matchAll(/url\(\s*["']?([^"')]*)/gi)) {
    if (!m[1].startsWith('#')) problems.push(`external url(): ${m[1].slice(0, 80)}`);
  }
  if (/<!ENTITY/i.test(text)) problems.push('<!ENTITY');
  return problems;
}
