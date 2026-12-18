// Entry of the self-hosted Sveltia CMS bundle at /admin/ (02-ky-thuat.md 18.1).
// The npm build bundles the locales, fonts and libraries (transliterate for slugs), so the
// admin page loads nothing from a CDN and its CSP can stay 'self' only.
import CMS from '@sveltia/cms';
import { installUploadGuard } from './upload-guard.js';

/** Red notice at the bottom of the screen; click or wait 12 s to close. */
function notify(message) {
  document.querySelector('[data-baki-upload-error]')?.remove();
  const box = document.createElement('div');
  box.setAttribute('role', 'alert');
  box.setAttribute('data-baki-upload-error', '');
  box.textContent = message;
  Object.assign(box.style, {
    position: 'fixed',
    left: '50%',
    bottom: '24px',
    transform: 'translateX(-50%)',
    maxWidth: '640px',
    padding: '14px 18px',
    background: '#b3261e',
    color: '#fff',
    font: '15px/1.5 system-ui, sans-serif',
    borderRadius: '8px',
    boxShadow: '0 4px 16px rgba(0,0,0,.3)',
    zIndex: '2147483647',
    cursor: 'pointer',
  });
  box.addEventListener('click', () => box.remove());
  document.body.append(box);
  setTimeout(() => box.remove(), 12000);
}

installUploadGuard(window, notify);
CMS.init();
