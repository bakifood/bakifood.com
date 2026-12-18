// Fails when built HTML would break the CSP (02-ky-thuat.md 12): inline <script> other than
// JSON-LD, <style> blocks, style="" attributes, on*="" event handlers, javascript: URLs.
// Also checks the CMS host output (dist-cms/) and the /admin/ redirect (scripts/lib/check-admin.mjs).
// Usage (from source/, after `astro build`): node scripts/check-dist.mjs [distDir] [cmsDistDir]
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { findCspProblems } from './lib/csp-check.mjs';
import { findAdminProblems } from './lib/check-admin.mjs';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

{
  const dist = path.resolve(process.argv[2] ?? 'dist');
  let files = 0;
  let bad = 0;
  for await (const f of htmlFiles(dist)) {
    files++;
    const problems = findCspProblems(await readFile(f, 'utf8'));
    if (problems.length) {
      bad++;
      console.error(`${path.relative(dist, f)}:\n  ${problems.slice(0, 5).join('\n  ')}`);
    }
  }
  if (!files) {
    console.error(`check-dist: no HTML in ${dist} (run the build first)`);
    process.exit(1);
  }
  if (bad) {
    console.error(`check-dist: ${bad}/${files} file(s) break the CSP rules`);
    process.exit(1);
  }
  console.log(`check-dist: ${files} HTML files OK (no inline script/style, no on*=)`);
  const admin = await findAdminProblems(dist, path.resolve(process.argv[3] ?? 'dist-cms'));
  if (admin.length) {
    console.error(`check-dist: CMS host problems:\n  ${admin.join('\n  ')}`);
    process.exit(1);
  }
  console.log(
    'check-dist: cms host OK (bundle, config, own CSP + HSTS, noindex, no site scripts; /admin/ -> 301)',
  );
}
