# Kế hoạch — Bakifood.com

> Người viết: tech-lead (Lê Đức Anh) · 18/12/2026 · Trạng thái: **CEO đồng ý 18/12/2026 ("làm đi")** · Kiến trúc: `02-ky-thuat.md`.
> Trạng thái task ghi một trong: CHƯA, ĐANG, REVIEW, QA, XONG.
> Hạn lên web: **khoảng 15/01/2027** (thứ Sáu). Khả thi nếu 2 điều kiện ở mục "Đường găng" đạt đúng ngày.

## Đường găng (quyết định ngày lên web)

1. **CEO cho phép cài Node.js + pnpm** (C1) trước **21/12**. Chưa có Node thì không task code nào bắt đầu được.
2. **CEO duyệt mockup UI/UX (G1)** trước **28/12**. Mọi task code giao diện (T8 trở đi) chờ mốc này. Mỗi ngày trễ của G1 đẩy ngày lên web lùi khoảng một ngày.
3. CEO làm xong các tài khoản (C2–C4) trước **28/12** để thử form gửi email thật trên staging.

## Việc CEO cần làm (Manager hỏi CEO)

| # | Việc | Để làm gì | Cần trước |
|---|---|---|---|
| C1 | Cho phép cài **Node.js 26 LTS** (26.15.1) và **pnpm 12** vào máy | Build web, chạy script, test, deploy | T1 (21/12) |
| C2 | Tạo tài khoản **Cloudflare** (Free), thêm tên miền bakifood.com, đổi nameserver tại nơi mua bakifood.com sang Cloudflare; tạo widget **Turnstile**; tạo **API Token quyền tối thiểu** theo mục 11.1 của `02` và **tự điền vào `source/.env`** (không dùng `wrangler login`) | Chạy web, staging, form, deploy | T7 (23/12) |
| C3 | Tạo tài khoản **Resend** (Free), cho devops thêm bản ghi xác minh `mail.bakifood.com`; tự tạo khoá "Sending access" và tự dán vào Cloudflare (`wrangler secret put` hoặc dashboard) | Gửi email form | T7 (28/12) |
| C4 | Chỉ định **hộp thư thử** cho staging và người kiểm hộp thư bakerbakingfood@gmail.com | QA F5 | T7 (28/12) |
| C5 | **(Bắt buộc từ khi có trang quản trị)** Đồng ý tạo **repo GitHub riêng tư** dưới tài khoản/tổ chức của CEO và cho đội **push** lên đó | Trang quản trị ghi nội dung vào repo, Workers Builds build từ repo, backup code | T21 |
| C6 | (Tuỳ chọn, không chặn bàn giao) Cấp **GA4** (mã đo) và quyền **Search Console** của bakifood.vn | F14 đo truy cập, lấy thêm URL cũ cho bảng 301 | T15 |
| C7 | Đồng ý **deploy production** và **đổi nameserver bakifood.vn** (Mắt Bão → Cloudflare) | Lên web, 301 | T18, T19 (12–14/01) |
| C8 | Xem danh sách gộp sản phẩm trùng; mượn iPhone / app Zalo / Facebook để kiểm thiết bị thật | F2, F13 | Mốc 3 |
| C9 | **Quyết định về dữ liệu cá nhân và quota email** (mục 10.6, 14 của `02`): (a) thời hạn xoá email yêu cầu trong Gmail; (b) chấp nhận chuyển dữ liệu khách ra nước ngoài qua Resend/Google/Cloudflare và việc tuân thủ Nghị định 13/2023/NĐ-CP (có cần tư vấn pháp lý không); (c) mùa cao điểm có nâng Resend lên gói trả phí (khoảng 20 USD/tháng) nếu chạm trần 80 email/ngày không | Chính sách bảo mật đúng sự thật; không mất yêu cầu mùa Tết | (a), (b) trước T4; (c) khi log có `daily_cap` |
| C10 | **Bảo mật tài khoản:** bật xác thực 2 lớp cho Cloudflare, Resend, Google (Gmail bakerbakingfood@gmail.com, GA4), GitHub, tài khoản nhà đăng ký tên miền; bật **khoá chuyển tên miền** (transfer lock) cho bakifood.com và bakifood.vn | Tránh bị chiếm tài khoản, mất tên miền | Trước T18 |
| C11 | (Sau khi lên web) Quyết định **tắt hosting WordPress cũ** của bakifood.vn và cho xoá bản ghi DNS trỏ về hosting đó | Giảm bề mặt tấn công (WordPress cũ không ai bảo trì), giảm chi phí | Sau T19, khi 301 chạy ổn |
| C12 | **Đồng ý trước một lần:** nội dung lưu từ trang quản trị được **tự deploy production** (hiến chương yêu cầu CEO đồng ý từng lần deploy production; thay đổi code vẫn xin từng lần). Manager ghi quyết định vào `CLAUDE.md` dự án | Lưu xong web tự cập nhật | T21 |
| C13 | (Tuỳ chọn) Thêm lớp Cloudflare Access trước `/admin/` (có thể phải khai báo thẻ thanh toán cho gói Zero Trust Free) | Ẩn trang quản trị khỏi Internet | T23 |
| C14 | Tạo **GitHub App** cho CMS và nối **Workers Builds** với repo (devops hướng dẫn, CEO bấm và tự dán secret); chốt danh sách nhân viên dùng CMS; mỗi người tạo tài khoản GitHub, **bật 2FA**, CEO thêm vào repo quyền Write | Đăng nhập CMS | T22, T26 |

