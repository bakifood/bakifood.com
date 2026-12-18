// /admin/ in a built dist (02-ky-thuat.md 18.4): CMS present, own CSP + noindex headers, and
// kept out of the sitemap. Returns a list of problems (empty = OK).
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

export async function findAdminProblems(dist) {
  const problems = [];
  const admin = path.join(dist, 'admin');
  for (const f of ['index.html', 'config.yml']) {
    if (!existsSync(path.join(admin, f))) problems.push(`missing admin/${f}`);
  }
  if (existsSync(path.join(admin, 'index.html'))) {
    const html = await readFile(path.join(admin, 'index.html'), 'utf8');
    if (!html.includes('content="noindex, nofollow"'))
      problems.push('admin/index.html: no noindex');
    const entry = html.match(/src="\/admin\/(_app\/[^"]+)"/)?.[1];
    if (!entry || !existsSync(path.join(admin, entry)))
      problems.push('admin/index.html: bundle missing');
  }
  const headers = existsSync(path.join(dist, '_headers'))
    ? await readFile(path.join(dist, '_headers'), 'utf8')
    : '';
  const block = headers.match(/^\/admin\/\*\n((?: {2}.*\n?)*)/m)?.[1] ?? '';
  if (!block.includes('! Content-Security-Policy-Report-Only'))
    problems.push('_headers: /admin/* keeps the public CSP');
  if (!/^ {2}Content-Security-Policy: default-src 'self'/m.test(block))
    problems.push('_headers: /admin/* has no CSP');
  if (!block.includes('X-Robots-Tag: noindex')) problems.push('_headers: /admin/* is not noindex');
  for (const f of await readdir(dist)) {
    if (
      /^sitemap.*\.xml$/.test(f) &&
      (await readFile(path.join(dist, f), 'utf8')).includes('/admin')
    ) {
      problems.push(`${f} lists /admin`);
    }
  }
  return problems;
}
