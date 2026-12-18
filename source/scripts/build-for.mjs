// Build for a deploy target with PUBLIC_SITE_ENV fixed by the target name, so a deploy can
// never ship a local/unknown build (noindex, robots, fake form success depend on it).
// Usage: node scripts/build-for.mjs staging|production
import { spawnSync } from 'node:child_process';

const target = process.argv[2];
if (target !== 'staging' && target !== 'production') {
  console.error('build-for: target must be "staging" or "production"');
  process.exit(1);
}
const env = { ...process.env, PUBLIC_SITE_ENV: target };
for (const [cmd, args] of [
  ['astro', ['build']],
  ['node', ['scripts/check-dist.mjs']],
]) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', env, shell: process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