## Quy tắc dự án và cách hiểu cần Manager xác nhận

`CLAUDE.md` dự án ghi: "CEO duyệt bản UI/UX TRƯỚC khi code. Chưa duyệt thì không giao developer." Lời Manager giao: mốc duyệt mockup phải xong trước **mọi task code giao diện**. Kế hoạch này theo cách hiểu của Manager: **Mốc 1 (T1–T7) không có giao diện** (dựng repo, lấy dữ liệu, logo SVG, API form, staging) nên chạy song song với lúc Thiết kế làm mockup. Nếu CEO hiểu là không được giao developer việc gì trước G1, Mốc 1 dời ra sau G1 và ngày lên web lùi khoảng 5 ngày (khoảng 20/01/2027). **Manager hỏi CEO điểm này khi trình kế hoạch.**

## Mốc 0 — Chuẩn bị (18–23/12) · không code

| # | Việc | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|
| M0.1 | CEO duyệt `02-ky-thuat.md`, `03-ke-hoach.md`, 2 ADR | — | CEO | — | CEO đồng ý | CHƯA |
| M0.2 | Soát bảo mật thiết kế (web công khai + dữ liệu cá nhân) theo mục 17 của `02-ky-thuat.md` | — | code-reviewer | opus | Có danh sách phát hiện; tech-lead sửa `02` | XONG (18/12: 2 nghiêm trọng + 11 nên sửa + 8 gợi ý, tech-lead đã sửa `02`, ADR-001, kế hoạch) |
| M0.3 | Mockup UI/UX xem được trên trình duyệt + `04-thiet-ke.md` (font, màu phụ, vị trí Turnstile, nút nổi) | — | ui-ux-designer | opus | Gửi Manager | ĐANG |
| C1–C4 | Việc CEO ở bảng trên | — | CEO | — | | CHƯA |

## Mốc 1 — Nền móng và dữ liệu (21–28/12) · không có giao diện

**CEO xem được:** địa chỉ staging (trang chờ đơn giản), email thử từ form gửi về hộp thư thử (gửi bằng lệnh), logo SVG so với logo gốc (`docs/tmp/logo-check/`), file `danh-sach-san-pham.csv` mở bằng Excel.

