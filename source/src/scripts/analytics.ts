// Google Analytics 4 (CEO 19/12/2026). The measurement ID comes from site.json `ga4Id` and reaches
// the page as <html data-ga4="G-...">; no inline script (CSP). Runs only on the production host, so
// local builds and previews do not pollute the numbers.
// Events: page_view (automatic), every [data-track] click (click_zalo, click_call, ...) with its
// data-location, and generate_lead when the contact form is sent (event from form.ts).
type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: Gtag;
  }
}

const id = document.documentElement.dataset.ga4;
const PROD_HOSTS = new Set(['bakifood.com']);

if (id && /^G-[A-Z0-9]+$/.test(id) && PROD_HOSTS.has(location.hostname)) {
  window.dataLayer = window.dataLayer || [];
  // gtag.js needs the real `arguments` object, not an array.
  const gtag: Gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', id);

  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);

  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      gtag('event', el.dataset.track, {
        location: el.dataset.location || 'unknown',
        page_path: location.pathname,
      });
    },
    { capture: true, passive: true },
  );

  window.addEventListener('baki:form-sent', () => {
    gtag('event', 'generate_lead', { page_path: location.pathname });
  });
}

export {};
