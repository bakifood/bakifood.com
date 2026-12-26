/* ==========================================================================
   Baki Food — bakifood.vn — Hoa đào, hoa mai rơi (v3.4, 19/12/2026) · ui-ux-designer · CHỜ CEO DUYỆT
   JS thuần, không thư viện. Cần CSS mục D8 trong 2-custom-css.css (lớp .bk-hoa, hình hoa SVG).
   - 24 bông trên máy tính, 11 trên điện thoại (≤ 600px), 3 lớp chiều sâu:
       xa: nhỏ 12–15 px, mờ 45–60%; giữa: 16–21 px, mờ 60–78%; gần (4 bông, điện thoại 2): to 24–28 px, rõ 80–90%, rơi chậm nhất.
   - Rơi chậm 13–28 px/giây, đung đưa, xoay nhẹ. Hoa đào, hoa mai, cánh đào rời, cánh mai rời.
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
  var KINDS = ['dao', 'mai', 'canh', 'dao', 'mai', 'canhmai'];   // xen kẽ đào - mai - cánh đào rời - cánh mai rời
  // lớp chiều sâu: [cỡ px từ, đến, độ rõ từ, đến, tốc độ rơi px/giây từ, đến, đung đưa px từ, đến]
  var DEPTH = { xa: [12, 15, 0.45, 0.6, 20, 28, 14, 28], giua: [16, 21, 0.6, 0.78, 16, 24, 18, 38], gan: [24, 28, 0.8, 0.9, 13, 18, 30, 54] };
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function size() { vw = W.innerWidth; vh = W.innerHeight; STEP = vw <= 600 ? 30 : 0; }
  function reset(p, top) {
    var d = DEPTH[p.z], small = vw <= 600 ? 0.85 : 1, petal = p.k === 'canh' || p.k === 'canhmai' ? 0.8 : 1;
    p.s = rnd(d[0], d[1]) * small * petal;
    p.x = rnd(0, vw - p.s);
    p.y = top ? -p.s - rnd(0, vh * 0.3) : rnd(-p.s, vh);
    p.v = rnd(d[4], d[5]);             // px/giây: rất chậm, lớp gần chậm nhất
    p.a = rnd(d[6], d[7]);             // biên độ đung đưa (px)
    p.w = rnd(0.35, 0.7);              // tần số đung đưa (rad/giây)
    p.ph = rnd(0, 6.28);
    p.r = rnd(0, 360); p.vr = rnd(-24, 24);
    p.el.style.width = p.el.style.height = p.s.toFixed(1) + 'px';
  }
  function build() {
    size();
    var small = vw <= 600, n = small ? 11 : 24, nGan = small ? 2 : 4, nXa = small ? 5 : 10;
    layer = document.createElement('div');
    layer.className = 'bk-hoa'; layer.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) {
      var el = document.createElement('i');
      var z = i < nGan ? 'gan' : i < nGan + nXa ? 'xa' : 'giua';
      var p = { el: el, k: KINDS[i % KINDS.length], z: z };
      el.setAttribute('data-k', p.k);
      el.style.setProperty('--o', rnd(DEPTH[z][2], DEPTH[z][3]).toFixed(2));
      reset(p, false);
      items.push(p);
    }
    // lớp xa vẽ trước, lớp gần vẽ sau cùng (nằm trên)
    ['xa', 'giua', 'gan'].forEach(function (z) { items.forEach(function (p) { if (p.z === z) layer.appendChild(p.el); }); });
    document.body.appendChild(layer);   // sau lớp nền .bk-tone: cùng z-index -1 nên hoa nằm trên nền, dưới nội dung
  }
  var STEP = 0;   // điện thoại: cập nhật 30 lần/giây (hoa rơi 13–28 px/giây nên mắt không thấy khác), nhường khung hình cho cuộn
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