| # | Task | File / khu vực | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|---|
| T1 | Dựng repo: Astro 7 + TS strict + Tailwind 4 + `@astrojs/sitemap`, ESLint/Prettier, Vitest, Playwright (trình duyệt trong `node_modules`), `wrangler.jsonc` (assets, `/api/*`, `not_found_handling: "404-page"`, env staging), scripts trong `package.json` theo mục 4 của `02`, `.env.example`, bổ sung `.gitignore` | `source/` gốc | C1, M0.1 | devops-release | sonnet | `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm build`, `pnpm dev` chạy không lỗi; `pnpm wrangler dev` phục vụ được `dist/`; `pnpm-workspace.yaml` có `minimumReleaseAge: 10080` + `onlyBuiltDependencies: [esbuild, sharp, workerd]`; `pnpm check` gồm `pnpm audit --prod` và kiểm `dist/` không có script nội tuyến / `style=` / `on…=`; `lighthouse` là devDependency khoá bản; `astro.config` có `build.inlineStylesheets: 'never'`; `.gitignore` có `.dev.vars*`, `.astro/`, `.wrangler/`, `test-results/`, `playwright-report/`; `wrangler.jsonc` production có `workers_dev: false`, `preview_urls: false`, cron `0 * * * *` | CHƯA |
| T2 | Schema content collections (products, posts, policies, pages) + file dữ liệu mẫu (`site.json`, `categories.json`, `banners.json`, `partners.json`, `certifications.json`) + `lib/text.ts`, `lib/contact.ts`, `lib/products.ts`, `lib/contact-form.ts` + unit test | `src/content.config.ts`, `src/data/`, `src/lib/`, `tests/unit/` | T1 | web-developer | sonnet | Unit test đạt: `normalizeVi("Bánh Dẻo Đậu Xanh")` = `"banh deo dau xanh"`; hotline sinh `0777.333.868` + `tel:0777333868`; toàn bộ ví dụ số điện thoại hợp lệ/không hợp lệ của F5; sản phẩm liên quan luôn ≥ 3. Build lỗi rõ ràng khi file sản phẩm thiếu tên / sai danh mục | CHƯA |
| T3 | Script import một lần từ bakifood.vn (Store API, WP pages, ảnh thu nhỏ 2000px, HTML → Markdown, tách trường, báo cáo trùng) theo mục 8 của `02` | `scripts/import-bakifood-vn.mjs`, `src/content/products/`, `src/assets/products/`, `scripts/data/` | T2 | desktop-developer | opus | Sinh đủ 58 file sản phẩm qua được schema, 58 dòng CSV, 7 chính sách, trang giới thiệu/gia công, `bakifood-vn-urls.txt`; `docs/tmp/import-report.md` liệt kê trường thiếu, ứng viên trùng và mọi thẻ/link đã lọc; repo tăng ≤ 30 MB. **An toàn (8.1 của `02`):** HTML lọc theo danh sách cho phép trước `turndown`; frontmatter ghi bằng `yaml.stringify`; mọi slug khớp `^[a-z0-9-]{1,120}$`; ảnh chỉ từ `https://bakifood.vn/wp-content/uploads/` (kiểm host sau chuyển hướng), ≤ 25 MB, timeout 30s, `limitInputPixels` ~50 MP, không SVG, đã mã hoá lại; Markdown build tắt HTML thô + `rehype-sanitize`; test `content-safety.test.ts` đạt (không `<script`, `<iframe`, `javascript:`, `on…=`) | CHƯA |
| T4 | Biên tập dữ liệu: điền quy cách/thành phần/công dụng/bảo quản từ mô tả, gộp mục trùng (`merged_into`, `oldSlugs`), sửa chính tả tên, chọn 6+ sản phẩm nổi bật, danh mục; 7 chính sách chép nguyên văn + `changes` (bỏ giỏ hàng/tài khoản, sửa hotline; chính sách bảo mật thêm đoạn GA4 và bảng bên nhận dữ liệu + thời hạn theo 10.6 của `02`, theo quyết định C9 của CEO); chữ trang Giới thiệu, Gia công; chọn ảnh đối tác/chứng nhận/thư viện | `src/content/`, `src/data/`, `scripts/data/danh-sach-san-pham.csv` | T3, C9 (a)(b) cho phần chính sách bảo mật | web-developer | opus | `pnpm check` đạt; test `product-list.test.ts` đạt; 7 chính sách không còn các cụm cấm của F8; **Manager duyệt CSV** (CEO xem dòng gộp) | CHƯA |
| T5 | Logo SVG từ PDF gốc (mupdf + svgo), bản màu/trắng/đen cho logo chính, không slogan, icon; favicon, apple-touch-icon, `og-default.jpg`; ảnh so sánh với PNG gốc | `scripts/logo-to-svg.mjs`, `src/assets/brand/`, `public/` | T1 | desktop-developer | sonnet | SVG là vector (không nhúng ảnh raster), test `logo-svg.test.ts` đạt (không script, `foreignObject`, `on…=`, link ngoài), tỉ lệ rộng/cao lệch PNG gốc ≤ 1%, ảnh so sánh trong `docs/tmp/logo-check/`; Manager xem đạt. Không đạt → báo Manager dùng phương án dự phòng (mục 7 của `02`) | CHƯA |
| T6 | Worker `/api/contact` đúng thứ tự 10.3 của `02` (phương thức/byte thật/Content-Type/Origin → kiểm trường + làm sạch → honeypot → Turnstile → rate limit atomic + trần ngày trong D1 → Resend), Cron dọn D1 mỗi giờ, header phản hồi `/api/*`, log chỉ mã kết quả; migration `0001_init.sql` | `worker/`, `tests/unit/worker/` | T2 | web-developer | opus | Test (`@cloudflare/vitest-pool-workers`, mock Turnstile/Resend) đạt: thiếu `Origin` → 403; `OPTIONS` → 405; thân > 10 KB (kể cả `Content-Length` khai sai) → 413; thiếu trường / `consent` ≠ `true` → 400 chỉ có mã lỗi; honeypot → 200 không gọi Resend; **không token Turnstile → 403 và không tạo dòng nào trong D1**; Turnstile sai `hostname`/`action` → 403; production + khoá thử → 500 `config_error`; lần N+1 trong T → 429; **N+5 yêu cầu song song chỉ gọi Resend N lần**; quá `DAILY_SEND_CAP` → 503; D1 lỗi → vẫn gửi, log `ratelimit_unavailable`; IPv6 cùng /64 tính chung; Resend lỗi → 502; email chỉ có `text`, dòng cảnh báo đầu, đúng thứ tự trường, "(không nhập)", tiêu đề ≤ 150 không còn ký tự điều khiển, `reply_to` chỉ khi email hợp lệ, có `Idempotency-Key`; log không chứa dữ liệu form/IP | CHƯA |
| T7 | Staging: tạo D1 (staging + prod), áp migration, xác minh Resend `mail.bakifood.com` (SPF/DKIM/MX + DMARC `p=quarantine` riêng), bản ghi chống giả mạo cho `bakifood.com` (`spf -all`, null MX, DMARC reject), rule WAF rate limit `/api/contact`, Turnstile hostname, đặt `vars`, CEO tự đặt secret, `pnpm deploy:staging` | `wrangler.jsonc`, dashboard Cloudflare/Resend | T1, T6, C2, C3, C4 | devops-release | opus (hạ tầng, DNS, khoá) | Deploy chạy bằng token trong `source/.env` (không `wrangler login`); địa chỉ staging mở được, mọi phản hồi có `X-Robots-Tag: noindex`, CSP ở chế độ Report-Only; form gửi qua staging (Turnstile thật) → hộp thư thử nhận email trong 5 phút; `/abc-xyz` trả 404; Resend mail-tester/Gmail báo SPF, DKIM, DMARC đạt; ghi vào `nhat-ky.md`: địa chỉ staging, số ngày Workers Logs giữ log, số ngày Resend giữ email | CHƯA |

