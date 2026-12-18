// The CMS host (dist-cms/, served at https://cms.bakifood.com, 02-ky-thuat.md 18, review N2/N4)
// and what is left of /admin/ on the public site. Returns a list of problems (empty = OK).
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

/** Hosts of scripts the public site uses; none may appear on the CMS host. */
const SITE_THIRD_PARTY = /googletagmanager|google-analytics|challenges\.cloudflare\.com|gtag\(/i;

export async function findAdminProblems(dist, cmsDist) {
  const problems = [];
  const read = async (p) => (existsSync(p) ? readFile(p, 'utf8') : '');

  // Public site: no CMS files, /admin/ redirected to the CMS host, not in the sitemap.
  if (existsSync(path.join(dist, 'admin')))
    problems.push('dist/admin/ exists (CMS must be on its own host)');
  const redirects = await read(path.join(dist, '_redirects'));
  for (const from of ['/admin', '/admin/*']) {
    const re = new RegExp(`^${from.replace('*', '\\*')} https://cms\\.bakifood\\.com/ 301$`, 'm');
    if (!re.test(redirects)) problems.push(`dist/_redirects: no 301 for ${from}`);
  }
  for (const f of await readdir(dist)) {
    if (/^sitemap.*\.xml$/.test(f) && (await read(path.join(dist, f))).includes('/admin')) {
      problems.push(`${f} lists /admin`);
    }
  }

  // CMS host.
  for (const f of ['index.html', 'config.yml', 'favicon.svg', '_headers']) {
    if (!existsSync(path.join(cmsDist, f))) problems.push(`missing dist-cms/${f}`);
  }
  const html = await read(path.join(cmsDist, 'index.html'));
  if (html) {
    if (!html.includes('content="noindex, nofollow"'))
      problems.push('dist-cms/index.html: no noindex');
    const entry = html.match(/src="\/(_app\/[^"]+)"/)?.[1];
    if (!entry || !existsSync(path.join(cmsDist, entry)))
      problems.push('dist-cms/index.html: bundle missing');
    if ((html.match(/<script\b/g) ?? []).length !== 1)
      problems.push('dist-cms/index.html: only the CMS bundle may be a script');
  }
  for (const f of await readdir(cmsDist).catch(() => [])) {
    if (f.endsWith('.html') && SITE_THIRD_PARTY.test(await read(path.join(cmsDist, f))))
      problems.push(`dist-cms/${f}: site script (GA4/Turnstile) on the CMS host`);
  }
  const headers = await read(path.join(cmsDist, '_headers'));
  const block = headers.match(/^\/\*\n((?: {2}.*\n?)*)/m)?.[1] ?? '';
  if (!/^ {2}Content-Security-Policy: default-src 'self'/m.test(block))
    problems.push('dist-cms/_headers: /* has no enforcing CSP');
  if (/Content-Security-Policy-Report-Only/.test(headers))
    problems.push('dist-cms/_headers: Report-Only CSP present');
  if (/^ {2}!/m.test(headers)) problems.push('dist-cms/_headers: detach rules are not needed here');
  if (SITE_THIRD_PARTY.test(headers)) problems.push('dist-cms/_headers: CSP allows site scripts');
  if (!block.includes('X-Robots-Tag: noindex')) problems.push('dist-cms/_headers: not noindex');
  if (!block.includes('Strict-Transport-Security: max-age='))
    problems.push('dist-cms/_headers: no HSTS');
  return problems;
}
