/* ==========================================================================
   Baki Food — bakifood.vn — Hoa đào, hoa mai rơi (v3.3, 19/12/2026) · ui-ux-designer · CHỜ CEO DUYỆT
   JS thuần, không thư viện. Cần CSS mục D8 trong 2-custom-css.css (lớp .bk-hoa, hình hoa SVG).
   - Thưa: 12 bông trên máy tính, 6 trên điện thoại (≤ 600px). Rơi chậm 16–30 px/giây, đung đưa, mờ 55–80%.
   - Nằm SAU nội dung (z-index -1, pointer-events none): không che thẻ, chữ, nút.
   - Một vòng requestAnimationFrame, mỗi bông chỉ đổi transform. Dừng khi tab ẩn.
   - Không chạy khi: bật giảm chuyển động, bật tiết kiệm dữ liệu, máy ≤ 4 nhân CPU hoặc ≤ 2 GB RAM.
   - window.bakiHoa = { on, reason, start(), stop() } để kiểm tra.
   ========================================================================== */
(function () {
  'use strict';
  var root = document.documentElement, W = window;
  var api = W.bakiHoa = { on: false, reason: '' };
  function why() {
    if (W.bakiHoaOff) return 'tắt bằng tay';
    if (W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return 'giảm chuyển động';
    if (root.classList.contains('mv-rm')) return 'giảm chuyển động';
    if (W.bakiHoaForce) return '';
    var c = navigator.connection;
    if (c && c.saveData) return 'tiết kiệm dữ liệu';
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) return 'máy ≤ 4 nhân';
    if (navigator.deviceMemory && navigator.deviceMemory <= 2) return 'máy ≤ 2 GB RAM';
    if (!W.requestAnimationFrame) return 'trình duyệt cũ';
    return '';
  }
  api.reason = why();
  if (api.reason) return;

  var layer, items = [], raf = 0, last = 0, vw = 0, vh = 0;
  var KINDS = ['dao', 'mai', 'canh', 'dao', 'mai', 'canh'];   // xen kẽ đào - mai - cánh đào rời
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() { vw = W.innerWidth; vh = W.innerHeight; STEP = vw <= 600 ? 30 : 0; }
  function reset(p, top) {
    var small = vw <= 600;
    p.s = p.k === 'canh' ? rnd(small ? 9 : 10, small ? 12 : 15) : rnd(small ? 13 : 15, small ? 18 : 22);
    p.x = rnd(0, vw - p.s);
    p.y = top ? -p.s - rnd(0, vh * 0.3) : rnd(-p.s, vh);
    p.v = rnd(16, 30);                 // px/giây: rất chậm
    p.a = rnd(18, 42);                 // biên độ đung đưa (px)
    p.w = rnd(0.35, 0.7);              // tần số đung đưa (rad/giây)
    p.ph = rnd(0, 6.28);
    p.r = rnd(0, 360); p.vr = rnd(-24, 24);
    p.el.style.width = p.el.style.height = p.s.toFixed(1) + 'px';
  }
  function build() {
    size();
    var n = vw <= 600 ? 6 : 12;
    layer = document.createElement('div');
    layer.className = 'bk-hoa'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) {
      var el = document.createElement('i');
      var p = { el: el, k: KINDS[i % KINDS.length] };
      el.setAttribute('data-k', p.k);
      el.style.setProperty('--o', rnd(0.55, 0.8).toFixed(2));
      reset(p, false);
      layer.appendChild(el); items.push(p);
    }
    document.body.appendChild(layer);   // sau lớp nền .bk-tone: cùng z-index -1 nên hoa nằm trên nền, dưới nội dung
  }
  var STEP = 0;   // điện thoại: cập nhật 30 lần/giây (hoa rơi 16–30 px/giây nên mắt không thấy khác), nhường khung hình cho cuộn
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (last && t - last < STEP) return;
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0; last = t;
    for (var i = 0; i < items.length; i++) {
      var p = items[i];
      p.y += p.v * dt; p.ph += p.w * dt; p.r += p.vr * dt;
      if (p.y > vh + p.s) reset(p, true);
      var x = p.x + Math.sin(p.ph) * p.a;
      p.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) rotate(' + p.r.toFixed(1) + 'deg)';
    }
  }
  function start() {
    if (raf || document.hidden) return;
    last = 0; raf = requestAnimationFrame(frame);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  api.start = start; api.stop = stop;

  function init() {
    try {
      build();
      root.classList.add('bk-hoa-on');
      api.on = true;
      requestAnimationFrame(function () { layer.classList.add('is-on'); });
      start();
      document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
      var rt;
      W.addEventListener('resize', function () {
        clearTimeout(rt);
        rt = setTimeout(function () { var ow = vw; size(); if (Math.abs(ow - vw) > 80) items.forEach(function (p) { reset(p, false); }); }, 250);
      }, { passive: true });
    } catch (e) { root.classList.remove('bk-hoa-on'); if (layer && layer.parentNode) layer.parentNode.removeChild(layer); api.on = false; }
  }
  // chờ trang tải xong rồi mới bắt đầu, để không tranh tài nguyên với ảnh sản phẩm
  if (document.readyState === 'complete') setTimeout(init, 600);
  else W.addEventListener('load', function () { setTimeout(init, 600); });
})();