## G1 — CEO DUYỆT MOCKUP UI/UX (mục tiêu ≤ 28/12/2026)

Cổng bắt buộc theo quy tắc dự án. **Chưa qua G1 thì không giao bất kỳ task nào từ T8 trở đi.** Sau khi duyệt, ui-ux-designer chốt `04-thiet-ke.md` (token màu, font, khoảng cách, các khối của từng trang).

## Mốc 2 — Khung giao diện và sản phẩm (28/12–02/01)

**CEO xem được:** staging có header, menu điện thoại, footer, nút nổi Zalo/Gọi, trang Sản phẩm (tìm kiếm, lọc danh mục), trang danh mục, trang chi tiết đủ 58 (sau gộp) sản phẩm, trang 404.

| # | Task | File / khu vực | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|---|
| T8 | Token thiết kế (`@theme`), font tự host (latin + vietnamese), `BaseLayout` (SEO head, canonical `https://bakifood.com`, OG, JSON-LD Organization/LocalBusiness), Header + menu điện thoại (mục Tin tức chỉ hiện khi có bài), Footer, nút nổi Zalo/Gọi, trang 404 (F16) | `src/styles/`, `src/layouts/`, `src/components/`, `src/pages/404.astro` | G1, T2, T5 | web-developer | sonnet | Mọi số liên hệ lấy từ `site.json`; nút nổi không đè phần tử bấm được ở 360/390px; trang thử 134 chữ có dấu chỉ dùng đúng font; `/abc-xyz` trên staging trả 404, có `noindex` | CHƯA |
| T9 | Thẻ sản phẩm, `/san-pham/` (tìm kiếm không dấu, `?q=`, trạng thái "Không tìm thấy sản phẩm" + Zalo/hotline), `/danh-muc/<slug>/` + lựa chọn "Tất cả" | `src/pages/san-pham/index.astro`, `src/pages/danh-muc/`, `src/scripts/search.ts` | T8, T4 | web-developer | sonnet | Số thẻ = số dòng không gộp của CSV; "mochi", "bagel", "banh deo" ra đúng; tắt JS vẫn thấy toàn bộ thẻ và lọc danh mục bằng link | CHƯA |
| T10 | Trang chi tiết: thư viện ảnh + phóng to (`<dialog>`), các trường (ẩn trường trống), nút Đặt qua Zalo / Gọi đặt hàng / Nhắn Facebook / Liên hệ báo giá, ≥ 3 sản phẩm liên quan, breadcrumb, JSON-LD Product | `src/pages/san-pham/[slug].astro`, `src/components/ProductGallery.astro`, `Lightbox` | T9 | web-developer | sonnet | Link đúng `https://zalo.me/0777122468`, `tel:0777333868`, `https://m.me/bakifood.vn`; link ra ngoài có `rel="noopener noreferrer"`; không có giá/giỏ/số lượng; ảnh không méo (lệch tỉ lệ ≤ 1%); JSON-LD tạo bằng `jsonLd()` của `lib/seo.ts`, unit test với tên sản phẩm chứa `</script>` không phá vỡ thẻ script; không script nội tuyến chạy được, lightbox không dùng `innerHTML` | CHƯA |

