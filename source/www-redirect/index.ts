// Worker "bakifood-www": www.bakifood.com/* -> 301 https://bakifood.com/* (path + query kept),
// in one step for both http and https (F14, 02-ky-thuat.md 12). A separate Worker bound only to
// the www host, so the apex keeps serving static assets without running any Worker code.

export const CANONICAL_ORIGIN = 'https://bakifood.com';

export function redirectToApex(request: Request): Response {
  const url = new URL(request.url);
  return new Response(null, {
    status: 301,
    headers: {
      Location: CANONICAL_ORIGIN + url.pathname + url.search,
      'Cache-Control': 'public, max-age=86400',
      // Review N3. TODO(2 weeks after launch): max-age=31536000, same as public/_headers.
      'Strict-Transport-Security': 'max-age=86400',
    },
  });
}

export default {
  fetch: (request: Request): Response => redirectToApex(request),
};
