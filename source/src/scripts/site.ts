// Site-wide behaviour, ported from docs/mockup/assets/app.js (mockup-only parts removed).
// Rules (04-thiet-ke.md 8): animate transform/opacity only, one rAF loop, passive listeners,
// IntersectionObserver for reveal. Content is fully visible without JS: elements are only
// hidden for reveal once the `js` class is set here.
const doc = document;
const root = doc.documentElement;
const qs = <T extends Element = HTMLElement>(s: string, el: ParentNode = doc) =>
  el.querySelector<T>(s);
const qsa = <T extends Element = HTMLElement>(s: string, el: ParentNode = doc) =>
  Array.from(el.querySelectorAll<T>(s));
const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => mqReduce.matches;

/* ---------- Stagger index (CSSOM, allowed by CSP) ---------- */
qsa('[data-stagger]').forEach((g) =>
  Array.from(g.children).forEach((c, i) =>
    (c as HTMLElement).style.setProperty('--i', String(i % 8)),
  ),
);

/* ---------- Marquee: clone the track for an endless loop ---------- */
qsa('.marquee').forEach((m) => {
  const t = qs('.marquee__track', m);
  if (!t) return;
  const clone = t.cloneNode(true) as HTMLElement;
  clone.setAttribute('aria-hidden', 'true');
  qsa('a,button', clone).forEach((x) => (x.tabIndex = -1));
  m.appendChild(clone);
});

/* ---------- Header: background when scrolled, hide when scrolling down ---------- */
const header = qs('.site-header');
let lastY = 0;
function onHeader(y: number) {
  if (!header) return;
  header.classList.toggle('is-scrolled', y > 24);
  const hide = y > 480 && y > lastY && !doc.body.classList.contains('menu-open');
  header.classList.toggle('is-hidden', hide);
  doc.body.classList.toggle('header-hidden', hide);
  lastY = y;
}

/* ---------- Mobile drawer ---------- */
const drawer = qs('.drawer');
const menuBtn = qs<HTMLButtonElement>('.menu-btn');
function setMenu(open: boolean) {
  if (!drawer) return;
  if (!open && !drawer.classList.contains('is-open')) return;
  drawer.classList.toggle('is-open', open);
  doc.body.classList.toggle('menu-open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
  doc.body.style.overflow = open ? 'hidden' : '';
  if (open)
    setTimeout(
      () => qs<HTMLElement>('.drawer__panel a, .drawer__panel button', drawer)?.focus(),
      50,
    );
  else menuBtn?.focus();
}
menuBtn?.addEventListener('click', () => setMenu(true));
qsa('[data-close-menu]').forEach((b) => b.addEventListener('click', () => setMenu(false)));
doc.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMenu(false);
    closeLightbox();
  }
});

/* ---------- Reveal on scroll ---------- */
let io: IntersectionObserver | null = null;
if ('IntersectionObserver' in window && !reduced()) {
  io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target as HTMLElement;
        el.classList.add('is-in');
        if (el.hasAttribute('data-count')) countUp(el);
        io?.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  root.classList.add('js');
}
qsa('.reveal, .clip-reveal, [data-count]').forEach((el) => {
  if (io) io.observe(el);
  else el.classList.add('is-in');
});