## Mốc 3 — Đủ trang, form, hiệu ứng, tự kiểm (02/01–09/01), rồi soát code + QA (08–12/01)

**CEO xem được:** toàn bộ website trên staging, gửi form thật về hộp thư thử; CEO đọc nội dung chính sách và trang giới thiệu/gia công.

| # | Task | File / khu vực | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|---|
| T11 | Trang chủ: hero (từ `banners.json`, ảnh LCP ưu tiên), danh mục, ≥ 6 sản phẩm nổi bật, bộ sưu tập theo mùa, khối B2B, chứng nhận/cam kết, đối tác, liên hệ | `src/pages/index.astro`, `src/components/home/` | T8, T9 | web-developer | opus (trang nặng nhất, quyết định LCP) | Đủ khối theo F1 đúng thứ tự mockup; đổi `banners.json` + ảnh thì hero đổi theo (F15.2) | CHƯA |
| T12 | Trang Gia công (nút "Nhận tư vấn" cuộn tới form), Giới thiệu (thư viện ảnh phóng to), Liên hệ (bản đồ lazy), 7 trang chính sách, Tin tức danh sách + chi tiết (3 nút chia sẻ; ẩn khi chưa có bài) | `src/pages/` tương ứng | T8, T4 | web-developer | sonnet | Đủ phần theo F4, F6, F7.2, F8, F9; footer đủ 7 link không 404 | CHƯA |
| T13 | Form liên hệ trên giao diện: kiểm trường tại chỗ, Turnstile nạp trễ, honeypot, các thông báo đúng chữ của F5 (cảm ơn, 429, lỗi gửi giữ nguyên dữ liệu), dòng đồng ý + link bảo mật, `<noscript>` | `src/components/ContactForm.astro`, `src/scripts/form.ts` | T6, T7, T12 | web-developer | sonnet | Trên staging: gửi hợp lệ → hộp thư thử nhận email đúng mẫu; nút Gửi bị khoá khi đang gửi (bấm đúp chỉ ra 1 email); giả lập lỗi mạng / 503 → thông báo lỗi, dữ liệu còn nguyên; 400 hiện câu tiếng Việt từ mã lỗi; widget Turnstile có `action="contact"` | CHƯA |
| T14 | Hiệu ứng: reveal khi cuộn (an toàn khi tắt JS), hover thẻ, View Transitions, chuyển động hero, `prefers-reduced-motion`; tinh chỉnh hiệu năng tới khi đạt ngưỡng F12 trên staging | `src/scripts/reveal.ts`, `src/styles/global.css` | T11, T12 | web-developer | opus (đánh đổi hiệu ứng và hiệu năng) | Lighthouse mobile trên staging, trung vị 3 lần, 4 trang của F12: Performance ≥ 85, A11y ≥ 90, BP ≥ 90, SEO ≥ 95, LCP ≤ 2,5s, CLS ≤ 0,1, TBT ≤ 200ms; DevTools Performance cuộn trang chủ không có tác vụ > 200ms | CHƯA |
| T15 | SEO + đo truy cập: title/description riêng, 1 H1/trang, sitemap (loại 404), `robots.txt`, OG từng trang, alt ảnh; GA4 nạp trễ với đúng 3 sự kiện `click_zalo`, `click_call`, `submit_form`, tắt Signals/quảng cáo; thẻ xác minh Search Console | `src/lib/seo.ts`, `src/scripts/analytics.ts`, `src/pages/robots.txt.ts` | T10–T13 | web-developer | sonnet | Script kiểm không trùng title/description, đúng 1 H1; tìm kiếm chỉ dùng `textContent`/`input.value` (thử `?q=<img src=x onerror=alert(1)>` không chạy gì); gtag khởi tạo từ file `analytics.ts`, không có script nội tuyến (CSP Report-Only trên staging không báo vi phạm); tham số sự kiện không chứa dữ liệu form; khi có `ga4Id`: DebugView thấy 3 sự kiện, GA4 đã tắt Google Signals, liên kết quảng cáo, "Form interactions", thời hạn lưu 2 tháng. Chưa có `ga4Id` thì ghi "việc còn lại", không chặn | CHƯA |
| T16 | Test e2e tự động trích từ `05-kiem-thu.md` (các dòng PW) + script `pnpm lighthouse` chạy 3 lần lấy trung vị trên staging | `tests/e2e/`, `scripts/lighthouse.mjs` | T15 | web-developer | sonnet | `pnpm test:e2e` đạt trên Chromium, Firefox, WebKit; báo cáo Lighthouse lưu `docs/tmp/lighthouse/` | CHƯA |
| T17 | Bảng 301: `build-redirects.mjs` (từ CSV + danh sách URL), Worker `redirect-vn`, `check-redirects.mjs`, sinh thêm `.htaccess` dự phòng | `scripts/`, `redirect-vn/`, `src/data/redirects-vn.json` | T4 | desktop-developer | sonnet | Unit test: mọi URL trong `bakifood-vn-urls.txt` có đích, sản phẩm gộp về sản phẩm giữ lại, URL lạ về trang chủ; chạy `check-redirects` trên `wrangler dev` đạt 100%; `Location` luôn bắt đầu `https://bakifood.com/` (thử host/đường dẫn lạ, `?s=` dài 500 ký tự có ký tự đặc biệt); `.htaccess` sinh ra đã thoát ký tự regex | CHƯA |
| R1 | Soát code + bảo mật (form, Worker, header bảo mật/CSP, khoá) | toàn bộ | T13–T17 | code-reviewer | opus | Không còn lỗi mức chặn | CHƯA |
| Q1 | QA chạy `05-kiem-thu.md` trên staging (trừ nhóm 301/HTTPS tên miền thật); CEO/người chỉ định kiểm thiết bị thật (C8) | — | R1 | qa-tester | sonnet (nâng opus nếu kịch bản phức tạp) | Mọi kịch bản không thuộc nhóm "sau khi lên web" đạt | CHƯA |

