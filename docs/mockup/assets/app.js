/* Baki Food mockup — hiệu ứng & tương tác viết tay, không thư viện (≈ 9 KB chưa nén).
   Nguyên tắc: chỉ animate transform/opacity; IntersectionObserver thay cho đo cuộn; một vòng rAF duy nhất. */
(function () {
  var B = window.BAKI || {};
  var C = B.CONTACT || {};
  var doc = document, root = doc.documentElement;
  var qs = function (s, el) { return (el || doc).querySelector(s); };
  var qsa = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  var params = new URLSearchParams(location.search);
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = function () { return mqReduce.matches || root.classList.contains('rm'); };

  /* ---------- Icon sprite ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-l': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.6a1 1 0 0 0-.2-.6l-3.5-4.4A1 1 0 0 0 17.5 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    map: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    factory: '<path d="M2 20V9l6 4V9l6 4V4h6v16z"/><path d="M6 17h2M11 17h2M16 17h2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    wifi: '<path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 20 0M12 20h.01"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' + Object.keys(P).map(function (k) {
    return '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>';
  }).join('') + '</svg>';
  doc.body.insertAdjacentHTML('afterbegin', sprite);
  window.icon = function (n, cls) { return '<svg class="icon ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };

  /* ---------- Giữ hướng phong cách khi chuyển trang ---------- */
  var style = params.get('style') || root.getAttribute('data-theme') || 'a';
  if (style === 'b') root.setAttribute('data-theme', 'b');
  function withStyle(href) {
    if (style !== 'b' || !href || /^(https?:|tel:|mailto:|#)/.test(href)) return href;
    return href + (href.indexOf('?') > -1 ? '&' : '?') + 'style=b';
  }
  qsa('a[data-keep-style]').forEach(function (a) { a.setAttribute('href', withStyle(a.getAttribute('href'))); });

  /* ---------- Nút liên hệ: gắn số từ MỘT nguồn dữ liệu ---------- */
  qsa('[data-c]').forEach(function (el) {
    var k = el.getAttribute('data-c');
    if (k === 'tel') el.href = C.tel;
    if (k === 'zalo') { el.href = C.zalo; el.target = '_blank'; el.rel = 'noopener'; }
    if (k === 'fb') { el.href = C.messenger; el.target = '_blank'; el.rel = 'noopener'; }
  });
  qsa('[data-t="hotline"]').forEach(function (el) { el.textContent = C.hotline; });

  /* ---------- Thẻ sản phẩm ---------- */
  var catName = {};
  (B.CATS || []).forEach(function (c) { catName[c.id] = c.name; });
  var LOGO = 'assets/icon-green.png';
  function media(p, eager) {
    if (!p.img) return '<div class="ph"><img src="' + LOGO + '" alt="">Ảnh đang cập nhật</div>';
    return '<img src="' + p.img + '" alt="' + p.name + '" width="300" height="300" ' + (eager ? '' : 'loading="lazy" ') + 'decoding="async" onerror="this.outerHTML=\'<div class=&quot;ph&quot;><img src=&quot;' + LOGO + '&quot; alt=&quot;&quot;>Ảnh đang cập nhật</div>\'">';
  }
  window.cardHTML = function (p, i) {
    return '<article class="p-card reveal" style="--i:' + (i % 4) + '">' +
      '<div class="p-card__media">' + (p.seasonal ? '<span class="tag-season">Theo mùa</span>' : '') + media(p) +
      '<div class="p-card__quick"><a class="btn btn--zalo btn--sm btn--block" href="' + C.zalo + '" target="_blank" rel="noopener"><span class="zalo-badge">Zalo</span>Hỏi giá nhanh</a></div></div>' +
      '<div class="p-card__body"><span class="p-card__cat">' + (catName[p.cats[0]] || '') + '</span>' +
      '<h3 class="p-card__name"><a href="' + withStyle('chi-tiet.html?sp=' + p.id) + '">' + p.name + '</a></h3>' +
      '<span class="p-card__sub">' + p.sub + '</span>' +
      '<span class="p-card__price">Xem chi tiết ' + icon('arrow') + '</span></div></article>';
  };
  qsa('[data-products]').forEach(function (box) {
    var key = box.getAttribute('data-products'), list = B.PRODUCTS || [];
    if (key === 'featured') list = list.filter(function (p) { return p.featured; });
    else if (key.indexOf('cat:') === 0) list = list.filter(function (p) { return p.cats.indexOf(key.slice(4)) > -1; });
    var max = +box.getAttribute('data-max') || list.length;
    box.innerHTML = list.slice(0, max).map(cardHTML).join('');
  });
  qsa('[data-cat-count]').forEach(function (el) {
    var id = el.getAttribute('data-cat-count');
    el.textContent = (B.PRODUCTS || []).filter(function (p) { return p.cats.indexOf(id) > -1; }).length + ' sản phẩm';
  });

  /* ---------- Logo đối tác ---------- */
  qsa('[data-partners]').forEach(function (box, n) {
    var list = (B.PARTNERS || []).slice();
    if (n % 2) list.reverse();
    box.innerHTML = list.map(function (u) { return '<img class="partner-logo" src="' + u + '" alt="Logo đối tác" loading="lazy" onerror="this.remove()">'; }).join('');
  });

  /* ---------- Marquee: nhân bản track để chạy vô tận ---------- */
  qsa('.marquee').forEach(function (m) {
    var t = qs('.marquee__track', m);
    if (!t) return;
    var clone = t.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    qsa('a,button', clone).forEach(function (x) { x.tabIndex = -1; });
    m.appendChild(clone);
  });

  /* ---------- Header: đổi nền khi cuộn, ẩn khi cuộn xuống ---------- */
  var header = qs('.site-header'), lastY = 0;
  function onHeader(y) {
    if (!header) return;
    header.classList.toggle('is-scrolled', y > 24);
    var hide = y > 480 && y > lastY && !doc.body.classList.contains('menu-open');
    header.classList.toggle('is-hidden', hide);
    doc.body.classList.toggle('header-hidden', hide);
    lastY = y;
  }

  /* ---------- Menu điện thoại ---------- */
  var drawer = qs('.drawer'), menuBtn = qs('.menu-btn');
  function setMenu(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-open', open);
    menuBtn && menuBtn.setAttribute('aria-expanded', open);
    doc.body.style.overflow = open ? 'hidden' : '';
    if (open) setTimeout(function () { var f = qs('.drawer__panel a, .drawer__panel button', drawer); f && f.focus(); }, 50);
    else menuBtn && menuBtn.focus();
  }
  menuBtn && menuBtn.addEventListener('click', function () { setMenu(true); });
  qsa('[data-close-menu]').forEach(function (b) { b.addEventListener('click', function () { setMenu(false); }); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); closeLightbox(); } });

  /* ---------- Hiện dần khi cuộn ---------- */
  qsa('[data-stagger]').forEach(function (g) { Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i); }); });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      if (en.target.hasAttribute('data-count')) countUp(en.target);
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 }) : null;
  function observeAll() {
    qsa('.reveal:not(.is-in), .clip-reveal:not(.is-in), [data-count]:not(.is-in)').forEach(function (el) {
      if (io) io.observe(el); else el.classList.add('is-in');
    });
  }
  window.observeAll = observeAll;
  observeAll();
  // Lưới an toàn: nếu vì lý do gì observer không chạy, sau 3 giây hiện hết
  setTimeout(function () { if (!io) qsa('.reveal').forEach(function (el) { el.classList.add('is-in'); }); }, 3000);

  /* ---------- Đếm số ---------- */
  function countUp(el) {
    var end = +el.getAttribute('data-count'), pre = el.getAttribute('data-prefix') || '', t0 = null;
    if (reduced()) { el.textContent = pre + end.toLocaleString('vi-VN'); return; }
    function step(t) {
      t0 = t0 || t;
      var k = Math.min(1, (t - t0) / 1400), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = pre + v.toLocaleString('vi-VN');
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Parallax + tiến trình quy trình (một vòng rAF) ---------- */
  var layers = qsa('[data-depth]'), pys = qsa('[data-parallax-y]'), steps = qs('.steps'), ticking = false;
  var vis = new Set();
  if (io && (layers.length || pys.length)) {
    var vio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); }); });
    layers.concat(pys).forEach(function (el) { vio.observe(el); });
  }
  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    onHeader(y);
    if (reduced()) return;
    layers.forEach(function (el) { if (vis.has(el)) el.style.setProperty('--py', (-y * parseFloat(el.getAttribute('data-depth'))).toFixed(1)); });
    pys.forEach(function (el) {
      if (!vis.has(el)) return;
      var r = el.parentElement.getBoundingClientRect(), k = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = 'translate3d(0,' + (k * -8).toFixed(2) + '%,0)';
    });
    if (steps) {
      var r2 = steps.getBoundingClientRect(), wide = window.innerWidth > 960;
      var p = Math.max(0, Math.min(1, (vh * .75 - r2.top) / (r2.height + vh * .2)));
      steps.style.setProperty('--progress', p.toFixed(3));
      qsa('.step', steps).forEach(function (s, i, arr) { s.classList.toggle('is-on', p >= (wide ? i / arr.length : i / (arr.length - .4))); });
    }
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  frame();

  /* Nghiêng theo con trỏ ở hero (chỉ máy có chuột) */
  var heroArt = qs('[data-tilt]');
  if (heroArt && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var hero = heroArt.closest('section');
    hero.addEventListener('pointermove', function (e) {
      if (reduced()) return;
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, yy = (e.clientY - r.top) / r.height - .5;
      layers.forEach(function (el) {
        var d = parseFloat(el.getAttribute('data-depth')) * 120;
        el.style.setProperty('--mx', (x * d).toFixed(1)); el.style.setProperty('--my', (yy * d).toFixed(1));
      });
    });
    hero.addEventListener('pointerleave', function () { layers.forEach(function (el) { el.style.setProperty('--mx', 0); el.style.setProperty('--my', 0); }); });
  }

  /* ---------- Carousel: nút, kéo chuột, thanh tiến trình ---------- */
  qsa('.carousel').forEach(function (c) {
    var t = qs('.carousel__track', c), bar = qs('.carousel__bar i', c);
    function upd() {
      var max = t.scrollWidth - t.clientWidth, vis = t.clientWidth / t.scrollWidth;
      if (bar) { bar.style.width = (vis * 100) + '%'; bar.style.transform = 'translateX(' + (max ? (t.scrollLeft / max) * ((1 / vis) - 1) * 100 : 0) + '%)'; }
    }
    t.addEventListener('scroll', upd, { passive: true }); upd();
    qsa('[data-dir]', c).forEach(function (b) {
      b.addEventListener('click', function () { t.scrollBy({ left: +b.getAttribute('data-dir') * t.clientWidth * .8, behavior: reduced() ? 'auto' : 'smooth' }); });
    });
    var down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; t.classList.add('is-drag'); } t.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { down = false; t.classList.remove('is-drag'); });
    t.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });

  /* ---------- Đếm ngày đến Tết Đinh Mùi (06/02/2027) ---------- */
  qsa('[data-tet]').forEach(function (el) {
    var d = Math.ceil((new Date(2027, 1, 6) - new Date()) / 864e5);
    el.textContent = d > 0 ? d : 0;
  });

  /* ---------- Form: kiểm tra tại chỗ ---------- */
  qsa('form[data-validate]').forEach(function (f) {
    var card = f.closest('.form-card');
    function setErr(field, msg) {
      var w = field.closest('.field'), e = qs('.err span', w);
      w.classList.toggle('has-error', !!msg);
      field.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (e) e.textContent = msg || '';
    }
    function check(field) {
      var v = field.value.trim(), n = field.name;
      if (n === 'name') return v ? '' : 'Vui lòng nhập họ tên';
      if (n === 'phone') {
        if (!v) return 'Vui lòng nhập số điện thoại';
        return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(v.replace(/[\s.\-]/g, '')) ? '' : 'Số điện thoại không hợp lệ';
      }
      if (n === 'email') return !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Email không hợp lệ';
      return '';
    }
    qsa('.input[name]', f).forEach(function (inp) {
      inp.addEventListener('blur', function () { if (inp.value) setErr(inp, check(inp)); });
      inp.addEventListener('input', function () { if (inp.closest('.field').classList.contains('has-error')) setErr(inp, check(inp)); });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      qsa('.input[name]', f).forEach(function (inp) { var m = check(inp); setErr(inp, m); if (m && !first) first = inp; });
      if (first) { first.focus(); return; }
      var btn = qs('[type=submit]', f);
      btn.classList.add('is-loading'); card.classList.remove('is-error');
      setTimeout(function () {
        btn.classList.remove('is-loading');
        // Mockup: gõ họ tên "loi" để xem trạng thái lỗi gửi
        if (/^lo[iỗ]$/i.test(qs('[name=name]', f).value.trim())) { card.classList.add('is-error'); return; }
        card.classList.add('is-sent');
        var s = qs('.form-success', card); s && s.focus();
      }, 1100);
    });
    var again = qs('[data-again]', card);
    again && again.addEventListener('click', function () { card.classList.remove('is-sent'); f.reset(); });
  });

  /* ---------- Hộp xem ảnh lớn ---------- */
  var lb = qs('.lightbox');
  window.openLightbox = function (src, alt) {
    if (!lb) return;
    var img = qs('img', lb); img.src = src; img.alt = alt || '';
    lb.classList.add('is-open'); qs('button', lb).focus();
  };
  function closeLightbox() { lb && lb.classList.remove('is-open'); }
  if (lb) { lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('button')) closeLightbox(); }); }
  qsa('[data-lightbox]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); openLightbox(a.getAttribute('href'), qs('img', a) && qs('img', a).alt); });
  });

  /* ---------- Chuyển trang mượt (fallback khi mở file trực tiếp) ---------- */
  var curtain = doc.createElement('div'); curtain.className = 'page-curtain'; doc.body.appendChild(curtain);
  doc.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    var href = a.getAttribute('href') || '';
    if (!/\.html(\?|#|$)/.test(href) || href.charAt(0) === '#') return;
    if (reduced()) return;
    e.preventDefault();
    curtain.animate([{ transform: 'scaleY(0)', transformOrigin: 'bottom' }, { transform: 'scaleY(1)', transformOrigin: 'bottom' }], { duration: 380, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' })
      .onfinish = function () { location.href = href; };
  });
  window.addEventListener('pageshow', function () {
    curtain.getAnimations && curtain.getAnimations().forEach(function (a) { a.cancel(); });
    if (sessionStorage.getItem('baki-in') && !reduced()) {
      curtain.animate([{ transform: 'scaleY(1)', transformOrigin: 'top' }, { transform: 'scaleY(0)', transformOrigin: 'top' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    sessionStorage.setItem('baki-in', '1');
  });

  /* ---------- Bật/tắt hiệu ứng (mô phỏng prefers-reduced-motion) ---------- */
  qsa('[data-toggle-motion]').forEach(function (b) {
    function sync() { b.setAttribute('aria-pressed', root.classList.contains('rm')); b.textContent = root.classList.contains('rm') ? 'Bật hiệu ứng' : 'Tắt hiệu ứng'; }
    sync();
    b.addEventListener('click', function () {
      root.classList.toggle('rm');
      localStorage.setItem('baki-rm', root.classList.contains('rm') ? '1' : '');
      sync(); qsa('.reveal').forEach(function (el) { el.classList.add('is-in'); });
      qsa('[data-depth]').forEach(function (el) { el.style.setProperty('--py', 0); });
    });
  });
  qsa('[data-close-demo]').forEach(function (b) { b.addEventListener('click', function () { b.parentElement.remove(); }); });
})();
/* Kiểm tra tràn ngang (chỉ khi ?debug=overflow) */
if (/debug=overflow/.test(location.search)) setTimeout(function () {
  var w = document.documentElement.clientWidth, out = [];
  document.querySelectorAll('body *').forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (r.right > w + 1 && !el.closest('.marquee,.carousel__track,.chips,.gallery__track,.drawer,.hero-art,.hero-b__media,.sparkles')) out.push(el.tagName + '.' + el.className + ' ' + Math.round(r.right));
  });
  document.body.setAttribute('data-overflow', 'sw=' + document.documentElement.scrollWidth + ' cw=' + w + ' | ' + out.slice(0, 15).join(' || '));
}, 1500);
