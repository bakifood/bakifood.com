/* [DEMO] Bảng điều khiển góc phải dưới. KHÔNG cài lên site thật. */
(function () {
  var root = document.documentElement;
  var rm = root.classList.contains('mv-rm');
  var V2 = /index-v2.html$/.test(location.pathname);
  var H = window.bakiHoa || { reason: 'chưa nạp hoa-tet.js' };
  var hoaOn = !H.reason;
  var hoaLabel = hoaOn ? 'Hoa đào, hoa mai: đang bật (bấm để tắt)' : (H.reason === 'tắt bằng tay' ? 'Hoa đang tắt: bật hoa' : 'Hoa đang tắt (' + H.reason + '): bật thử');
  
  var box = document.createElement('div');
  box.className = 'demo-panel';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Bảng điều khiển bản demo hiệu ứng');
  box.innerHTML =
    '<button type="button" class="demo-panel__t" data-a="min" aria-expanded="true">' + (V2 ? 'DEMO bakifood.vn v2 (bản cũ)' : (root.classList.contains('bk-cmp-v33') ? 'ĐANG XEM BẢN v3.3 (để so)' : 'DEMO bakifood.vn v3.4: hoa văn Tết, cành đào, cành mai, hoa rơi dày hơn')) + ' <span>(thu gọn)</span><br><span>' + (V2 ? 'Bản v2 · 18/12/2026' : 'Bản v3.4 theo góp ý CEO · 19/12/2026') + '</span></button>' +
    (V2 ? '' : '<nav class="demo-panel__pages" aria-label="Các trang demo"><a href="index.html"' + (location.pathname.split('/').pop()==="index.html" ? ' aria-current="page"' : '') + '>Trang chủ</a><a href="gioi-thieu.html"' + (location.pathname.split('/').pop()==="gioi-thieu.html" ? ' aria-current="page"' : '') + '>Giới thiệu</a><a href="gia-cong.html"' + (location.pathname.split('/').pop()==="gia-cong.html" ? ' aria-current="page"' : '') + '>Gia công</a><a href="cua-hang.html"' + (location.pathname.split('/').pop()==="cua-hang.html" ? ' aria-current="page"' : '') + '>Cửa hàng</a><a href="danh-muc.html"' + (location.pathname.split('/').pop()==="danh-muc.html" ? ' aria-current="page"' : '') + '>Danh mục Tết</a><a href="san-pham.html"' + (location.pathname.split('/').pop()==="san-pham.html" ? ' aria-current="page"' : '') + '>Sản phẩm</a><a href="blog.html"' + (location.pathname.split('/').pop()==="blog.html" ? ' aria-current="page"' : '') + '>Blog</a><a href="bai-viet.html"' + (location.pathname.split('/').pop()==="bai-viet.html" ? ' aria-current="page"' : '') + '>Bài viết</a><a href="chinh-sach.html"' + (location.pathname.split('/').pop()==="chinh-sach.html" ? ' aria-current="page"' : '') + '>Chính sách</a><a href="lien-he.html"' + (location.pathname.split('/').pop()==="lien-he.html" ? ' aria-current="page"' : '') + '>Liên hệ</a><a href="404.html"' + (location.pathname.split('/').pop()==="404.html" ? ' aria-current="page"' : '') + '>Trang 404</a></nav>') +
    (V2 ? '' : '<button type="button" data-a="cmp" aria-pressed="' + root.classList.contains('bk-cmp-v33') + '">' + (root.classList.contains('bk-cmp-v33') ? 'Đang xem v3.3: về bản v3.4' : 'So với v3.3') + '</button>' + '<button type="button" data-a="hoa" aria-pressed="' + hoaOn + '">' + hoaLabel + '</button>') +
    '<button type="button" data-a="rm" aria-pressed="' + rm + '">' + (rm ? 'Đang giảm chuyển động: bật lại hiệu ứng' : 'Giảm chuyển động') + '</button>' +
    '<button type="button" data-a="replay">Xem lại từ đầu</button>' +
    (V2 ? '<a href="index.html">Xem bản v3 (mới)</a>' : '<a href="index-v2.html">Xem bản v2 (trước góp ý)</a>') +
    '<a href="https://bakifood.vn/" target="_blank" rel="noopener">Mở bakifood.vn hiện tại</a>';
  var css = document.createElement('style');
  css.textContent =
    '.demo-panel{position:fixed;right:16px;bottom:16px;z-index:100000;display:flex;flex-direction:column;gap:6px;width:236px;padding:12px;' +
    'border-radius:12px;background:rgba(28,36,20,.92);color:#fff;font:500 13px/1.35 Nunito,system-ui,sans-serif;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)}' +
    '.demo-panel__t{margin:0 0 4px;font-weight:700}.demo-panel__t span{font-weight:400;opacity:.75;font-size:12px}' +
    '.demo-panel button,.demo-panel a{all:unset;box-sizing:border-box;display:block;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,.1);' +
    'color:#fff;cursor:pointer;text-align:left;font-size:13px}.demo-panel button:hover,.demo-panel a:hover{background:#7fbc41;color:#16260a}' +
    '.demo-panel button:focus-visible,.demo-panel a:focus-visible{outline:2px solid #fe9705;outline-offset:2px}' +
    '.demo-panel [aria-pressed=true]{background:#fe9705;color:#2a1a00}' +
    '.demo-panel.is-min{width:auto}.demo-panel{max-height:calc(100vh - 32px);overflow:auto}' +
    '.demo-panel.is-min>:not(.demo-panel__t){display:none}.demo-panel .demo-panel__t{background:none;padding:0;font-weight:700}' +
    '.demo-panel__pages{display:grid;grid-template-columns:1fr 1fr;gap:4px}.demo-panel__pages a{padding:6px 8px!important;font-size:12px!important}.demo-panel [aria-current=page]{background:#e3c47e;color:#1c2414}' +
    '@media (max-width:549px){.demo-panel{right:8px;bottom:84px;width:190px;padding:8px;font-size:12px}.demo-panel__t span{display:none}}';
  document.head.appendChild(css);
  document.body.appendChild(box);
  if (window.innerWidth < 550) { box.classList.add('is-min'); box.firstChild.setAttribute('aria-expanded', 'false'); }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.a === 'min') { var m = box.classList.toggle('is-min'); b.setAttribute('aria-expanded', String(!m)); return; }
    if (b.dataset.a === 'cmp') {
      try { root.classList.contains('bk-cmp-v33') ? localStorage.removeItem('vn-cmp33') : localStorage.setItem('vn-cmp33', '1'); } catch (err) {}
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (b.dataset.a === 'hoa') {
      try { localStorage.setItem('vn-hoa', hoaOn ? 'off' : 'force'); } catch (err) {}
    }
    if (b.dataset.a === 'rm') {
      try { rm ? localStorage.removeItem('vn-rm') : localStorage.setItem('vn-rm', '1'); } catch (err) {}
    }
    window.scrollTo(0, 0);
    location.reload();
  });
})();