Lỗi từ R1/Q1 quay lại developer của task tương ứng. Dự trù 2 vòng sửa trong 08–12/01.

## Mốc 4 — Lên web (12–15/01/2027)

**CEO xem được:** https://bakifood.com chạy thật; bakifood.vn và mọi URL cũ chuyển sang.

| # | Task | File / khu vực | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|---|
| T18 | Production: custom domain `bakifood.com`, 2 Redirect Rule (www, http) thay "Always Use HTTPS", `_headers` bảo mật/CSP, secrets + `vars` production, D1 prod, `pnpm deploy:prod`; ghi phần vận hành thật vào mục 15 của `02` | `wrangler.jsonc`, `public/_headers`, dashboard | Q1 đạt, C7 | devops-release | opus | `http://`, `http://www.`, `https://www.` + đường dẫn bất kỳ → 301 một bước về `https://bakifood.com/...`; form production gửi tới bakerbakingfood@gmail.com (người được chỉ định xác nhận); Lighthouse trên production đạt F12; CSP chế độ chặn, console không lỗi; `*.workers.dev` của production không truy cập được; secret production không phải khoá Turnstile thử; C10 đã xong. HSTS (không preload) hẹn bật sau 2 tuần | CHƯA |
| T19 | bakifood.vn: chép bản ghi DNS sang Cloudflare, CEO đổi nameserver tại Mắt Bão (làm sớm 1–2 ngày), gắn Worker `redirect-vn`, tắt "Always Use HTTPS" trên zone này, chạy `check-redirects.mjs` trên tên miền thật; Search Console "Thay đổi địa chỉ" + gửi sitemap (nếu có C6) | `redirect-vn/`, dashboard | T17, T18, C7 | devops-release | opus | `check-redirects` đạt 100% URL: 301, 1 bước, đích 200; bakifood.vn có `spf -all`, null MX, DMARC reject. Không đổi được nameserver đúng hạn → dùng `.htaccess` dự phòng và báo Manager. Xoá bản ghi trỏ hosting cũ khi CEO quyết (C11) | CHƯA |
| T20 | Dọn `docs/tmp/`, xoá sản phẩm/bài thử, điền mục "Công nghệ" và "Deploy" trong `CLAUDE.md` dự án, cập nhật `README.md` gốc | — | T19 | ops-assistant | haiku | Không còn file thử; tài liệu có link production | CHƯA |