/* ---------- Count up ---------- */
function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  const pre = el.dataset.prefix ?? '';
  if (!Number.isFinite(end)) return;
  if (reduced()) {
    el.textContent = pre + end.toLocaleString('vi-VN');
    return;
  }
  let t0 = 0;
  const step = (t: number) => {
    t0 = t0 || t;
    const k = Math.min(1, (t - t0) / 1400);
    el.textContent = pre + Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('vi-VN');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- Parallax + process line (single rAF loop) ---------- */
const pys = qsa('[data-parallax-y]');
const steps = qs('.steps');
const visible = new Set<Element>();
if ('IntersectionObserver' in window && pys.length) {
  const vio = new IntersectionObserver((es) =>
    es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))),
  );
  pys.forEach((el) => vio.observe(el));
}
let ticking = false;
function frame() {
  ticking = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  onHeader(y);
  if (reduced()) return;
  for (const el of pys) {
    if (!visible.has(el) || !el.parentElement) continue;
    const r = el.parentElement.getBoundingClientRect();
    const k = (r.top + r.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0,${(k * -8).toFixed(2)}%,0)`;
  }
  if (steps) {
    const r2 = steps.getBoundingClientRect();
    const wide = window.innerWidth > 960;
    const p = Math.max(0, Math.min(1, (vh * 0.75 - r2.top) / (r2.height + vh * 0.2)));
    steps.style.setProperty('--progress', p.toFixed(3));
    const items = qsa('.step', steps);
    items.forEach((s, i) =>
      s.classList.toggle('is-on', p >= (wide ? i / items.length : i / (items.length - 0.4))),
    );
  }
}
const onScroll = () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
frame();

/* ---------- Carousel: buttons, mouse drag, progress bar ---------- */
qsa('.carousel').forEach((c) => {
  const t = qs('.carousel__track', c);
  const bar = qs('.carousel__bar i', c);
  if (!t) return;
  const upd = () => {
    const max = t.scrollWidth - t.clientWidth;
    const vis = t.clientWidth / t.scrollWidth;
    if (bar) {
      bar.style.width = `${vis * 100}%`;
      bar.style.transform = `translateX(${max ? (t.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)`;
    }
  };
  t.addEventListener('scroll', upd, { passive: true });
  upd();
  qsa<HTMLButtonElement>('[data-dir]', c).forEach((b) =>
    b.addEventListener('click', () =>
      t.scrollBy({
        left: Number(b.dataset.dir) * t.clientWidth * 0.8,
        behavior: reduced() ? 'auto' : 'smooth',
      }),
    ),
  );
  let down = false;
  let sx = 0;
  let sl = 0;
  let moved = false;
  t.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true;
    moved = false;
    sx = e.clientX;
    sl = t.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 4) {
      moved = true;
      t.classList.add('is-drag');
    }
    t.scrollLeft = sl - dx;
  });
  window.addEventListener('pointerup', () => {
    down = false;
    t.classList.remove('is-drag');
  });
  t.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true,
  );
});

/* ---------- Days until Tết (hidden automatically after Tết) ---------- */
qsa('[data-tet-date]').forEach((box) => {
  const target = new Date(`${box.dataset.tetDate}T00:00:00+07:00`).getTime();
  const days = Math.ceil((target - Date.now()) / 864e5);
  const out = qs('[data-tet-days]', box);
  // After Tết the box stays invisible (keeps its space, no layout shift) until the next build
  // drops it (index.astro renders it only before Tết).
  if (days > 0 && out) {
    out.textContent = String(days);
    box.classList.remove('is-pending');
  }
});

/* ---------- Lightbox ---------- */
const lb = qs('.lightbox');
function openLightbox(src: string, alt: string) {
  if (!lb) return;
  const img = qs<HTMLImageElement>('img', lb);
  if (!img) return;
  img.src = src;
  img.alt = alt;
  lb.classList.add('is-open');
  qs<HTMLButtonElement>('button', lb)?.focus();
}
function closeLightbox() {
  lb?.classList.remove('is-open');
}
lb?.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  if (t === lb || t.closest('button')) closeLightbox();
});
qsa<HTMLAnchorElement>('[data-lightbox]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    openLightbox(a.href, qs<HTMLImageElement>('img', a)?.alt ?? '');
  }),
);

/* ---------- Product gallery: thumbs, hover zoom, dots ---------- */
qsa('.gallery').forEach((g) => {
  const main = qs('.gallery__main', g);
  const track = qs('.gallery__track', g);
  const thumbs = qsa<HTMLButtonElement>('.gallery__thumbs button', g);
  const dots = qsa('.gallery__dots i', g);
  if (!main || !track) return;
  const slides = qsa<HTMLAnchorElement>('a', track);
  const show = (i: number) => {
    slides.forEach((s, n) => (s.hidden = window.innerWidth > 960 && n !== i));
    thumbs.forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
  };
  thumbs.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
  window.addEventListener(
    'resize',
    () =>
      show(
        Math.max(
          0,
          thumbs.findIndex((b) => b.getAttribute('aria-current') === 'true'),
        ),
      ),
    {
      passive: true,
    },
  );
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    main.addEventListener('pointermove', (e) => {
      if (reduced()) return;
      const r = main.getBoundingClientRect();
      main.style.setProperty('--zx', `${((e.clientX - r.left) / r.width) * 100}%`);
      main.style.setProperty('--zy', `${((e.clientY - r.top) / r.height) * 100}%`);
      main.classList.add('is-zoom');
    });
    main.addEventListener('pointerleave', () => main.classList.remove('is-zoom'));
  }
  track.addEventListener(
    'scroll',
    () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      dots.forEach((d, n) => d.classList.toggle('on', n === i));
    },
    { passive: true },
  );
});

/* ---------- Copy link ---------- */
qsa<HTMLButtonElement>('[data-copy-link]').forEach((b) =>
  b.addEventListener('click', async () => {
    const status = qs('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(location.href);
      if (status) status.textContent = 'Đã sao chép';
    } catch {
      if (status) status.textContent = 'Không sao chép được, vui lòng sao chép từ thanh địa chỉ';
    }
  }),
);

/* ---------- Share via the OS share sheet (Zalo, Messenger...), fallback: copy link ---------- */
qsa<HTMLButtonElement>('[data-web-share]').forEach((b) =>
  b.addEventListener('click', async () => {
    const status = qs('[data-copy-status]');
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: location.href });
      } catch {
        // cancelled by the user
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(location.href);
      if (status) status.textContent = 'Đã sao chép link, dán vào Zalo để gửi';
    } catch {
      if (status) status.textContent = 'Không sao chép được, vui lòng sao chép từ thanh địa chỉ';
    }
  }),
);

/* ---------- "Nhận tư vấn" dialog on product pages ---------- */
{
  const dialog = qs<HTMLDialogElement>('[data-consult-dialog]');
  if (dialog) {
    qsa<HTMLButtonElement>('[data-consult-open]').forEach((b) =>
      b.addEventListener('click', () => {
        dialog.showModal();
        dialog.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
      }),
    );
    qs('[data-consult-close]', dialog)?.addEventListener('click', () => dialog.close());
    // Click on the backdrop closes it.
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
}
