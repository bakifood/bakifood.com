// Deploy builds must not ship a contact form that can never pass the Worker's Turnstile check
// (review N7): contactFormEnabled=true needs PUBLIC_TURNSTILE_SITE_KEY. Local builds are free.

/**
 * @param {{ siteEnv: string, contactFormEnabled: boolean, turnstileSiteKey?: string }} opts
 * @returns {string | null} Error message, or null when the build may go on.
 */
export function contactFormBuildError({ siteEnv, contactFormEnabled, turnstileSiteKey }) {
  if (!contactFormEnabled || !['staging', 'production'].includes(siteEnv)) return null;
  if ((turnstileSiteKey ?? '').trim()) return null;
  return (
    `contactFormEnabled is true but PUBLIC_TURNSTILE_SITE_KEY is empty (${siteEnv} build). ` +
    'Set the Turnstile site key or keep the form off (src/data/site.json).'
  );
}