## Mốc 5 — Trang quản trị nội dung (thay đổi phạm vi CEO duyệt 18/12/2026)

Kiến trúc: mục 18 của `02-ky-thuat.md`, ADR-003. **CEO xem được:** `https://bakifood.com/admin/` (staging trước), CEO tự sửa một sản phẩm, vài phút sau thấy trên web.

**Ảnh hưởng tới phần đã có:** không phải làm lại gì. Schema nội dung (T2) và dữ liệu (T4) dùng nguyên; chỉ cần giữ đường dẫn ảnh tương đối và tên trường như mục 5 (đang đúng). Từ khi có Workers Builds, Mốc 4 deploy bằng cách gộp vào `main` thay cho `pnpm deploy:prod` (T18 vẫn làm phần cấu hình tên miền, header).

**Ngày:** em đề xuất **không lùi ngày lên web**. Lên web khoảng 15/01 với cách sửa nội dung bằng file (đội công nghệ sửa giúp, như thiết kế cũ). Trang quản trị bàn giao khoảng **22/01**, vẫn trước Tết. T21, T22 làm song song từ Mốc 3 (devops rảnh). Nếu CEO muốn có trang quản trị **ngay ngày lên web** thì ngày lên web lùi khoảng 4–5 ngày làm việc (khoảng 21/01). Manager hỏi CEO chọn cách nào.

