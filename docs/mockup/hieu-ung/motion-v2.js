/* Baki Food — Hiệu ứng chuyển động v2 (BẢN DEMO).
   JS thuần, không thư viện. Site thật: chuyển thành source/src/scripts/motion.ts (module,
   không inline → hợp CSP). Các phần đánh dấu [DEMO] không đưa lên site thật.
   Nguyên tắc: 1 vòng requestAnimationFrame, listener passive, IntersectionObserver,
   chỉ ghi transform/opacity (và biến CSS dùng trong transform). */
(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var qs = function (s, el) { return (el || doc).querySelector(s); };
  var qsa = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  /* [DEMO] nút "Giảm chuyển động" lưu ở localStorage để CEO xem bản tĩnh */
  var demoRM = false;
  try { demoRM = localStorage.getItem('bakiRM') === '1'; } catch (e) {}
  var reduced = mq.matches || demoRM;
  if (reduced) root.classList.add('rm');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var conn = navigator.connection || {};
  var weak = !!conn.saveData ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory && navigator.deviceMemory <= 2);
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ---------- Giữ nguyên từ site.ts: stagger, marquee, header, menu, carousel, đếm ngày Tết ---------- */
  qsa('[data-stagger]').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', String(i % 8)); });
  });
  qsa('.marquee').forEach(function (m) {
    var t = qs('.marquee__track', m);
    if (!t) return;
    var clone = t.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    qsa('a,button', clone).forEach(function (x) { x.tabIndex = -1; });
    m.appendChild(clone);
  });
  var header = qs('.site-header');
  var lastY = 0;
  function onHeader(y) {
    if (!header) return;
    header.classList.toggle('is-scrolled', y > 24);
    var hide = y > 480 && y > lastY && !doc.body.classList.contains('menu-open');
    header.classList.toggle('is-hidden', hide);
    doc.body.classList.toggle('header-hidden', hide);
    lastY = y;
  }
  var drawer = qs('.drawer');
  var menuBtn = qs('.menu-btn');
  function setMenu(open) {
    if (!drawer) return;
    if (!open && !drawer.classList.contains('is-open')) return;
    drawer.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(function () { var f = qs('.drawer__panel a, .drawer__panel button', drawer); if (f) f.focus(); }, 50);
    else if (menuBtn) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(true); });
  qsa('[data-close-menu]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  qsa('[data-tet-date]').forEach(function (box) {
    var days = Math.ceil((new Date(box.dataset.tetDate + 'T00:00:00+07:00').getTime() - Date.now()) / 864e5);
    var out = qs('[data-tet-days]', box);
    if (days > 0 && out) { out.textContent = String(days); box.classList.remove('is-pending'); }
  });
  /* [DEMO] form: hiện form, không gửi thật */
  qsa('[data-form-card]').forEach(function (c) { c.classList.add('is-ready'); });
  qsa('form').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); alert('Bản demo hiệu ứng: form không gửi đi.'); });
  });

  /* ---------- MỚI: tách chữ tiêu đề H2 để trồi lên từng chữ ---------- */
  // Site thật: thêm data-split vào các <h2> trong index.astro thay cho class "reveal".
  function splitWords(el) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parts = c.textContent.split(/(\s+)/);
          var frag = doc.createDocumentFragment();
          parts.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(doc.createTextNode(' ')); return; }
            var w = doc.createElement('span');
            w.className = 'w';
            var inner = doc.createElement('span');
            inner.textContent = p;
            inner.style.setProperty('--wi', String(n++));
            w.appendChild(inner);
            frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1) {
          walk(c);
        }
      });
    })(el);
    el.classList.add('split');
  }
  if (!reduced) {
    qsa('main h2.reveal').forEach(function (h) {
      if (h.closest('.form-card')) return;
      if (!h.hasAttribute('aria-label')) h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
      splitWords(h);
    });
  }

  /* ---------- MỚI: thứ tự trượt vào của thẻ trong carousel (chỉ 6 thẻ đầu, phần còn lại hiện sẵn) ---------- */
  qsa('.carousel').forEach(function (c) {
    qsa('.p-card', c).forEach(function (p, i) { p.style.setProperty('--ci', String(Math.min(i, 6))); });
  });

  /* ---------- Hiện dần khi cuộn ---------- */
  // Quy tắc chống "khung trống": phần tử được theo dõi KHÔNG BAO GIỜ tự mang clip-path
  // (clip-path chỉ đặt ở con bên trong: .pic, picture). threshold 0 → phần tử cao hơn
  // màn hình vẫn bắt được. Có thêm lưới an toàn sweep() bên dưới.
  var revealSel = '.reveal, .clip-reveal, [data-count], .footer-word';
  var targets = qsa(revealSel).filter(function (el) { return !el.closest('.carousel .carousel__track'); });
  function show(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    if (el.hasAttribute('data-count')) countUp(el);
  }
  var io = null;
  if ('IntersectionObserver' in window && !reduced) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        show(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(show);
  }
  // Lưới an toàn: phần tử nào đang nằm trong màn hình (kể cả đã bị cuộn vượt qua phía trên)
  // mà chưa hiện thì hiện ngay. Chạy sau 3 giây kể từ khi tải, khi ngừng cuộn 250ms,
  // khi quay lại trang (bfcache) và khi đổi cỡ cửa sổ.
  function sweep() {
    var vh = window.innerHeight;
    targets.forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh) { show(el); if (io) io.unobserve(el); } // trong màn hình hoặc đã cuộn qua
    });
  }
  var idle = 0;
  var onIdle = function () { clearTimeout(idle); idle = setTimeout(sweep, 250); };
  setTimeout(sweep, 3000);
  window.addEventListener('scroll', onIdle, { passive: true });
  window.addEventListener('resize', onIdle, { passive: true });
  window.addEventListener('pageshow', sweep);
  root.classList.add('motion-ready'); // tắt lưới an toàn bằng CSS (xem motion-v2.css mục 3)

  /* ---------- Đếm số: expo-out 1,8 giây, số dạng 1.234 ---------- */
  function countUp(el) {
    var end = Number(el.dataset.count);
    var pre = el.dataset.prefix || '';
    if (!isFinite(end)) return;
    if (reduced) { el.textContent = pre + end.toLocaleString('vi-VN'); return; }
    var t0 = 0;
    function step(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / 1800);
      var e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
      el.textContent = pre + Math.round(end * e).toLocaleString('vi-VN');
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Vòng rAF duy nhất: header, hero, parallax ảnh, đường quy trình ---------- */
  var hero = qs('.hero-b');
  var heroText = qs('.hero-b .container');
  var pys = qsa('[data-parallax-y]');
  var steps = qs('.steps');
  var stepItems = steps ? qsa('.step', steps) : [];
  var visible = new Set();
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target); });
    });
    pys.forEach(function (el) { vio.observe(el); });
    if (steps) vio.observe(steps);
  }
  var stepCur = 0;
  var stepTarget = 0;
  var running = false;
  function frame() {
    running = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    onHeader(y);
    if (reduced) return;
    // Hero: CHỈ khối chữ trôi chậm + mờ dần khi cuộn qua. Ảnh bìa giữ nguyên như site hiện tại
    // (không parallax, không phóng thêm) theo góp ý CEO 18/12/2026.
    if (hero && y < hero.offsetHeight) {
      if (heroText) {
        heroText.style.transform = 'translate3d(0,' + (y * 0.12).toFixed(1) + 'px,0)';
        heroText.style.opacity = String(clamp(1 - y / (hero.offsetHeight * 0.75), 0, 1).toFixed(3));
      }
    }
    pys.forEach(function (el) {
      if (!visible.has(el) || !el.parentElement) return;
      var r = el.parentElement.getBoundingClientRect();
      var k = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = 'translate3d(0,' + (k * -8).toFixed(2) + '%,0)';
    });
    var again = false;
    if (steps && visible.has(steps)) {
      var r2 = steps.getBoundingClientRect();
      stepTarget = clamp((vh * 0.75 - r2.top) / (r2.height + vh * 0.2), 0, 1);
    }
    if (steps && Math.abs(stepTarget - stepCur) > 0.001) {
      stepCur = lerp(stepCur, stepTarget, 0.12); // làm mượt, đường kẻ "đuổi" theo cuộn
      steps.style.setProperty('--progress', stepCur.toFixed(4));
      var wide = window.innerWidth > 960;
      stepItems.forEach(function (s, i) {
        s.classList.toggle('is-on', stepCur >= (wide ? i / stepItems.length : i / (stepItems.length - 0.4)));
      });
      again = true;
    }
    if (again) schedule();
  }
  function schedule() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  schedule();

  /* ---------- Carousel: nút, kéo chuột, thanh tiến trình (chỉ transform) ---------- */
  qsa('.carousel').forEach(function (c) {
    var t = qs('.carousel__track', c);
    var bar = qs('.carousel__bar i', c);
    if (!t) return;
    var vis = 1;
    var sizeBar = function () {
      vis = t.clientWidth / t.scrollWidth;
      if (bar) bar.style.width = (vis * 100) + '%';
      upd();
    };
    var pending = false;
    var upd = function () {
      pending = false;
      var max = t.scrollWidth - t.clientWidth;
      if (bar) bar.style.transform = 'translate3d(' + (max ? (t.scrollLeft / max) * (1 / vis - 1) * 100 : 0) + '%,0,0)';
    };
    t.addEventListener('scroll', function () { if (!pending) { pending = true; requestAnimationFrame(upd); } }, { passive: true });
    window.addEventListener('resize', sizeBar, { passive: true });
    sizeBar();
    qsa('[data-dir]', c).forEach(function (b) {
      b.addEventListener('click', function () {
        t.scrollBy({ left: Number(b.dataset.dir) * t.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
      });
    });
    var down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; sx = e.clientX; sl = t.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (Math.abs(dx) > 4) { moved = true; t.classList.add('is-drag'); }
      t.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () { down = false; t.classList.remove('is-drag'); });
    t.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
  });

  /* ---------- MỚI: băng chạy dừng khi ra khỏi màn hình, chậm dần khi rê chuột ---------- */
  var marquees = qsa('.marquee');
  if ('IntersectionObserver' in window && !reduced) {
    var mio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-off', !e.isIntersecting); });
    });
    marquees.forEach(function (m) { mio.observe(m); });
  }
  if (fine && !reduced && typeof Element.prototype.getAnimations === 'function') {
    marquees.forEach(function (m) {
      var anims = function () {
        return qsa('.marquee__track', m).reduce(function (a, t) { return a.concat(t.getAnimations()); }, []);
      };
      var raf = 0;
      var tween = function (to) {
        cancelAnimationFrame(raf);
        var list = anims();
        if (!list.length) return;
        var from = list[0].playbackRate;
        var t0 = performance.now();
        (function tick(now) {
          var k = Math.min(1, (now - t0) / 700);
          var e = 1 - Math.pow(1 - k, 3);
          list.forEach(function (a) { a.playbackRate = from + (to - from) * e; });
          if (k < 1) raf = requestAnimationFrame(tick);
        })(t0);
      };
      m.classList.add('is-wa');
      m.addEventListener('pointerenter', function () { tween(0.12); });
      m.addEventListener('pointerleave', function () { tween(1); });
    });
  }

  /* ---------- MỚI (desktop): thẻ sản phẩm nghiêng 3D + vệt sáng theo chuột ---------- */
  if (fine && !reduced) {
    qsa('.p-card').forEach(function (card) {
      var media = qs('.p-card__media', card);
      var raf = 0, px = 0, py = 0;
      var apply = function () {
        raf = 0;
        var r = card.getBoundingClientRect();
        var nx = (px - r.left) / r.width - 0.5;   // -0.5 → 0.5
        var ny = (py - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) translate3d(0,-6px,0) rotateX(' + (-ny * 7).toFixed(2) + 'deg) rotateY(' + (nx * 8).toFixed(2) + 'deg)';
        if (media) {
          var mr = media.getBoundingClientRect();
          media.style.setProperty('--sx', (px - mr.left - mr.width / 2).toFixed(0) + 'px');
          media.style.setProperty('--sy', (py - mr.top - mr.height / 2).toFixed(0) + 'px');
        }
      };
      card.addEventListener('pointerenter', function () { card.classList.add('is-tilt'); });
      card.addEventListener('pointermove', function (e) {
        px = e.clientX; py = e.clientY;
        if (!raf) raf = requestAnimationFrame(apply);
      });
      card.addEventListener('pointerleave', function () {
        cancelAnimationFrame(raf); raf = 0;
        card.style.transform = '';
        setTimeout(function () { if (!card.matches(':hover')) card.classList.remove('is-tilt'); }, 600);
      });
    });

    /* Nút lớn "hút" nhẹ theo chuột, tối đa 6px */
    qsa('.btn--lg').forEach(function (b) {
      b.classList.add('is-mag');
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(1) + 'px');
        b.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 10).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });

    /* Con trỏ "Xem" trên ảnh sản phẩm/danh mục, "Kéo" trên carousel */
    var tag = doc.createElement('div');
    tag.className = 'cursor-tag';
    tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<b>Xem</b>';
    doc.body.appendChild(tag);
    var label = qs('b', tag);
    var cx = -100, cy = -100, tx = -100, ty = -100, on = false, loop = 0;
    var move = function () {
      cx = lerp(cx, tx, 0.22); cy = lerp(cy, ty, 0.22);
      tag.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      loop = (on || Math.abs(tx - cx) > 0.5) ? requestAnimationFrame(move) : 0;
    };
    doc.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      var el = e.target.closest ? e.target.closest('.carousel__track, .p-card__media, .cat-card') : null;
      var quick = e.target.closest && e.target.closest('.p-card__quick, .btn');
      var want = !!el && !quick;
      if (want) label.textContent = el.classList.contains('carousel__track') && !e.target.closest('.p-card__media') ? 'Kéo' : 'Xem';
      if (want !== on) {
        on = want;
        if (on) { cx = tx; cy = ty; }
        tag.classList.toggle('is-on', on);
      }
      if (!loop && on) loop = requestAnimationFrame(move);
    }, { passive: true });
  }

  /* ---------- MỚI: hoa mai rơi ở khối BST Tết ---------- */
  var lux = qs('.lux');
  if (lux && !reduced && !weak) {
    var count = window.innerWidth <= 640 ? 6 : 12;
    var box = doc.createElement('div');
    box.className = 'petals';
    box.setAttribute('aria-hidden', 'true');
    var fall = lux.offsetHeight + 80;
    for (var i = 0; i < count; i++) {
      var p = doc.createElement('span');
      p.className = 'petal';
      var near = i % 3 === 0; // cánh "gần": to và rõ hơn, rơi nhanh hơn
      p.style.setProperty('--x', (4 + Math.random() * 92).toFixed(1) + '%');
      p.style.setProperty('--s', (near ? 13 + Math.random() * 5 : 7 + Math.random() * 5).toFixed(1) + 'px');
      p.style.setProperty('--o', near ? '0.9' : '0.55');
      p.style.setProperty('--d', (near ? 13 + Math.random() * 5 : 18 + Math.random() * 8).toFixed(1) + 's');
      p.style.setProperty('--delay', (-Math.random() * 20).toFixed(1) + 's');
      p.style.setProperty('--dx', ((Math.random() - 0.3) * 160).toFixed(0) + 'px');
      p.style.setProperty('--fall', fall + 'px');
      p.style.setProperty('--sw', (3 + Math.random() * 3).toFixed(1) + 's');
      p.style.setProperty('--sp', (4 + Math.random() * 5).toFixed(1) + 's');
      p.innerHTML = '<span><i></i></span>';
      box.appendChild(p);
    }
    lux.insertBefore(box, lux.firstChild);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { box.classList.toggle('is-live', e.isIntersecting); });
      }).observe(lux);
    }
  }

  /* ---------- [DEMO] Bảng điều khiển ---------- */
  var bar = doc.createElement('div');
  bar.className = 'demo-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Bảng điều khiển bản demo');
  bar.innerHTML = '<span><b>Demo hiệu ứng v2</b></span>' +
    '<button type="button" aria-pressed="' + (demoRM ? 'true' : 'false') + '">Giảm chuyển động</button>' +
    '<button type="button" data-replay>Xem lại</button>' +
    '<a href="https://bakifood.com/" target="_blank" rel="noopener noreferrer">So với site hiện tại</a>';
  doc.body.appendChild(bar);
  qs('button[aria-pressed]', bar).addEventListener('click', function () {
    try { localStorage.setItem('bakiRM', demoRM ? '0' : '1'); } catch (e) {}
    location.reload();
  });
  qs('[data-replay]', bar).addEventListener('click', function () {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    location.reload();
  });
})();
