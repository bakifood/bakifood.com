// Product search on /san-pham/ and /danh-muc/<slug>/ (F2): filters the cards that are
// already rendered in HTML. Uses textContent / input.value only (no innerHTML).
import { normalizeVi } from '../lib/text';

const box = document.querySelector<HTMLElement>('[data-search-box]');
const input = box?.querySelector<HTMLInputElement>('input');
const clear = box?.querySelector<HTMLButtonElement>('.clear');
const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-search]'));
const empty = document.querySelector<HTMLElement>('[data-empty]');
const countLabel = document.querySelector<HTMLElement>('[data-count-label]');
const queryLabel = document.querySelector<HTMLElement>('[data-query-label]');
const grid = document.querySelector<HTMLElement>('[data-grid]');

function apply(q: string) {
  const needle = normalizeVi(q);
  let shown = 0;
  cards.forEach((c) => {
    const hit = !needle || (c.dataset.search ?? '').includes(needle);
    c.classList.toggle('hidden-by-search', !hit);
    if (hit) {
      c.classList.add('is-in');
      if (needle && shown < 8) {
        c.classList.remove('is-entering');
        void c.offsetWidth;
        c.classList.add('is-entering');
      }
      shown++;
    }
  });
  if (countLabel) countLabel.textContent = String(shown);
  if (queryLabel) queryLabel.textContent = q.trim();
  if (empty) empty.hidden = shown > 0;
  if (grid) grid.hidden = shown === 0;
  box?.classList.toggle('has-value', q.length > 0);
}

if (input) {
  const initial = new URLSearchParams(location.search).get('q') ?? '';
  if (initial) input.value = initial.slice(0, 100);
  apply(input.value);
  input.addEventListener('input', () => {
    apply(input.value);
    const url = new URL(location.href);
    if (input.value.trim()) url.searchParams.set('q', input.value.trim().slice(0, 100));
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  });
  clear?.addEventListener('click', () => {
    input.value = '';
    input.dispatchEvent(new Event('input'));
    input.focus();
  });
  if (location.hash === '#tim') input.focus();
}
