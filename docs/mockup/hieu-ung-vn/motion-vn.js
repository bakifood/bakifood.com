/* ==========================================================================
   Baki Food — bakifood.vn — Giao diện "Xuân Kim" v3.2 (JS thuần, không thư viện)
   v3.2 theo góp ý CEO 18–19/12/2026 (thêm trang Gia công, Giới thiệu) · ui-ux-designer · CHỜ CEO DUYỆT
   Cài: Flatsome > Advanced > Global Settings > Footer Scripts,
   bọc trong <script id="baki-motion-vn"> ... </script>.
   Chỉ dùng transform + opacity. Không cuộn giả, không chặn cuộn.
   An toàn: chỉ ẩn phần tử nằm DƯỚI màn hình lúc tải; lỗi ở đâu cũng không làm
   nội dung biến mất (try/catch + lưới an toàn 3 giây + CSS bkSafety).
   ========================================================================== */
(function () {
  'use strict';
  var root = document.documentElement;
  // hiện dần + đổi màu nền theo cuộn: trang chủ, Gia công (page 47), Giới thiệu (page 49).
  // Trang đọc (bài viết, chính sách, cửa hàng, danh mục) đứng yên cho dễ đọc; màu, font, ảnh, nhãn Tết: toàn site (CSS)
  var MOTION_PAGES = /(^|\s)(home|page-id-47|page-id-49)(\s|$)/;
  var RM = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ||
           root.classList.contains('mv-rm');
  var HAS_IO = 'IntersectionObserver' in window;
  var content = document.getElementById('content');
  function each(sel, scope, fn) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }
  function arr(list) { return Array.prototype.slice.call(list); }
  var hero = content && content.querySelector(':scope > .section');   // khối ảnh bìa đầu trang: KHÔNG ĐỤNG

  /* ---------- 1. Bộ ảnh giới thiệu -> lưới đều (.bk-collage) ---------- */
  try {
    if (content) each('.row', content, function (row) {
      var cols = arr(row.children).filter(function (c) { return c.classList.contains('col'); });
      if (cols.length !== 2) return;
      var a = cols[0].querySelectorAll('.banner').length, b = cols[1].querySelectorAll('.banner').length;
      if (a === 1 && b >= 2 && !row.querySelector('.slider')) row.classList.add('bk-collage');
    });
  } catch (e) { /* giữ bố cục cũ */ }

  /* ---------- 2. Nền xen kẽ: các khối sau ảnh bìa lần lượt nền chính / nền phụ ---------- */
  var tones = [];
  try {
    if (content) {
      var n = 0;
      each(':scope > .section', content, function (s) {
        if (s === hero) return;
        if (s.classList.contains('bk-tet')) { tones.push([s, 'deep']); return; }
        if (n++ % 2 === 1) s.classList.add('bk-t-alt');
        tones.push([s, s.classList.contains('bk-t-alt') ? 'alt' : 'base']);
      });
    }
    each('#footer .section', document, function (s) { tones.push([s, 'base']); });
  } catch (e) { /* giữ nền tĩnh */ }

  /* ---------- 2b. Ảnh lazy trong slider (logo đối tác, sản phẩm liên quan): tự tải khi slider sắp vào màn hình.
     Lazy-load của Flatsome đôi khi bỏ sót ảnh nằm trong slider (gặp cả trên web thật 19/12/2026), để lại ô trống. ---------- */
  if (HAS_IO) try {
    var lazyIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        lazyIO.unobserve(e.target);
        each('img[data-src]', e.target, function (img) {
          if ((img.currentSrc || img.src || '').indexOf('data:') !== 0 && img.src) return;
          if (img.getAttribute('data-srcset')) img.setAttribute('srcset', img.getAttribute('data-srcset'));
          img.setAttribute('src', img.getAttribute('data-src'));
          img.classList.add('lazy-load-active');
          img.addEventListener('load', function () { img.classList.remove('lazy-load'); }, { once: true });
        });
      });
    }, { rootMargin: '0px 0px 50% 0px' });
    each('.slider', document, function (sl) { if (sl.querySelector('img[data-src]')) lazyIO.observe(sl); });
  } catch (e) { /* để Flatsome tự tải */ }

  /* ---------- 3. Trang trí khối Tết chỉ chuyển động khi đang trong màn hình ---------- */
  if (HAS_IO && !RM) try {
    var live = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-live', e.isIntersecting); });
    });
    each('.section.bk-tet, .section.bk-hero', document, function (s) { live.observe(s); });
  } catch (e) { /* bỏ qua trang trí */ }

  /* ---------- 4. Hiện dần khi cuộn + đổi màu nền theo cuộn ---------- */
  if (RM || !content || !HAS_IO) return;
  if (!(document.body && MOTION_PAGES.test(document.body.className))) return;

  // 4a. Đổi màu nền: 3 lớp nền cố định, khối nào chạm đường giữa màn hình thì lớp màu đó hiện (chỉ opacity)
  try {
    if (tones.length) {
      var layer = document.createElement('div');
      layer.className = 'bk-tone'; layer.setAttribute('aria-hidden', 'true');
      layer.innerHTML = '<i data-t="base"></i><i data-t="alt"></i><i data-t="deep"></i>';
      document.body.insertBefore(layer, document.body.firstChild);
      root.setAttribute('data-tone', 'base');
      root.classList.add('bk-tone-on');
      var toneIO = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) root.setAttribute('data-tone', e.target._bkTone); });
      }, { rootMargin: '-50% 0px -50% 0px' });
      tones.forEach(function (t) { t[0]._bkTone = t[1]; toneIO.observe(t[0]); });
      if (hero) { hero._bkTone = 'base'; toneIO.observe(hero); }
    }
  } catch (e) { root.classList.remove('bk-tone-on'); }

  root.classList.add('mv-on');
  var units = [], marked = [];
  var vh = window.innerHeight;
  var STEP = 110;          // một nhịp đều cho cả trang (ms)
  var DONE = 2400;         // thời gian dài nhất của một hiệu ứng (ms)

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
  function leaves(scope) { return arr(scope.querySelectorAll('.col')).filter(function (c) { return !c.querySelector('.col'); }); }

  try {
    // a) Khối Tết: tiêu đề + nút hiện trước, rồi các thẻ sản phẩm lần lượt
    each('.section.bk-tet', content, function (s) {
      each('.bk-tet__head', s, function (h) { add(h, arr(h.children), 'rise', true); });
      each('.bk-tet__sub', s, function (h) { add(h, [h], 'rise'); });
      each('.row', s, function (r) {
        if (r.querySelector('.row')) return;
        var l = leaves(r).filter(function (c) { return c.classList.contains('product-small'); });
        if (l.length) add(r, inners(l), 'rise', true);
      });
    });
    each('.bk-story__text', content, function (t) { add(t, arr(t.children), 'rise', true); });
    // a2) Trang trong (v3.2): nhóm .bk-rv, các phần tử con hiện lần lượt
    each('.bk-rv', content, function (g) { add(g, arr(g.children), 'rise', true); });
    // b) Slider sản phẩm, tin tức, logo đối tác
    each('.slider', content, function (sl) {
      var leaf = leaves(sl);
      if (leaf.length) add(sl.closest('.slider-wrapper') || sl, inners(leaf), 'rise', true);
    });
    // c) Ảnh: màn mép mềm trượt đi, ảnh thu nhẹ
    each('.bk-collage', content, function (row) { add(row, arr(row.querySelectorAll('.banner')), 'veil', true); });
    each('.banner', content, function (b) { if (!b.closest('.slider')) add(b, [b], 'veil'); });
    each('.img', content, function (im) {
      if (!im.closest('.slider') && im.querySelector('.img-inner')) add(im, [im], 'veil');
    });
    // d) Thẻ cam kết
    var cards = [];
    each('.icon-box', content, function (ib) { var ci = ib.closest('.col-inner'); if (ci && cards.indexOf(ci) < 0) cards.push(ci); });
    if (cards.length) add(cards[0].closest('.row'), cards, 'rise', true);
    // e) Ô nền màu
    each('.col > .col-inner[style*="background-color"]', document, function (inner) {
      if (!belowFold(inner)) return;
      var col = inner.parentNode;
      add(col, [inner], 'rise');
      var u = units[units.length - 1];
      if (u && u.trigger === col) u.lead = Math.max(0, Math.round(col.getBoundingClientRect().top - inner.getBoundingClientRect().top));
    });
    // f) Gạch dưới tiêu đề
    each('.is-divider', document, function (d) { if (!d.closest('#header, .mfp-hide')) add(d, [d], 'line'); });
    // g) Danh sách, khối chữ
    each('.text ul', content, function (ul) { add(ul, arr(ul.children), 'rise', true); });
    each('.text', document, function (t) { if (!t.closest('.banner, .text-box, #header')) add(t, [t], 'rise'); });
    // h) Chân trang
    each('#footer .section-content > .row', document, function (r) {
      add(r, arr(r.querySelectorAll(':scope > .col > .col-inner')), 'rise', true);
    });
  } catch (e) {
    marked.forEach(function (el) { el.classList.add('mv-in', 'mv-done'); });
    return;
  }

  /* ---------- 5. Hiện ---------- */
  function preload(unit) {      // ảnh lazy của Flatsome: tự tải trước (y như Flatsome) khi còn cách ~1 màn hình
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
  function will(unit, on) { unit.items.forEach(function (el) { el.classList.toggle('mv-will', on); }); }
  function show(unit, batchIndex) {
    if (unit.done) return;
    unit.done = true;
    var fired = false;
    function go() {
      if (fired) return; fired = true;
      will(unit, true);
      unit.items.forEach(function (el) {
        if (!unit.grouped && batchIndex) el.style.setProperty('--mv-d', Math.min(batchIndex, 5) * STEP + 'ms');
        el.classList.add('mv-in');
        var d = parseFloat(el.style.getPropertyValue('--mv-d')) || 0;
        setTimeout(function () { el.classList.add('mv-done'); el.classList.remove('mv-will'); }, d + DONE);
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
    var own = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { own.disconnect(); show(u, 0); }
    }, { rootMargin: '0px 0px ' + (u.lead - Math.round(vh * 0.1)) + 'px 0px' });
    own.observe(u.trigger);
  });
  // Còn cách ~1 màn hình: tải ảnh trước, bật will-change (chỉ cho phần sắp hiện)
  var pre = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      pre.unobserve(e.target);
      (e.target._mvUnits || []).forEach(function (u) {
        if (u.done) return;
        will(u, true);
        if (u.kind === 'veil') preload(u);
      });
    });
  }, { rootMargin: '0px 0px 100% 0px' });
  units.forEach(function (u) { pre.observe(u.trigger); });

  /* ---------- 6. Lưới an toàn JS ---------- */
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
  document.addEventListener('focusin', function (e) {
    var el = e.target.closest && e.target.closest('[data-mv]');
    if (el && el._mvU) show(el._mvU, 0);
  });

  root.classList.add('mv-ready');
})();