| # | Task | File / khu vực | Phụ thuộc | Ai làm | Model | Xong khi | Trạng thái |
|---|---|---|---|---|---|---|---|
| G2 | Bảng trường CMS (tên mục, nhãn, gợi ý, thứ tự, bắt buộc/chỉ đọc/ẩn) + danh sách màn hình (mục 18.6 của `02`) trong `04-thiet-ke.md`; **CEO duyệt** (thay cho mockup, vì giao diện CMS là của Sveltia) | `docs/04-thiet-ke.md` | ADR-003 được duyệt | ui-ux-designer | opus | CEO duyệt bảng trường | CHƯA |
| T21 | Repo GitHub riêng tư, push `main` + `dev`, quy tắc nhánh (mục 18.3); nối Cloudflare Workers Builds (nhánh `main`, tắt build nhánh khác, lệnh build có `pnpm check`, biến build, email báo lỗi); tắt deploy tay production trong hướng dẫn | GitHub, dashboard Cloudflare | C5, C12, C14, T1 | devops-release | opus (quyền truy cập, CI) | Commit thử vào `main` → production tự cập nhật trong ≤ 5 phút; commit cố tình làm `pnpm check` lỗi → không deploy, web giữ bản cũ, có email báo lỗi; build nhánh `dev` không deploy | CHƯA |
| T22 | Worker `bakifood-cms-auth` (chép `sveltia-cms-auth`, khoá phiên bản), GitHub App quyền tối thiểu (Contents RW, Metadata R, chỉ repo này), `ALLOWED_DOMAINS`, secret do CEO dán | `source/cms-auth/`, GitHub, Cloudflare | C14, T21 | devops-release | opus | Đăng nhập GitHub (có 2FA) từ `/admin/` staging thành công; trang từ host khác xin token bị từ chối; log không có token; code-reviewer đã soát mã chép về | CHƯA |
| T23 | Cấu hình Sveltia CMS: tự host gói `@sveltia/cms` ở `/admin/`, `scripts/write-cms-config.mjs` (production → `main`, staging → `cms-test`), các mục theo bảng 18.5 với nhãn tiếng Việt theo G2, ảnh (WebP 85, ≤ 2000px, ≤ 10 MB, chỉ JPEG/PNG/WebP, đường dẫn tương đối kiểu Astro), slug bỏ dấu, relation danh mục, `pattern` cho số điện thoại, `create/delete: false` cho chính sách; `_headers` cho `/admin/*` (CSP riêng, noindex, no-store); `/admin/` ngoài sitemap; logo/màu Baki | `public/admin/`, `scripts/write-cms-config.mjs`, `scripts/write-headers.mjs` | G2, T22, T4 | web-developer | opus (nhiều phán đoán khớp schema) | Trên staging: tạo 1 sản phẩm có ảnh qua CMS → commit vào `cms-test` đúng định dạng mục 5.1, `pnpm check` + build đạt, sản phẩm hiện đúng; sửa banner, hotline, chính sách, đăng 1 bài qua CMS đều build đạt; ảnh tải lên ra `.webp` ≤ 2000px; CSP `/admin/` không báo vi phạm, trang công khai vẫn CSP cũ | CHƯA |
| T24 | An toàn nội dung từ CMS: test `assets-safety.test.ts` (chỉ ảnh jpg/png/webp ngoài `brand/`), mở rộng `content-safety.test.ts` cho mọi file nhân viên sửa được (kể cả JSON), thông báo lỗi build dễ hiểu (tên file + trường) | `tests/unit/` | T23 | web-developer | sonnet | Thử nhập `<script>`, `javascript:` link, `<img onerror>` vào sản phẩm/tin tức qua CMS staging → build lỗi, không deploy (hoặc bị lọc sạch khi hiển thị); thử tải `.svg`, `.html` → bị chặn | CHƯA |
| R2 | Soát bảo mật CMS: GitHub App, `cms-auth`, CSP `/admin/`, Workers Builds, quyền collaborator | — | T21–T24 | code-reviewer | opus | Không còn lỗi mức chặn | CHƯA |
| Q2 | QA theo kịch bản CMS (product-analyst bổ sung tiêu chí vào `01`, QA bổ sung `05`) trên staging, gồm đo thời gian "lưu → hiện trên web" | — | R2 | qa-tester | sonnet | Mọi kịch bản CMS đạt | CHƯA |
| T25 | Bật CMS production (`branch: main`), CEO thử sửa một mục thật; (nếu C13) Cloudflare Access cho `/admin/` | Cloudflare | Q2, T19 | devops-release | sonnet | CEO sửa được và thấy trên bakifood.com | CHƯA |
| T26 | Hướng dẫn sử dụng 1–2 trang tiếng Việt có ảnh chụp (đăng nhập, thêm/sửa/ẩn sản phẩm, đổi banner, đổi hotline, đăng tin, khi web không đổi thì làm gì) + buổi hướng dẫn 30 phút cho nhân viên; hỗ trợ tạo tài khoản GitHub + 2FA | `docs/huong-dan-quan-tri.md` | T25, C14 | ui-ux-designer (soạn) + devops-release (buổi hướng dẫn) | sonnet | Một nhân viên chưa dùng bao giờ tự thêm được 1 sản phẩm theo hướng dẫn | CHƯA |

**Ước lượng thêm:** 6 task (T21–T26) + G2 + R2 + Q2. Khoảng 4–5 ngày làm việc của developer/devops, cộng 1–2 ngày soát + QA. Phía CEO: C5, C12, C14 (khoảng 1 giờ thao tác, có devops hướng dẫn), mỗi nhân viên khoảng 15 phút tạo tài khoản GitHub + 2FA.

## Tóm tắt lịch

| Ngày | Việc |
|---|---|
| 18–23/12 | CEO duyệt kế hoạch, cài Node, tạo tài khoản; soát bảo mật thiết kế; mockup |
| 21–28/12 | Mốc 1 (T1–T7) song song với mockup |
| ≤ 28/12 | **G1 — CEO duyệt mockup** |
| 28/12–02/01 | Mốc 2 (T8–T10) |
| 02–09/01 | Mốc 3 (T11–T17); song song: G2 (bảng trường CMS), T21, T22 |
| 08–12/01 | Soát code, QA, sửa lỗi, kiểm thiết bị thật |
| 12–15/01 | Mốc 4: production, chuyển hướng bakifood.vn |
| 13–22/01 | Mốc 5: T23, T24, R2, Q2, T25, T26 → trang quản trị bàn giao khoảng 22/01 |

**Tổng:** 26 task code/vận hành (T1–T26) + 4 bước soát/kiểm (R1, Q1, R2, Q2), 5 mốc (+ Mốc 0 chuẩn bị, cổng G1 và G2). Nghỉ Tết Dương lịch 01/01 đã tính.
