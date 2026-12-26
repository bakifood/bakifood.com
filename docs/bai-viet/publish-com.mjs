// Copy a week's bakifood.com posts into the Astro content folder (src/content/posts) + cover images.
// Posts with a future date stay hidden until a build runs on/after that date (src/lib/posts.ts).
// Usage: node publish-com.mjs <weekDir>
import { readFileSync, readdirSync, writeFileSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, '../../source/src');
const dir = path.join(path.resolve(HERE, process.argv[2]), 'com');
const q = (s) => JSON.stringify(s);
for (const f of readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const m = readFileSync(path.join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = {};
  for (const line of m[1].split('\n')) { const i = line.indexOf(':'); fm[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, ''); }
  copyFileSync(path.join(SRC, 'assets/products', `${fm.cover}-1.jpg`), path.join(SRC, 'assets/posts', `${fm.slug}.jpg`));
  const out = `---\ntitle: ${q(fm.title)}\ndate: ${fm.date.replace(' ', 'T')}:00+07:00\ncover: ../../assets/posts/${fm.slug}.jpg\ncoverAlt: ${q(fm.title)}\ndescription: ${q(fm.metaDescription)}\ndraft: false\n---\n${m[2]}`;
  writeFileSync(path.join(SRC, 'content/posts', `${fm.slug}.md`), out);
  console.log('wrote', fm.slug, fm.date);
}
