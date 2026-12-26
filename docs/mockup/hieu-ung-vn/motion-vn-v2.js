/* ==========================================================================
   Baki Food — bakifood.vn — Giao diện "Mềm" v2 (JS thuần, không thư viện)
   v2 theo góp ý CEO 18/12/2026 · ui-ux-designer · CHỜ CEO DUYỆT
   Cài: Flatsome > Advanced > Global Settings > Footer Scripts,
   bọc trong <script id="baki-motion-vn"> ... </script>.
   An toàn: chỉ ẩn phần tử nằm DƯỚI màn hình lúc tải; lỗi ở đâu cũng không làm
   nội dung biến mất (try/catch + lưới an toàn 3 giây + CSS bkSafety).
   ========================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  var ONLY_HOME = true;   // hiện dần khi cuộn chỉ ở trang chủ; font, ảnh, hover, header: toàn site (CSS)
  var RM = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ||
           root.classList.contains('mv-rm');
  var content = document.getElementById('content');
  function each(sel, scope, fn) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }
  function arr(list) { return Array.prototype.slice.call(list); }

  /* ---------- 1. Bộ ảnh giới thiệu: hàng có 1 cột 1 banner + 1 cột >= 2 banner -> lưới đều (.bk-collage) ---------- */
  try {
    if (content) each('.row', content, function (row) {
      var cols = arr(row.children).filter(function (c) { return c.classList.contains('col'); });
      if (cols.length !== 2) return;
      var a = cols[0].querySelectorAll('.banner').length, b = cols[1].querySelectorAll('.banner').length;
      if (a === 1 && b >= 2 && !row.querySelector('.slider')) row.classList.add('bk-collage');
    });
  } catch (e) { /* giữ bố cục cũ */ }

  /* ---------- 2. Hiện dần khi cuộn ---------- */
  if (RM || !content || !('IntersectionObserver' in window)) return;
  if (ONLY_HOME && !(document.body && document.body.classList.contains('home'))) return;

  root.classList.add('mv-on');
  var units = [], marked = [];
  var vh = window.innerHeight;
  var hero = content.querySelector(':scope > .section');   // khối ảnh bìa đầu trang: KHÔNG ĐỤNG
  var STEP = 90;                                            // nhịp đều giữa các phần tử cùng nhóm (ms)

  function belowFold(el) { var r = el.getBoundingClientRect(); return r.height > 0 && r.top > vh * 0.92; }
  function excluded(el) {
    return (hero && hero.contains(el)) || !!el.closest('.ux-shape-divider, #header, .mfp-hide, .no-motion, .demo-panel');
  }
  function free(el) { return !el.closest('[data-mv]') && !el.querySelector('[data-mv]'); }
  function add(trigger, items, kind, stagger) {
    if (!trigger || excluded(trigger) || !belowFold(trigger)) return;
    items = items.filter(function (el) { return free(el) && !excluded(el); });
    if (!items.length) return;
    var unit = { trigger: trigger, items: items, kind: kind, grouped: !!stagger };
    items.forEach(function (el, i) {
      el.setAttribute('data-mv', kind);
      if (stagger) el.style.setProperty('--mv-d', Math.min(i, 8) * STEP + 'ms');
      el._mvU = unit;
      marked.push(el);
    });
    units.push(unit);
  }
  function inners(cols) { return cols.map(function (c) { return c.querySelector(':scope > .col-inner') || c; }); }

  try {
    // a) Slider sản phẩm, tin tức, logo đối tác: cả dãy (kể cả thẻ ngoài khung) hiện lần lượt
    each('.slider', content, function (sl) {
      var leaf = arr(sl.querySelectorAll('.col')).filter(function (c) { return !c.querySelector('.col'); });
      if (leaf.length) add(sl.closest('.slider-wrapper') || sl, inners(leaf), 'rise', true);
    });
    // b) Bộ ảnh giới thiệu + các banner khác: mặt nạ chéo, lần lượt
    each('.bk-collage', content, function (row) { add(row, arr(row.querySelectorAll('.banner')), 'veil', true); });
    each('.banner', content, function (b) { if (!b.closest('.slider')) add(b, [b], 'veil'); });
    // c) Ảnh lớn đứng riêng (BST)
    each('.img', content, function (im) {
      if (!im.closest('.slider') && im.querySelector('.img-inner')) add(im, [im], 'veil');
    });
    // d) Thẻ cam kết: lần lượt
    var cards = [];
    each('.icon-box', content, function (ib) { var ci = ib.closest('.col-inner'); if (ci && cards.indexOf(ci) < 0) cards.push(ci); });
    if (cards.length) add(cards[0].closest('.row'), cards, 'rise', true);
    // e) Ô nền màu (CTA, Gia công, Liên hệ): cả ô hiện mềm
    each('.col > .col-inner[style*="background-color"]', document, function (inner) {
      if (!belowFold(inner)) return;
      var col = inner.parentNode;
      add(col, [inner], 'rise');
      var u = units[units.length - 1];
      if (u && u.trigger === col) u.lead = Math.max(0, Math.round(col.getBoundingClientRect().top - inner.getBoundingClientRect().top));
    });
    // f) Gạch dưới tiêu đề
    each('.is-divider', document, function (d) { if (!d.closest('#header, .mfp-hide')) add(d, [d], 'line'); });
    // g) Danh sách -> từng dòng; khối chữ -> cả khối
    each('.text ul', content, function (ul) { add(ul, arr(ul.children), 'rise', true); });
    each('.text', document, function (t) { if (!t.closest('.banner, .text-box, #header')) add(t, [t], 'rise'); });
    // h) Chân trang: các cột lần lượt
    each('#footer .section-content > .row', document, function (r) {
      add(r, arr(r.querySelectorAll(':scope > .col > .col-inner')), 'rise', true);
    });
  } catch (e) {
    marked.forEach(function (el) { el.classList.add('mv-in', 'mv-done'); });
    return;
  }

  /* ---------- 3. Hiện ---------- */
  // Ảnh lazy của Flatsome chỉ tải khi thấy >= 10%: tự tải trước (y như Flatsome) khi còn cách ~1 màn hình
  function preload(unit) {
    if (unit.pre) return unit.pre;
    var jobs = [];
    unit.items.forEach(function (el) {
      each('.bg', el, function (bg) {
        bg.classList.add('bg-loaded');
        var m = /url\(["']?([^"')]+)/.exec(getComputedStyle(bg).backgroundImage);
        if (m) jobs.push(m[1]);
      });
      each('img', el, function (img) {
        if (img.getAttribute('data-src') && !img.classList.contains('lazy-load-active')) {
          img.classList.add('lazy-load-active');
          if (img.getAttribute('data-srcset')) img.setAttribute('srcset', img.getAttribute('data-srcset'));
          img.setAttribute('src', img.getAttribute('data-src'));
          img.addEventListener('load', function () { img.classList.remove('lazy-load'); }, { once: true });
        }
        jobs.push(img);
      });
    });
    unit.pre = Promise.all(jobs.map(function (j) {
      return new Promise(function (res) {
        if (typeof j === 'string') { var im = new Image(); im.onload = im.onerror = res; im.src = j; return; }
        if (j.complete && j.naturalWidth > 2 && (j.currentSrc || j.src).indexOf('data:') !== 0) return res();
        j.addEventListener('load', res, { once: true }); j.addEventListener('error', res, { once: true });
      });
    }));
    return unit.pre;
  }
  function show(unit, batchIndex) {
    if (unit.done) return;
    unit.done = true;
    var fired = false;
    function go() {
      if (fired) return; fired = true;
      unit.items.forEach(function (el) {
        if (!unit.grouped && batchIndex) el.style.setProperty('--mv-d', Math.min(batchIndex, 5) * STEP + 'ms');
        el.classList.add('mv-in');
        var d = parseFloat(el.style.getPropertyValue('--mv-d')) || 0;
        setTimeout(function () { el.classList.add('mv-done'); }, d + 1900);
      });
    }
    if (unit.kind === 'veil') { preload(unit).then(go); setTimeout(go, 1500); } else go();
  }

  var io = new IntersectionObserver(function (entries) {
    entries.filter(function (e) { return e.isIntersecting; })
      .reduce(function (acc, e) { return acc.concat(e.target._mvUnits || []); }, [])
      .filter(function (u) { return !u.done; })
      .sort(function (a, b) {
        var ra = a.trigger.getBoundingClientRect(), rb = b.trigger.getBoundingClientRect();
        return (ra.top - rb.top) || (ra.left - rb.left);
      })
      .forEach(function (u, i) { show(u, i); });
  }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

  units.forEach(function (u) {
    (u.trigger._mvUnits = u.trigger._mvUnits || []).push(u);
    if (!u.lead) return io.observe(u.trigger);
    // ô màu có margin âm (thò lên trên cột chứa nó): bắt sớm hơn đúng bằng phần thò lên
    var own = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { own.disconnect(); show(u, 0); }
    }, { rootMargin: '0px 0px ' + (u.lead - Math.round(vh * 0.1)) + 'px 0px' });
    own.observe(u.trigger);
  });
  var pre = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      pre.unobserve(e.target);
      (e.target._mvUnits || []).forEach(function (u) { if (u.kind === 'veil') preload(u); });
    });
  }, { rootMargin: '0px 0px 100% 0px' });
  units.forEach(function (u) { if (u.kind === 'veil') pre.observe(u.trigger); });

  /* ---------- 4. Lưới an toàn JS ---------- */
  function sweep() {
    var h = window.innerHeight;
    units.forEach(function (u) {
      if (!u.done && u.trigger.getBoundingClientRect().top - (u.lead || 0) < h) show(u, 0);
    });
  }
  var st;
  window.addEventListener('scroll', function () { clearTimeout(st); st = setTimeout(sweep, 220); }, { passive: true });
  window.addEventListener('resize', sweep, { passive: true });
  window.addEventListener('pageshow', sweep);
  window.addEventListener('load', sweep);
  setTimeout(sweep, 3000);
  document.addEventListener('focusin', function (e) {          // Tab bàn phím vào phần chưa hiện -> hiện ngay
    var el = e.target.closest && e.target.closest('[data-mv]');
    if (el && el._mvU) show(el._mvU, 0);
  });

  root.classList.add('mv-ready');
})();
