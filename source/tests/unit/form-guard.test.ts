// Review N7: a deploy build with the form on and no Turnstile site key must fail.
import { describe, expect, it } from 'vitest';
import { contactFormBuildError } from '../../scripts/lib/form-guard.mjs';

describe('contactFormBuildError', () => {
  it('fails staging/production builds with the form on and no site key', () => {
    for (const siteEnv of ['production', 'staging']) {
      for (const key of [undefined, '', '  ']) {
        expect(
          contactFormBuildError({ siteEnv, contactFormEnabled: true, turnstileSiteKey: key }),
        ).toMatch(/PUBLIC_TURNSTILE_SITE_KEY/);
      }
    }
  });
  it('passes when the key is set, the form is off, or the build is local', () => {
    expect(
      contactFormBuildError({
        siteEnv: 'production',
        contactFormEnabled: true,
        turnstileSiteKey: '0x4AAAAAAA',
      }),
    ).toBeNull();
    expect(contactFormBuildError({ siteEnv: 'production', contactFormEnabled: false })).toBeNull();
    expect(contactFormBuildError({ siteEnv: '', contactFormEnabled: true })).toBeNull();
  });
});
