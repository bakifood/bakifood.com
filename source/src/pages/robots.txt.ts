import type { APIRoute } from 'astro';

// Staging: block everything. Production: allow all + sitemap (02-ky-thuat.md 12).
export const GET: APIRoute = () => {
  const staging = import.meta.env.PUBLIC_SITE_ENV !== 'production';
  const body = staging
    ? 'User-agent: *\nDisallow: /\n'
    : 'User-agent: *\nAllow: /\n\nSitemap: https://bakifood.com/sitemap-index.xml\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
