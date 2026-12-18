// Contact form behaviour (F5, 02-ky-thuat.md 10). Uses the same rules as the Worker.
import {
  MESSAGES,
  validateContact,
  type ContactErrors,
  type FieldError,
} from '../lib/contact-form';

const TIMEOUT_MS = 15_000;
// Only a local build (no PUBLIC_SITE_ENV) opened on localhost; never staging/production.
const LOCAL_PREVIEW =
  !import.meta.env.PUBLIC_SITE_ENV && ['localhost', '127.0.0.1'].includes(location.hostname);

function setErr(form: HTMLFormElement, name: string, code: FieldError | undefined) {
  const input = form.elements.namedItem(name);
  if (!(input instanceof HTMLElement)) return;
  const field = input.closest('.field');
  const msg = code ? (MESSAGES[name]?.[code] ?? 'Giá trị không hợp lệ') : '';
  field?.classList.toggle('has-error', !!msg);
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  const span = field?.querySelector('.err span');
  if (span) span.textContent = msg;
}

function readForm(form: HTMLFormElement): Record<string, unknown> {
  const fd = new FormData(form);
  return {
    name: fd.get('name') ?? '',
    phone: fd.get('phone') ?? '',
    email: fd.get('email') ?? '',
    company: fd.get('company') ?? '',
    need: fd.get('need') ?? '',
    message: fd.get('message') ?? '',
    website: fd.get('website') ?? '',
    consent: fd.get('consent') === 'on',
    page: location.pathname,
  };
}

const ORDER = ['name', 'phone', 'email', 'company', 'message', 'consent'] as const;

function showErrors(form: HTMLFormElement, errors: ContactErrors): boolean {
  let first: HTMLElement | null = null;
  for (const name of ORDER) {
    setErr(form, name, errors[name]);
    if (errors[name] && !first) {
      const el = form.elements.namedItem(name);
      if (el instanceof HTMLElement) first = el;
    }
  }
  first?.focus();
  return !first;
}

document.querySelectorAll<HTMLFormElement>('form[data-contact-form]').forEach((form) => {
  const card = form.closest<HTMLElement>('[data-form-card]');
  const alertText = card?.querySelector('[data-alert-text]');
  const defaultAlert = alertText?.textContent ?? '';
  const btn = form.querySelector<HTMLButtonElement>('[type=submit]');
  card?.classList.add('is-ready'); // S8: show the form only when this script runs

  form
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]')
    .forEach((inp) => {
      const name = inp.name as (typeof ORDER)[number];
      if (!ORDER.includes(name)) return;
      const check = () => setErr(form, name, validateContact(readForm(form)).errors[name]);
      inp.addEventListener('blur', () => {
        if (inp.value) check();
      });
      inp.addEventListener('input', () => {
        if (inp.closest('.field')?.classList.contains('has-error')) check();
      });
      inp.addEventListener('change', () => {
        if (inp.type === 'checkbox') check();
      });
    });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (btn?.disabled) return;
    const raw = readForm(form);
    const result = validateContact(raw);
    if (!showErrors(form, result.errors)) return;

    card?.classList.remove('is-error');
    if (btn) {
      btn.disabled = true;
      btn.classList.add('is-loading');
      btn.setAttribute('aria-busy', 'true');
    }
    const fail = (text = defaultAlert) => {
      if (alertText) alertText.textContent = text;
      card?.classList.add('is-error');
      card?.querySelector<HTMLElement>('[data-form-alert]')?.focus();
    };
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(raw),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok || (LOCAL_PREVIEW && res.status === 404)) {
        // `astro dev` / `astro preview` have no Worker: pretend success so the UI can be reviewed.
        card?.classList.add('is-sent');
        card?.querySelector<HTMLElement>('.form-success')?.focus();
        window.dispatchEvent(new CustomEvent('baki:form-sent'));
      } else if (res.status === 429) {
        const hotline = defaultAlert.match(/\d{4}\.\d{3}\.\d{3}/)?.[0] ?? '';
        fail(`Bạn đã gửi quá nhiều lần. Vui lòng thử lại sau hoặc gọi ${hotline} / nhắn Zalo.`);
      } else if (res.status === 400) {
        const body = (await res.json().catch(() => ({}))) as { errors?: ContactErrors };
        if (body.errors && !showErrors(form, body.errors)) return;
        fail();
      } else fail();
    } catch {
      fail();
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('is-loading');
        btn.removeAttribute('aria-busy');
      }
    }
  });

  card?.querySelector('[data-again]')?.addEventListener('click', () => {
    card.classList.remove('is-sent');
    form.reset();
  });
});
