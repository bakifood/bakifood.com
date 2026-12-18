# Kỹ thuật — Bakifood.com

> Người viết: tech-lead (Lê Đức Anh) · 18/12/2026 · Trạng thái: **CEO đồng ý 18/12/2026 ("làm đi")** (đã sửa theo soát bảo mật thiết kế của code-reviewer: N1, N2, S1–S11, G1–G8) · Dựa trên `01-yeu-cau.md` (CEO duyệt 18/12/2026).
> Quyết định quan trọng: `adr/001-host-cloudflare-workers-form.md`, `adr/002-chuyen-huong-bakifood-vn.md`, `adr/003-trang-quan-tri-sveltia-cms.md` (thêm trang quản trị, mục 18).

## 1. Tóm tắt

Website **tĩnh** dựng bằng **Astro 7**, nội dung (sản phẩm, danh mục, banner, liên hệ, chính sách, bài viết) là file Markdown/JSON trong repo. Build ra HTML/CSS/ảnh tối ưu, đưa lên **Cloudflare Workers (static assets)** ở `bakifood.com`. Cùng Worker đó có một API nhỏ `POST /api/contact` nhận form, kiểm **Turnstile** + honeypot, giới hạn tần suất bằng **D1**, gửi email qua **Resend** về `bakerbakingfood@gmail.com`. Một Worker thứ hai rất nhỏ chạy ở `bakifood.vn` để chuyển hướng 301 từng URL cũ sang URL mới.

Không có máy chủ riêng, không có database nội dung. Sửa nội dung = sửa file, build, deploy. **Trang quản trị** (thay đổi phạm vi 18/12/2026) là Sveltia CMS tại `/admin/`: CEO và nhân viên sửa nội dung qua form, CMS ghi file vào repo GitHub riêng tư, Cloudflare Workers Builds tự build + deploy (mục 18).

```
Trình duyệt ──► bakifood.com (Cloudflare)
                 ├─ file tĩnh (HTML, CSS, JS nhỏ, ảnh AVIF/WebP)   ← không tính lượt Worker
                 └─ /api/contact ─► [WAF: 5 yêu cầu/10s/IP] ─► Worker "bakifood-com" (+ Cron mỗi giờ dọn D1)
                                     ├─ Turnstile siteverify (Cloudflare)
                                     ├─ D1: đếm lượt gửi theo IP băm (10 lần / 10 phút) + trần 80 email/ngày
                                     └─ Resend API ─► bakerbakingfood@gmail.com
Trình duyệt ──► bakifood.vn/* ─► Worker "bakifood-vn-redirect" ─► 301 ─► bakifood.com/<trang tương ứng>/
```

## 2. Công nghệ và phiên bản

Phiên bản kiểm tra trên npm registry / nodejs.org ngày 18/12/2026. Khi dựng repo (task T1) lấy bản mới nhất cùng major và khoá trong `pnpm-lock.yaml`.

| Thành phần | Chọn | Phiên bản | Ghi chú |
|---|---|---|---|
| Runtime build | Node.js LTS | 26.15.1 ("Lithium") | **Chưa có trên máy, cần CEO cho phép cài** (mục 3) |
| Quản lý gói | pnpm | 12.29.0 | Cài kèm Node (mục 3). Node 25+ không còn corepack |
| Framework web | Astro (xuất tĩnh, `output: 'static'`) | 7.5.x | Cần Node ≥ 22.23 |
| CSS | Tailwind CSS qua `@tailwindcss/vite` | 4.3.x | Token màu/font lấy từ `04-thiet-ke.md` |
| Ảnh | `astro:assets` (`<Picture>`, sharp) | đi kèm Astro | AVIF + WebP, nhiều kích thước, lazy load |
| Sitemap | `@astrojs/sitemap` | mới nhất | |
| Nội dung | Astro Content Collections (Markdown + frontmatter, JSON) | | Schema kiểm bằng zod của Astro, sai là build lỗi |
| Hiệu ứng | CSS (transition, keyframes, View Transitions giữa trang) + 1 script IntersectionObserver tự viết (< 1 KB) | | Không dùng thư viện. Chỉ khi mockup bắt buộc hiệu ứng CSS không làm được mới thêm `motion` (chỉ hàm `animate`/`inView`) và ghi ADR |
| Hosting + API | Cloudflare Workers (static assets + Worker TypeScript) | wrangler 4.176.x (devDependency) | Gói Free |
| Giới hạn tần suất | Cloudflare D1 (SQLite) | | Binding rate-limit của Workers chỉ có chu kỳ 10s/60s và đếm gần đúng, không khớp yêu cầu "10 lần / 10 phút" (mục 10.1) |
| Chống spam | Cloudflare Turnstile + ô honeypot ẩn | | Miễn phí |
| Gửi email | Resend (gọi thẳng REST API bằng `fetch`, không cần SDK) | | Mặc định công ty. Khoá chỉ có quyền gửi trên domain của dự án |
| Logo SVG | `mupdf` (MuPDF.js, WASM) trong script dựng một lần | 1.28.x (devDependency) | Không phải cài phần mềm vào máy (mục 7) |
| Chuyển HTML cũ → Markdown | `turndown` + bộ lọc HTML theo danh sách cho phép (`sanitize-html`) + `yaml` (ghi frontmatter) trong script import một lần; `rehype-sanitize` khi build Markdown | mới nhất (devDependency) | Mục 8.1 |
| Lint / format | ESLint + Prettier (+ `prettier-plugin-astro`) | | |
| Test | Vitest (hàm thuần + Worker với `@cloudflare/vitest-pool-workers`), Playwright (e2e) | | Trình duyệt Playwright tải vào `node_modules` (`PLAYWRIGHT_BROWSERS_PATH=0`), không rải ra ổ C |
| Đo hiệu năng | Lighthouse CLI (devDependency khoá phiên bản, dùng Chromium của Playwright) hoặc PageSpeed Insights trên staging | | |
| Analytics | Google Analytics 4 (gtag, tải sau khi trang load xong) + Google Search Console | | CEO cung cấp mã đo GA4 |

Không lệch mặc định công ty (Astro + Cloudflare + Resend). Các lựa chọn chi tiết ghi trong 2 ADR.

## 3. Công cụ cần CEO cho phép cài vào máy

| Công cụ | Phiên bản | Để làm gì | Cách cài |
|---|---|---|---|
| **Node.js** | 26 LTS (26.15.1 hoặc bản vá mới hơn của 26.x) | Chạy Astro, build web, chạy script import dữ liệu, xuất logo SVG, test, deploy | `winget install OpenJS.NodeJS.LTS` hoặc file MSI từ nodejs.org |
| **pnpm** | 12.x | Quản lý thư viện của dự án | `npm install -g pnpm@12` (sau khi có Node) |

Chỉ hai thứ trên. **Không cần** Python, Inkscape, ImageMagick hay Cloudflare CLI cài toàn máy: wrangler, sharp, mupdf, Playwright đều là thư viện trong thư mục dự án.

Ghi chú: pnpm để kho gói chung ở thư mục cache mặc định của nó (ổ C, `%LOCALAPPDATA%\pnpm`). Ổ D còn 234 GB. Dự án ước tính chiếm khoảng 1 GB (node_modules + Chromium Playwright + cache ảnh).

## 4. Cấu trúc thư mục `source/`

```
source/
├─ package.json            # scripts: dev, build, preview, lint, format, test, test:e2e, check, lighthouse,
│                          #          import:vn, logo:svg, redirects:build, redirects:check, deploy:staging, deploy:prod
├─ pnpm-lock.yaml
├─ astro.config.mjs        # site: https://bakifood.com, trailingSlash: 'always', output: 'static', sitemap
├─ tsconfig.json           # strict
├─ wrangler.jsonc          # Worker "bakifood-com": main=worker/index.ts, assets=dist (not_found_handling: "404-page"),
│                          #   run_worker_first=["/api/*"], D1, observability, env.staging
├─ .env.example            # tên biến, không có giá trị thật
├─ public/                 # file chép nguyên: favicon.svg, favicon-32.png, apple-touch-icon.png, og-default.jpg, _headers
├─ scripts/                # script chạy một lần / công cụ (Node .mjs)
│  ├─ import-bakifood-vn.mjs     # lấy sản phẩm, danh mục, trang, ảnh từ bakifood.vn
│  ├─ logo-to-svg.mjs            # PDF logo gốc → SVG + favicon + ảnh OG mặc định
│  ├─ build-redirects.mjs        # sinh bảng chuyển hướng bakifood.vn → bakifood.com
│  ├─ write-headers.mjs          # sau build: ghi dist/_headers theo môi trường (mục 12)
│  ├─ check-redirects.mjs        # kiểm từng URL cũ: 301, 1 bước, đích trả 200
│  └─ data/
│     ├─ bakifood-vn-urls.txt    # ảnh chụp danh sách URL cũ từ sitemap (commit vào git)
│     └─ danh-sach-san-pham.csv  # DANH SÁCH SẢN PHẨM CHỐT (F2, F14) — xem mục 5.0
├─ src/
│  ├─ content.config.ts    # schema các collection
│  ├─ content/
│  │  ├─ products/<slug>.md      # MỖI SẢN PHẨM MỘT FILE (frontmatter + mô tả)
│  │  ├─ posts/<slug>.md         # bài tin tức (0–3 bài)
│  │  ├─ policies/<slug>.md      # 7 trang chính sách
│  │  └─ pages/gioi-thieu.md, gia-cong.md   # chữ dài của 2 trang này
│  ├─ data/
│  │  ├─ site.json         # hotline, Zalo, email, địa chỉ, giờ làm, mạng xã hội, pháp nhân, MST, GA4, BCT
│  │  ├─ categories.json   # danh mục
│  │  ├─ banners.json      # hero trang chủ + khối bộ sưu tập theo mùa
│  │  ├─ partners.json     # logo đối tác
│  │  ├─ certifications.json
│  │  └─ redirects-vn.json # SINH TỰ ĐỘNG bởi build-redirects.mjs, không sửa tay
│  ├─ assets/              # ảnh qua bộ tối ưu của Astro
│  │  ├─ brand/            # logo SVG (sinh từ docs/brand/)
│  │  ├─ products/         # <slug>-1.jpg, <slug>-2.jpg …
│  │  ├─ banners/, partners/, certifications/, about/, posts/
│  ├─ lib/                 # hàm thuần, có unit test
│  │  ├─ text.ts           # normalizeVi (bỏ dấu, đ→d, chữ thường), slugify
│  │  ├─ contact.ts        # định dạng hotline hiển thị / link tel, link Zalo, Messenger
│  │  ├─ products.ts       # lọc theo danh mục, sản phẩm liên quan (≥ 3), nổi bật
│  │  ├─ seo.ts            # title/description/canonical/OG, JSON-LD
│  │  └─ contact-form.ts   # luật kiểm tra trường form, DÙNG CHUNG cho trình duyệt và Worker
│  ├─ layouts/BaseLayout.astro
│  ├─ components/          # Header, MobileMenu, Footer, FloatingContact, ProductCard, ProductGallery,
│  │                       # ContactForm, Lightbox, SearchBox, Breadcrumbs, SectionReveal …
│  ├─ scripts/             # JS chạy ở trình duyệt: reveal.ts, search.ts, form.ts, analytics.ts, lightbox.ts
│  ├─ styles/global.css    # Tailwind + @theme (màu, font) + hiệu ứng + prefers-reduced-motion
│  └─ pages/
│     ├─ index.astro                    # /
│     ├─ san-pham/index.astro           # /san-pham/  (tất cả + tìm kiếm)
│     ├─ san-pham/[slug].astro          # /san-pham/<slug>/
│     ├─ danh-muc/[slug].astro          # /danh-muc/<slug>/
│     ├─ gia-cong-san-xuat.astro        # /gia-cong-san-xuat/
│     ├─ gioi-thieu.astro, lien-he.astro
│     ├─ tin-tuc/index.astro, tin-tuc/[slug].astro   # chỉ sinh khi có bài
│     ├─ chinh-sach/[slug].astro        # /chinh-sach/<slug>/
│     ├─ robots.txt.ts                  # staging: Disallow all
│     └─ 404.astro
├─ worker/                 # Worker của bakifood.com
│  ├─ index.ts             # /api/contact → contact.ts; còn lại → env.ASSETS.fetch(request)
│  ├─ contact.ts
│  ├─ ratelimit.ts
│  ├─ email.ts             # dựng nội dung email + gọi Resend
│  └─ migrations/0001_init.sql    # bảng contact_rate, daily_send (10.1)
├─ redirect-vn/            # Worker riêng cho bakifood.vn
│  ├─ index.ts             # tra src/data/redirects-vn.json, trả 301
│  └─ wrangler.jsonc
├─ cms-auth/               # Worker "bakifood-cms-auth": sveltia-cms-auth chép về, khoá phiên bản (mục 18)
├─ (public/admin/)         # index.html của CMS; sveltia-cms.js + config.yml sinh lúc build (scripts/write-cms-config.mjs)
└─ tests/
   ├─ unit/                # Vitest: lib/*, worker/*
   └─ e2e/                 # Playwright: kịch bản tự động trích từ 05-kiem-thu.md
```

`.gitignore` của dự án cần thêm (task T1): `.astro/`, `.wrangler/`, `.dev.vars*`, `test-results/`, `playwright-report/`, `lighthouse/`.

## 5. Mô hình dữ liệu (nội dung dạng file, F15)

### 5.0 Danh sách sản phẩm chốt — `source/scripts/data/danh-sach-san-pham.csv`

Đây là "danh sách chuẩn để đối chiếu" của F2 và là nguồn của bảng 301 (F14). CSV UTF-8 có BOM (mở thẳng bằng Excel được), mỗi dòng một sản phẩm của bakifood.vn:

| Cột | Ý nghĩa | Ví dụ |
|---|---|---|
| `old_url` | Đường dẫn cũ trên bakifood.vn | `https://bakifood.vn/banh-cookies-bo-hat-dieu-baki-foods/` |
| `old_name` | Tên trên web cũ (nguyên văn) | `Bánh Cookies Bơ Hạt Điều Baki Foods` |
| `name` | Tên dùng trên web mới (đã sửa chính tả) | |
| `slug` | Slug trên web mới → `/san-pham/<slug>/` | `banh-cookies-bo-hat-dieu-baki-foods` |
| `categories` | Slug danh mục, nhiều cái cách nhau bằng `\|` | `banh-quy-keo-healthy` |
| `seasonal` | Cờ "Theo mùa": trống, `tet` hoặc `trung-thu` | |
| `merged_into` | Trống, hoặc slug sản phẩm giữ lại nếu dòng này là mục trùng đã gộp | `bagel-chips-bo-toi-baki-foods` |
| `note` | Ghi chú (lý do gộp, nghi vấn cần CEO xem) | |

- Script import (T3) sinh bản đầu, task biên tập (T4) điền cột gộp/sửa tên, **Manager duyệt** (gửi CEO xem các dòng gộp). Số sản phẩm chuẩn = số dòng có `merged_into` trống.
- Ai dùng: `build-redirects.mjs` (bảng 301), test `tests/unit/product-list.test.ts` (mỗi dòng không gộp có đúng một file `src/content/products/<slug>.md`, danh mục và cờ mùa khớp với frontmatter), test e2e F2 (đếm thẻ, đếm theo danh mục).
- Sản phẩm **mới** thêm sau này (không có trên web cũ) không bắt buộc thêm dòng vào file này: chỉ cần file `.md` (F15.1). Test chỉ kiểm chiều "dòng trong danh sách → phải có file".

### 5.1 Sản phẩm — `src/content/products/<slug>.md`

Tên file = slug = đường dẫn `/san-pham/<slug>/`. Slug giữ nguyên slug trên bakifood.vn (đã không dấu) để chuyển hướng đơn giản, trừ khi slug cũ sai chính tả (ví dụ `bagel-chips-pho-mai-baki-fo`) thì sửa và ghi slug cũ vào `oldSlugs`.

```yaml
---
name: "Bánh Cookies Bơ Hạt Điều Baki Foods"   # bắt buộc
subtitle: "Bánh quy bơ giòn tan"              # tuỳ chọn
categories: ["banh-quy-keo-healthy"]          # bắt buộc, ≥ 1, phải có trong categories.json
images:                                        # bắt buộc, ≥ 1; ảnh đầu là ảnh chính
  - src: "../../assets/products/banh-cookies-bo-hat-dieu-baki-foods-1.jpg"
    alt: "Hộp bánh cookies bơ hạt điều Baki Foods"
spec: "Hộp 300g"                               # quy cách / khối lượng, tuỳ chọn — trống thì ẩn hẳn dòng (F3.1)
ingredients: "Bột mì, bơ, hạt điều, …"         # thành phần, tuỳ chọn — trống thì ẩn hẳn khối
benefits: "…"                                  # công dụng, tuỳ chọn
storage: "…"                                   # bảo quản, tuỳ chọn
seasonal: null                                 # null | "tet" | "trung-thu" → nhãn "Theo mùa"
featured: false                                # hiện ở trang chủ
order: 100                                     # số nhỏ hiện trước
related: []                                    # tuỳ chọn, slug; trống thì tự lấy cùng danh mục, đủ ≥ 3
oldSlugs: []                                   # slug cũ trên bakifood.vn (khi đổi slug hoặc gộp mục trùng)
seoDescription: ""                             # tuỳ chọn; trống thì lấy 155 ký tự đầu mô tả
draft: false
---
Mô tả sản phẩm (Markdown).
```

Thêm sản phẩm mới = thêm một file `.md` + ảnh. Trang danh sách, danh mục, chi tiết, sitemap tự sinh (F15.1).

### 5.2 Dữ liệu chung — `src/data/*.json`

- `site.json`: **mỗi giá trị chỉ ghi một lần** (F15.3). Ví dụ `"hotline": "0777333868"`; hàm trong `lib/contact.ts` sinh dạng hiển thị `0777.333.868` và link `tel:0777333868`. Tương tự `"zalo": "0777122468"` → `https://zalo.me/0777122468`. Các khoá: `brandName, legalName, taxId, slogan, hotline, zalo, email, address, mapEmbedUrl, mapLink, workingHours, facebook, messenger, instagram, bctUrl, ga4Id, gscVerification`. Nút "Nhắn Facebook" dùng `messenger` = `https://m.me/bakifood.vn`; nếu lúc kiểm trên điện thoại thật link này không mở được fanpage thì đổi giá trị thành `https://www.facebook.com/bakifood.vn` và ghi lại ở đây (F3).
- `categories.json`: `[{ slug, name, description, image, order }]`. 5 danh mục giữ slug cũ: `banh-quy-keo-healthy`, `hat-dinh-duong-tra`, `banh-trung-thu`, `bst-set-qua-tet`, `san-pham-banh-keo-tet`.
- `banners.json`: `{ hero: { title, subtitle, image, imageAlt, ctaPrimary:{label,href}, ctaSecondary:{label,href} }, seasonal: { title, description, image, imageAlt, categorySlug, ctaLabel } }`. Đổi Tết sang Trung Thu = sửa file này + thay ảnh (F15.2).
- `partners.json`: `[{ name, logo }]`. `certifications.json`: `[{ name, image, description }]`.

### 5.3 Chính sách, bài viết, trang chữ dài

- `policies/<slug>.md`: `{ title, order, updated, sourceUrl, changes: [{ type: "bỏ" | "sửa", before, after, reason }] }`. Thân file là bản chép nguyên văn từ web cũ; `changes` là danh sách đoạn đã bỏ/sửa để đối chiếu (F8), không hiện ra trang. Slug: `thanh-toan`, `doi-tra-hoan-tien`, `kiem-hang`, `huong-dan-mua-hang`, `dieu-khoan`, `giao-hang`, `bao-mat`.
- `posts/<slug>.md`: `{ title, date, cover, coverAlt, excerpt, draft }`. Không có bài nào `draft: false` thì không sinh `/tin-tuc/` và menu ẩn mục Tin tức (F9).
- `pages/gioi-thieu.md`, `pages/gia-cong.md`: chữ dài; các khối có cấu trúc (dịch vụ, 4 bước, ảnh thư viện) để trong frontmatter của chính file đó. Chi tiết khối theo mockup.

## 6. Trang và hành vi chính

| Đường dẫn | Nguồn dữ liệu | Ghi chú |
|---|---|---|
| `/` | banners, categories, products (featured), partners, certifications | Ảnh hero `loading="eager" fetchpriority="high"`, mọi ảnh khác lazy |
| `/san-pham/` | products | Lọc danh mục bằng link sang `/danh-muc/<slug>/` (chạy không cần JS). Ô tìm kiếm lọc ngay trên trang bằng JS: so `normalizeVi(query)` với `data-search` của từng thẻ (tên đã bỏ dấu), chỉ ẩn/hiện thẻ có sẵn. Hỗ trợ `?q=`. Từ khoá chỉ đọc qua `input.value`/`URLSearchParams` và chỉ ghi ra trang bằng `textContent`, không bao giờ dùng `innerHTML`. Không khớp: "Không tìm thấy sản phẩm" + nút Zalo/Gọi. 58 sản phẩm nên không cần thư viện tìm kiếm |
| `/danh-muc/<slug>/` | products, categories | |
| `/san-pham/<slug>/` | product | Thư viện ảnh + phóng to (`<dialog>` gốc), nút Đặt qua Zalo / Gọi đặt hàng / Nhắn Facebook / Liên hệ báo giá (Zalo). Không giá, không giỏ. JSON-LD `Product` (không có `offers`) + `BreadcrumbList` |
| `/gia-cong-san-xuat/` | pages/gia-cong, partners, certifications | Nút "Nhận tư vấn" cuộn tới `#form-tu-van` (CSS `scroll-behavior: smooth`, tắt khi reduced-motion) |
| `/gioi-thieu/`, `/lien-he/` | pages/gioi-thieu, site | Bản đồ Google Maps iframe `loading="lazy"` chỉ ở trang Liên hệ |
| `/chinh-sach/<slug>/`, `/tin-tuc/…` | policies, posts | Bài viết có 3 nút chia sẻ: Facebook (sharer), Zalo (zalo.me/share), Sao chép link (Clipboard API, báo "Đã sao chép") |
| `404` (F16) | site | `src/pages/404.astro` → `dist/404.html`. `wrangler.jsonc` đặt `assets.not_found_handling: "404-page"` nên mọi đường dẫn không có file trả **mã 404** kèm trang này (không 200, không chuyển hướng). Có header/footer/logo, câu báo, nút "Về trang chủ", "Xem sản phẩm", nút Zalo/Gọi, `<meta name="robots" content="noindex">`, loại khỏi sitemap (`filter` của `@astrojs/sitemap`). Worker chỉ chạy cho `/api/*` nên không can thiệp |

**Chung mọi trang:** Header (logo không slogan, menu; điện thoại dùng nút menu mở danh sách), Footer (pháp nhân, MST, địa chỉ, hotline, email, MXH, 7 chính sách, dấu BCT, slogan), nút nổi Zalo + Gọi (đặt chừa lề dưới để không che nội dung, F7.1). Mỗi trang một H1, title/description riêng, canonical `https://bakifood.com/...` có dấu `/` cuối, Open Graph (ảnh sản phẩm hoặc `og-default.jpg` có logo).

**Địa chỉ chuẩn:** `https://bakifood.com` (không www), `site` trong `astro.config.mjs`. Thẻ canonical, Open Graph `og:url`, sitemap đều dùng địa chỉ này. Bản staging cũng để canonical trỏ về `https://bakifood.com/...` và có `noindex`.

**Analytics (F14):** chỉ nạp khi `site.json` có `ga4Id` và đang build production. gtag nạp sau sự kiện `load` + `requestIdleCallback` để không ảnh hưởng LCP/TBT. Đúng **3 sự kiện**: `click_zalo` (mọi link Zalo, kể cả "Liên hệ báo giá"), `click_call` (mọi link `tel:`), `submit_form` (khi API trả thành công). Gắn bằng thuộc tính `data-track="click_zalo|click_call"` trên link, một script nghe chung; tham số sự kiện chỉ có vị trí nút (`location: header|floating|product|footer|contact|404`), **không** gửi tên/số điện thoại/nội dung form. Cấu hình gtag `allow_google_signals: false`, `allow_ad_personalization_signals: false`; trong GA4 tắt Google Signals, không liên kết Google Ads, tắt "Form interactions" của Enhanced Measurement (GA4 không tự ghi tương tác form), đặt thời hạn lưu dữ liệu 2 tháng. gtag khởi tạo trong file `scripts/analytics.ts`, không dán đoạn mã nội tuyến của Google (CSP, mục 12). Không có thanh đồng ý cookie (mặc định (a), CEO xác nhận). Chính sách bảo mật thêm một đoạn ngắn về GA4. Chưa có `ga4Id` thì web vẫn chạy bình thường, không chặn bàn giao.

## 7. Logo SVG (F10)

File gốc chỉ có AI/EPS/PDF/PNG. Cách làm (task T5, không cần cài phần mềm):
1. `scripts/logo-to-svg.mjs` mở 3 file PDF vector (`docs/brand/*/PDF logo Baki - *.pdf`) bằng `mupdf` (WASM, thư viện npm), xuất trang thành SVG, cắt sát khung (viewBox theo bounding box), tối ưu bằng `svgo`.
2. Sinh bản trắng và đen từ bản màu bằng cách thay `fill` (logo một màu cho từng biến thể; nếu logo có nhiều màu thì đối chiếu với PNG đen/trắng gốc).
3. Kiểm tra: render SVG bằng Playwright ở cùng kích thước với PNG gốc, so khác biệt điểm ảnh (sai lệch nhỏ chỉ ở mép khử răng cưa). Ghi ảnh so sánh vào `docs/tmp/logo-check/` để Manager/CEO nhìn.
4. **SVG sạch:** test `tests/unit/logo-svg.test.ts` lỗi nếu file SVG có `<script`, `<foreignObject`, thuộc tính `on…=`, `href`/`xlink:href` trỏ ra ngoài, hay `<image>` nhúng ảnh raster. Logo nhúng vào trang bằng `<img src="…svg">` (hoặc `astro:assets`), không chèn mã SVG nội tuyến.
5. Từ icon: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` (180px), `og-default.jpg` (1200×630, logo trên nền trắng/màu chính).

**Phương án dự phòng** nếu SVG xuất ra lỗi (chữ thành ảnh, mất nét): nhờ người thiết kế logo xuất SVG từ Illustrator (CEO hỏi giúp). Cuối cùng mới tính cài Inkscape 1.4.4 (cần CEO cho phép).

## 8. Lấy nội dung và ảnh từ bakifood.vn (một lần)

Đã kiểm 18/12/2026: bakifood.vn mở công khai WooCommerce Store API, `GET /wp-json/wc/store/v1/products?per_page=100` trả đủ **58 sản phẩm** (tên, slug, mô tả HTML, ảnh, danh mục), `/wp-json/wc/store/v1/products/categories` trả 5 danh mục (6 / 1 / 21 / 15 / 15). Ảnh chính là bản `-scaled.jpg` (khoảng 2560px). URL sản phẩm và danh mục cũ nằm ngay gốc (`https://bakifood.vn/<slug>/`). Sitemap Rank Math: `page-sitemap.xml`, `post-sitemap.xml`, `product-sitemap.xml`, `category-sitemap.xml`.

`scripts/import-bakifood-vn.mjs` (chạy một lần):
1. Lấy sản phẩm + danh mục qua Store API; lấy trang Giới thiệu, Gia công (`/bakerbaking/`), trang chủ, 7 chính sách qua `/wp-json/wp/v2/pages?slug=…` (hoặc HTML nếu API trang bị chặn).
2. Mô tả HTML → **lọc theo danh sách cho phép (8.1)** → Markdown bằng `turndown`. Bỏ `div` lồng nhau; bỏ ảnh nhúng trong mô tả nhưng gom ảnh đó (bỏ hậu tố `-300x200` để lấy bản gốc) vào `images` làm ảnh phụ.
3. Tách thử các mục "Thành phần", "Quy cách/Khối lượng/Trọng lượng", "Công dụng", "Bảo quản" theo tiêu đề trong mô tả. Không tách được thì để trống và ghi vào báo cáo.
4. Tải ảnh theo luật 8.1, **thu nhỏ còn cạnh dài tối đa 2000px, mã hoá lại thành JPEG chất lượng 82** bằng sharp rồi mới lưu vào `src/assets/products/` (repo khoảng 15–25 MB). Ảnh trang chủ/giới thiệu/gia công (đối tác, chứng nhận, thư viện) tải vào `docs/tmp/import/pages/<trang>/` theo cùng luật để developer chọn.
5. Ghi `scripts/data/bakifood-vn-urls.txt` (toàn bộ URL từ 4 sitemap + 5 danh mục + các URL khảo sát ở mục 0 của `01-yeu-cau.md`), bản đầu của `scripts/data/danh-sach-san-pham.csv` (mục 5.0, cột `merged_into` để trống, cột `note` ghi **ứng viên trùng**) và `docs/tmp/import-report.md`: sản phẩm thiếu trường, ứng viên trùng (so tên đã chuẩn hoá và so mô tả, ví dụ 2 mục "Bagel Chips Bơ Tỏi…"), tên lỗi chính tả (ví dụ "Baki Fô"), mọi thẻ/thuộc tính/link đã bị lọc bỏ.
6. Gọi API với User-Agent chung, nghỉ 300ms giữa các lần tải ảnh, không đăng nhập.

### 8.1 Dữ liệu từ bakifood.vn là dữ liệu không tin cậy

Web cũ là WordPress của bên thứ ba, có thể đã bị chèn mã. Script chỉ đọc dữ liệu, không chạy gì trong đó, và:
- **HTML:** lọc trước khi đưa vào `turndown`, chỉ giữ thẻ `p, h2, h3, h4, ul, ol, li, strong, em, a, img, br`; bỏ mọi thuộc tính trừ `href` (của `a`), `src`, `alt` (của `img`). Link chỉ nhận `http:`, `https:`, `tel:`, `mailto:`; còn lại bỏ link, giữ chữ.
- **Markdown khi build:** tắt HTML thô trong Markdown của Astro (cấu hình remark/rehype bỏ node `html`) và thêm `rehype-sanitize`. Test `tests/unit/content-safety.test.ts` quét toàn bộ `src/content/**/*.md`, lỗi nếu gặp `<script`, `<iframe`, `javascript:`, hay thuộc tính `on…=`.
- **Frontmatter:** ghi bằng `yaml.stringify` (thư viện `yaml`), không ghép chuỗi tay.
- **Slug:** phải khớp `^[a-z0-9-]{1,120}$`; không khớp thì tự slugify lại và ghi vào báo cáo.
- **Ảnh:** chỉ tải URL bắt đầu bằng `https://bakifood.vn/wp-content/uploads/`, kiểm lại host sau khi theo chuyển hướng; tối đa 25 MB, hết giờ sau 30 giây; sharp đặt `limitInputPixels` khoảng 50 MP; không nhận SVG; luôn mã hoá lại (bỏ metadata) chứ không chép nguyên file.
- **JSON-LD:** sau `JSON.stringify` phải thay `<`, `>`, `&` bằng `\u003c`, `\u003e`, `\u0026` (hàm `jsonLd()` trong `lib/seo.ts`, có unit test với tên sản phẩm chứa `</script>`).

Sau đó task biên tập (T4) điền trường còn thiếu, quyết định gộp mục trùng (điền `merged_into` trong CSV, slug bị gộp ghi vào `oldSlugs` của mục giữ lại, xoá file `.md` của mục bị gộp), sửa chính tả tên. **Manager duyệt `danh-sach-san-pham.csv`** (gửi CEO xem các dòng gộp) trước khi QA dùng làm chuẩn đối chiếu F2.

**Tối ưu ảnh khi build:** mọi ảnh qua `<Picture formats={['avif','webp']} widths=[…] sizes="…">` của Astro, có `width/height` (chống CLS), `object-fit: cover` trong khung tỉ lệ cố định (không méo, F10). Thay ảnh chất lượng cao sau này = thay file cùng tên, không sửa giao diện. Ảnh tối ưu được cache trong `node_modules/.astro/` nên build lần sau nhanh. Nếu build quá 5 phút vì AVIF thì chỉ giữ AVIF cho hero, còn lại WebP. Bộ `widths` mặc định `[320, 480, 640, 800, 1200, 1600]` (hero thêm `1920`), thuộc tính `sizes` của từng khối phải khớp bề rộng hiển thị thật theo mockup để ảnh tải về không quá 2 lần bề rộng hiển thị (F12.3).

## 9. Hiệu ứng (F11) và ngân sách hiệu năng (F12)

- Chỉ animate `opacity` và `transform`. Không animate kích thước/vị trí bố cục.
- **Hiện dần khi cuộn:** script `reveal.ts` (< 1 KB) gắn class `js-reveal` lên `<html>` **sau khi** đã tạo IntersectionObserver; CSS chỉ ẩn phần tử khi có class đó. Script lỗi hoặc tắt JS → mọi thứ vẫn hiện (F11.2). Không áp hiệu ứng ẩn cho nội dung ở màn hình đầu (để LCP không bị trễ).
- **Chuyển trang mượt:** CSS cross-document View Transitions (`@view-transition { navigation: auto; }`), không tốn JS. Trình duyệt chưa hỗ trợ (Firefox, một số webview) thì chuyển trang bình thường.
- **Hero:** chuyển động nhẹ bằng CSS keyframes (trôi/phóng chậm), không video.
- **Giảm chuyển động (F11.1):** `@media (prefers-reduced-motion: reduce)` tắt mọi dịch chuyển, phóng to/thu nhỏ, xoay: reveal khi cuộn, parallax, keyframes ở hero, View Transitions, cuộn mượt. Chỉ giữ đổi màu/độ mờ ≤ 200ms (ví dụ hover). Nội dung hiện ngay, đầy đủ.
- **Ngân sách:** JS của trang (không tính GA4, Turnstile) ≤ 30 KB gzip; font tự host woff2, tách bộ ký tự `latin` + `vietnamese`, tối đa 2 họ font, 4 độ đậm, `font-display: swap`, preload một file chính; ảnh hero ≤ 150 KB ở bề rộng điện thoại.
- **Turnstile** chỉ nạp khi form sắp vào màn hình hoặc người dùng chạm vào ô đầu tiên, để không kéo điểm trang Gia công.
- Lighthouse mobile chạy trong CI cục bộ (`pnpm lighthouse`) trên 4 trang của F12 trước mỗi lần giao QA.

## 10. Form liên hệ và API `POST /api/contact` (F5)

> **Cập nhật 18/12/2026 — form "Liên hệ tư vấn" (CEO duyệt; thay các điểm tương ứng bên dưới).** Trường: `name`*, `phone`* (luật cũ), `email` (tuỳ chọn, chỉ ASCII cả tên lẫn tên miền; có dấu → "Email chưa đúng định dạng"; ô dùng `type="text" inputmode="email"` để trình duyệt không tự đổi tên miền có dấu sang punycode), `need` ∈ {`tu-van-san-pham` "Tư vấn sản phẩm", `dat-qua-so-luong` "Đặt quà – mua số lượng", `hop-tac-gia-cong` "Hợp tác gia công"} (nhãn ánh xạ phía server), `products` "Sản phẩm quan tâm" (≤ 300, trang sản phẩm điền sẵn tên, sửa/thêm được), `quantity` (tuỳ chọn, số nguyên 1–100.000; nhận "1.000", "1 000", "1,000"), `address` "Địa chỉ / khu vực giao" (tuỳ chọn, ≤ 200), `message` (≤ 2000), `consent`*, honeypot `website`. **Bỏ `company`.** Trang chi tiết sản phẩm có nút "Nhận tư vấn" (hàng nút phụ, dưới Gọi/Facebook, không lấn nút Zalo) mở hộp thoại chứa form. Turnstile phía trình duyệt (`src/scripts/turnstile.ts`): chỉ nạp script khi form tới gần màn hình hoặc được focus, `action="contact"`, chờ token trước khi gửi, `reset` sau mỗi lần gửi (thành công hay lỗi); site key lấy từ biến build `PUBLIC_TURNSTILE_SITE_KEY` (thiếu thì không hiện widget). **Người nhận:** secret `CONTACT_TO` = danh sách địa chỉ phân tách dấu phẩy (tối đa 10), kiểm từng địa chỉ; rỗng hoặc có địa chỉ sai → 500 `config_error`. Không ghi địa chỉ nhận vào `wrangler.jsonc`/git (`pnpm wrangler secret put CONTACT_TO`, staging thêm `--env staging`). **Tiêu đề email:** `[Bakifood] Tư vấn – <nhu cầu> – <sản phẩm quan tâm>` (bỏ phần cuối nếu trống), ≤ 150 ký tự. Thân email theo thứ tự: Nhu cầu, Họ tên, Số điện thoại, Email, Sản phẩm quan tâm, Số lượng, Địa chỉ / khu vực giao, Nội dung, Trang gửi form, Thời gian gửi. Bật form: `site.json` `contactFormEnabled: true` (một cờ) sau khi có D1, Resend, Turnstile (site key + secret), `CONTACT_TO`, và chính sách bảo mật đã cập nhật.

**Trình duyệt** (`ContactForm.astro` + `scripts/form.ts`):
- Trường: `name` (bắt buộc, ≤ 100), `phone` (bắt buộc, ≤ 20 ký tự trước khi chuẩn hoá), `email` (tuỳ chọn, ≤ 254), `company` (≤ 150), `need` ∈ {`tu-van-san-pham`, `hop-tac-gia-cong`, `qua-tang-doanh-nghiep`} (nhãn tiếng Việt do server ánh xạ, 10.4), `message` (≤ 2000), `website` (honeypot, 10.2), `consent` (ô đồng ý + link `/chinh-sach/bao-mat/`, bắt buộc), `page` (đường dẫn trang đang gửi, điền tự động).
- Kiểm tra bằng `lib/contact-form.ts` (dùng chung với Worker), báo lỗi ngay dưới ô, không gửi khi có lỗi.
- **Số điện thoại** (đúng F5): bỏ dấu cách, dấu chấm, dấu gạch; đầu `+84` hoặc `84` đổi thành `0`; hợp lệ khi khớp di động `^0[35789]\d{8}$` hoặc cố định `^02\d{8,9}$`. Còn lại báo "Số điện thoại không hợp lệ". Unit test chạy đúng bộ ví dụ hợp lệ/không hợp lệ trong F5.
- Bấm Gửi: **khoá nút Gửi** (hiện "Đang gửi…") tới khi có kết quả, chống bấm đúp. Gửi `fetch` JSON kèm token Turnstile. Kết quả:
  - 200 → ẩn form, hiện thông báo cảm ơn, bắn sự kiện GA4 `submit_form`.
  - 429 → "Bạn đã gửi quá nhiều lần. Vui lòng thử lại sau hoặc gọi 0777.333.868 / nhắn Zalo." (số lấy từ `site.json`).
  - 400 → Worker chỉ trả **mã lỗi theo trường** (ví dụ `{ "ok": false, "errors": { "phone": "invalid" } }`); trình duyệt đổi mã thành câu tiếng Việt dưới từng ô.
  - 403, 503, 5xx khác, quá 15 giây hoặc mất mạng → "Gửi chưa thành công. Vui lòng thử lại hoặc gọi 0777.333.868 / nhắn Zalo." kèm nút Gọi và nút Zalo. **Giữ nguyên mọi nội dung đã nhập**, làm mới Turnstile, mở lại nút Gửi. Không hiện thông báo cảm ơn.
- Tắt JS: `<noscript>` hiện hotline/Zalo thay cho form.
- **Không bao giờ gửi email xác nhận cho khách** (tránh bị lợi dụng gửi thư rác tới địa chỉ người khác).

### 10.1 Chống gửi dồn (F5): N = 10 lần, T = 10 phút, theo IP

- **Luật:** mỗi IP được **10 lần gửi được chấp nhận trong 10 phút gần nhất** (cửa sổ trượt). Lần thứ 11 bị từ chối, mã 429, thông báo ở trên, **không có email nào được gửi**.
- **Mở khoá:** tự động. Lần bị từ chối không được đếm, nên chờ tối đa 10 phút là gửi lại được.
- **Vì sao N = 10:** nhiều nhân viên dùng chung mạng công ty (một IP) gửi bình thường hiếm khi quá vài lần trong 10 phút; khách 4G dùng chung IP nhà mạng cũng không bị ảnh hưởng. Bot bị chặn chủ yếu bởi Turnstile (10.2); giới hạn này là lớp thứ hai.
- **Khoá IP:** IPv4 lấy nguyên địa chỉ; **IPv6 lấy khối /64** (4 nhóm đầu, sau khi mở rộng dạng viết tắt) vì một máy IPv6 tự đổi được địa chỉ trong khối /64. `ip_key = SHA-256(khối IP + IP_HASH_SALT)` dạng hex.
- **Đếm và ghi trong một câu lệnh** (atomic, để N+5 yêu cầu song song không lọt quá N):
  ```sql
  INSERT INTO contact_rate (ip_key, ts)
  SELECT ?1, ?2
  WHERE (SELECT COUNT(*) FROM contact_rate WHERE ip_key = ?1 AND ts > ?2 - ?3) < ?4;
  ```
  (`?2` = giây hiện tại, `?3` = `RATE_LIMIT_WINDOW_SEC`, `?4` = `RATE_LIMIT_MAX`). `meta.changes = 1` → được gửi; `0` → 429.
- **Trần số email mỗi ngày (bảo vệ quota Resend):** sau bước trên, tăng bộ đếm ngày theo giờ Việt Nam, cũng một câu lệnh:
  ```sql
  INSERT INTO daily_send (day, count) VALUES (?1, 1)
  ON CONFLICT(day) DO UPDATE SET count = count + 1 WHERE count < ?2;
  ```
  (`?1` = `YYYY-MM-DD` giờ VN, `?2` = `DAILY_SEND_CAP`, mặc định **80**, dưới mức 100 email/ngày của Resend Free). `meta.changes = 0` → **503**, form hiện thông báo lỗi kèm hotline/Zalo, log `daily_cap`. Mùa cao điểm nếu chạm trần thường xuyên thì CEO quyết nâng gói Resend (C9).
- **D1 lỗi hoặc quá giờ:** vẫn gửi email (không để mất khách), log `ratelimit_unavailable`. Lớp chặn ở biên (dưới đây) vẫn còn.
- **Lớp chặn thô ở biên (WAF):** 1 Rate Limiting Rule của Cloudflare (gói Free cho 1 rule): `http.request.uri.path eq "/api/contact"`, quá 5 yêu cầu / 10 giây / IP → chặn 10 giây. Chặn dồn dập trước khi tới Worker, không tốn lượt Worker. **Không** thêm binding Rate Limiting của Workers: trùng vai trò với rule WAF, thêm cấu hình mà không thêm bảo vệ đáng kể.
- **Dọn dữ liệu:** Cron Trigger của Worker chạy **mỗi giờ** (`"crons": ["0 * * * *"]`): xoá `contact_rate` cũ hơn 1 giờ, xoá `daily_send` cũ hơn 7 ngày.
- Cấu hình (`vars`): production `RATE_LIMIT_MAX=10`, `RATE_LIMIT_WINDOW_SEC=600`, `DAILY_SEND_CAP=80`; staging có thể hạ (ví dụ `3` / `120`) để QA thử nhanh, ghi giá trị vào `nhat-ky.md` khi đổi.
- **QA giả lập:** gửi liên tiếp N+1 lần hợp lệ từ một máy (Turnstile staging ở chế độ khoá thử, 10.2) → lần N+1 thấy thông báo 429, hộp thư chỉ nhận N email. Chờ hết T → gửi lại được. Giãn mỗi lần gửi ≥ 3 giây để không chạm rule WAF.

```sql
-- worker/migrations/0001_init.sql
CREATE TABLE contact_rate (ip_key TEXT NOT NULL, ts INTEGER NOT NULL);
CREATE INDEX idx_contact_rate ON contact_rate (ip_key, ts);
CREATE TABLE daily_send (day TEXT PRIMARY KEY, count INTEGER NOT NULL);
```

### 10.2 Chống máy gửi tự động (F5): Turnstile + honeypot

- **Turnstile** chế độ **Managed**, widget đặt `action="contact"`: phần lớn người dùng thật không phải làm gì; đôi khi hiện ô "Xác nhận bạn là người" để bấm một lần (ui-ux-designer ghi chỗ đặt widget vào `04-thiet-ke.md`). Worker gọi `siteverify` (quá **5 giây** coi là không đạt) với token + IP, kiểm `success === true`, `hostname` thuộc `ALLOWED_HOSTNAMES`, `action === "contact"`. Không đạt → 403, không gửi email, **không ghi dòng nào vào D1**.
- **Khoá thử công khai của Cloudflare chỉ dùng trên staging, chỉ trong lúc QA chạy kịch bản cần nó:** devops đặt `TURNSTILE_SECRET_KEY` của staging = khoá thử và `TURNSTILE_TEST_MODE=1` (bỏ kiểm `hostname`/`action` vì phản hồi của khoá thử không mang giá trị thật); chạy xong đặt lại khoá thật, xoá biến, ghi vào `nhat-ky.md`.
- **Production từ chối khoá thử:** nếu `ENV=production` mà khoá bí mật là khoá thử công khai (bắt đầu `1x0000`, `2x0000`, `3x0000`) hoặc `TURNSTILE_TEST_MODE` có giá trị → trả 500, log `config_error`, không gửi.
- **Honeypot:** ô `website` nằm ngoài màn hình (không dùng `display:none`), `aria-hidden="true"`, `tabindex="-1"`, `autocomplete="off"`. Có giá trị → trả 200 giả như thành công, **không gửi email**, log `honeypot`.
- **QA giả lập:**
  - Honeypot: trên staging mở DevTools, điền giá trị vào ô `website` rồi gửi → thấy cảm ơn, hộp thư không nhận email; log Worker có `honeypot`.
  - Turnstile: `curl -X POST <staging>/api/contact -H "Origin: <staging>" -H "Content-Type: application/json" -d '{…đủ trường hợp lệ, không có token…}'` → 403, không có email. Hoặc đặt khoá thử "luôn thất bại" (theo quy trình trên) rồi gửi qua form → "Gửi chưa thành công…", không có email.

### 10.3 Worker xử lý theo thứ tự, dừng ở bước đầu tiên không đạt

1. **Phương thức, kích thước, kiểu:** chỉ `POST`; `OPTIONS` và mọi phương thức khác → 405 (không bật CORS). Đọc thân thành byte và **đếm byte thật** (không tin `Content-Length`), > 10 KB → 413. Media type của `Content-Type` (phần trước `;`, không phân biệt hoa thường) phải là `application/json` → không thì 415.
2. **Origin:** thiếu header `Origin` → 403. Phải khớp chính xác một giá trị trong `ALLOWED_ORIGINS` (production **chỉ** `https://bakifood.com`; staging: địa chỉ staging; dev: `http://localhost:4321`) → không thì 403.
3. **Parse JSON + kiểm trường** (`lib/contact-form.ts` + làm sạch ở 10.4) → 400 chỉ kèm mã lỗi theo trường. `consent` phải đúng `true`.
4. **Honeypot** (10.2) → 200 giả, không gửi.
5. **Turnstile** `siteverify` (10.2) → 403.
6. **Giới hạn tần suất + trần ngày** (10.1) → 429 / 503.
7. **Gửi Resend** (10.4), quá 10 giây hoặc lỗi → 502.
8. 200 `{ "ok": true }`.

Mọi phản hồi của `/api/*` do Worker tự đặt header: `Content-Type: application/json; charset=utf-8`, `Cache-Control: no-store`, `X-Content-Type-Options: nosniff`.

### 10.4 Nội dung email

- **Làm sạch mọi trường:** bỏ ký tự điều khiển và ký tự định dạng vô hình (`\p{Cc}`, `\p{Cf}`, U+2028, U+2029; riêng `message` giữ ký tự xuống dòng), cắt khoảng trắng hai đầu, rồi mới áp giới hạn độ dài.
- `page` phải khớp `^/[a-z0-9/_-]{0,199}$`, không khớp thì ghi "(không xác định)".
- `need` chỉ nhận 3 mã; nhãn "Tư vấn sản phẩm" / "Hợp tác gia công" / "Quà tặng doanh nghiệp" lấy từ bảng ánh xạ **phía server**.
- `from: "Website Bakifood <website@mail.bakifood.com>"`; `to` = `CONTACT_TO` (cố định theo môi trường, khách không chọn được người nhận); `reply_to` = email khách **chỉ khi** khớp `^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,24}$` và ≤ 254 ký tự.
- **Tiêu đề:** `[Bakifood.com] <Nhu cầu> - <Họ tên>`, cắt còn ≤ 150 ký tự.
- **Chỉ gửi `text`, không gửi `html`.** Dòng đầu thân email: "Thông tin dưới đây do khách tự nhập trên website, chưa được xác minh. Không mở link lạ trong nội dung." Sau đó đúng thứ tự: Nhu cầu, Họ tên, Số điện thoại, Email, Tên công ty, Nội dung, Trang gửi form, Thời gian gửi (giờ VN, `dd/mm/yyyy HH:mm`). Trường bỏ trống ghi "(không nhập)".
- Header `Idempotency-Key` gửi Resend = SHA-256 của token Turnstile (mỗi lượt gửi một token, dùng một lần), để có gửi lặp thì Resend cũng chỉ gửi một email.

### 10.5 Log

- Chỉ ghi **mã kết quả**: `ok`, `bad_request`, `forbidden_origin`, `invalid`, `honeypot`, `turnstile_fail`, `rate_limited`, `daily_cap`, `ratelimit_unavailable`, `resend_error` (+ mã HTTP của Resend), `config_error`. **Không** ghi trường form, IP, `error.message`, thân phản hồi của Resend hay Turnstile.
- Workers Logs gói Free giữ log khoảng 3 ngày; devops ghi số ngày thật khi bật (T7).

### 10.6 Dữ liệu cá nhân: đi đâu, giữ bao lâu

Website **không có cơ sở dữ liệu lưu nội dung form**, nhưng dữ liệu khách vẫn nằm ở các chỗ sau. Chính sách bảo mật phải liệt kê đúng các bên nhận và thời hạn (T4):

| Nơi | Dữ liệu | Thời hạn |
|---|---|---|
| Hộp thư bakerbakingfood@gmail.com (Google) | Toàn bộ nội dung form | Tới khi công ty xoá; **CEO quyết thời hạn xoá** (C9) |
| Resend (máy chủ ở nước ngoài) | Bản sao email đã gửi, nhật ký gửi | Theo chính sách lưu của Resend; devops ghi số ngày khi cấu hình (T7) |
| Cloudflare D1 | `ip_key` (IP đã băm có muối: dữ liệu bí danh, vẫn tính là dữ liệu cá nhân) + thời điểm | Khoảng 1 giờ (Cron xoá) |
| Cloudflare Workers Logs | Chỉ mã kết quả, không có dữ liệu form hay IP | Khoảng 3 ngày |
| Google Analytics 4 | Lượt xem trang, 3 sự kiện, không có dữ liệu form | Đặt thời hạn lưu của GA4 ở mức thấp nhất (2 tháng) |

Tuân thủ Nghị định 13/2023/NĐ-CP (lời đồng ý, chuyển dữ liệu ra nước ngoài qua Resend/Google/Cloudflare, hồ sơ đánh giá tác động nếu cần) là **quyết định pháp lý của CEO** (C9). Đội đảm bảo phần kỹ thuật trong bảng trên và nội dung chính sách bảo mật đúng sự thật.

**Đăng nhập, phân quyền:** website không có đăng nhập. Quyền cần quản là tài khoản Cloudflare, Resend, Google (Gmail, GA4, Search Console), GitHub và nơi đăng ký tên miền: CEO giữ, bật xác thực 2 lớp, bật khoá chuyển tên miền (C10), cấp cho đội bằng token giới hạn (11.1).

## 11. Bí mật và cấu hình

| Tên | Loại | Ở đâu |
|---|---|---|
| `RESEND_API_KEY` | Bí mật | Staging/production: Cloudflare secret (CEO tự dán qua dashboard, hoặc devops chạy `wrangler secret put` để CEO tự gõ giá trị). Máy dev: `source/.dev.vars`. Khoá Resend loại "Sending access", chỉ domain `mail.bakifood.com` |
| `TURNSTILE_SECRET_KEY` | Bí mật | Như trên. Máy dev dùng khoá thử. Production cấm khoá thử (10.2) |
| `IP_HASH_SALT` | Bí mật | Như trên, chuỗi ngẫu nhiên 32 byte. Đổi được bất kỳ lúc nào (chỉ làm mất bộ đếm hiện tại) |
| `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` | Bí mật | **CEO tự điền vào `source/.env`** (đã ignore). Wrangler đọc từ đây để deploy. **Không dùng `wrangler login`** (phiên đăng nhập toàn quyền lưu trên máy). Token tạo theo 11.1 |
| `ENV`, `CONTACT_TO`, `ALLOWED_ORIGINS`, `ALLOWED_HOSTNAMES`, `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_SEC`, `DAILY_SEND_CAP`, `TURNSTILE_TEST_MODE` (chỉ staging, chỉ lúc QA) | Cấu hình | `wrangler.jsonc` → `vars` theo môi trường. Production: `production`, `bakerbakingfood@gmail.com`, `https://bakifood.com`, `bakifood.com`, `10`, `600`, `80`, không có `TURNSTILE_TEST_MODE` |
| `PUBLIC_TURNSTILE_SITE_KEY`, `PUBLIC_SITE_ENV` (`staging`/`production`) | Công khai | `.env` lúc build |

`.env.example` liệt kê đủ tên biến, không có giá trị. `.gitignore` có `.env`, `.env.*`, `.dev.vars*`.

### 11.1 Token Cloudflare (CEO tạo, C2)

Một API Token, chỉ các quyền:
- Account: **Workers Scripts – Edit**, **D1 – Edit**, **Account Settings – Read**.
- Zone `bakifood.com` và `bakifood.vn`: **Workers Routes – Edit**, **Zone – Read**.
- **Không** có DNS Edit, không quyền thanh toán, không quyền quản lý thành viên. DNS, gắn custom domain, Redirect Rules, WAF: làm một lần trên dashboard bởi CEO, hoặc devops hướng dẫn CEO làm.
- Đặt hạn cho token (ví dụ 6 tháng). Lộ token → CEO thu hồi trên dashboard, tạo token mới.

## 12. Build, môi trường, deploy

- **Dev:** `pnpm dev` (Astro, http://localhost:4321) cho giao diện; `pnpm wrangler dev` (sau `pnpm build`) để thử cả `/api/contact` với D1 cục bộ.
- **Kiểm:** `pnpm check` = `astro check` + `eslint` + `vitest run` + `pnpm audit --prod` (mức high trở lên là lỗi) + kiểm `dist/` không có `<script>` nội tuyến chạy được (trừ `type="application/ld+json"`), không có thuộc tính `style=` hay `on…=`; `pnpm test:e2e` (Playwright trên bản `preview`); `pnpm lighthouse`.
- **Chuỗi cung ứng thư viện:** `pnpm-workspace.yaml` đặt `minimumReleaseAge: 10080` (không nhận bản phát hành mới hơn 7 ngày) và `onlyBuiltDependencies: [esbuild, sharp, workerd]` (chỉ các gói này được chạy script cài đặt). CI và deploy dùng `pnpm install --frozen-lockfile`. `lighthouse` là devDependency khoá phiên bản, không dùng `pnpm dlx`.
- **Staging:** `pnpm deploy:staging` = build với `PUBLIC_SITE_ENV=staging` + `wrangler deploy --env staging` → Worker `bakifood-com-staging` ở `*.workers.dev`. Mọi phản hồi có header `X-Robots-Tag: noindex`, HTML có `noindex`, `robots.txt` chặn hết.
- **Production:** `pnpm deploy:prod` → Worker `bakifood-com`, custom domain `bakifood.com`, `workers_dev: false`, `preview_urls: false` (không lộ production qua địa chỉ phụ). **Mỗi lần deploy production cần CEO đồng ý.**
- **`_headers` theo môi trường:** `scripts/write-headers.mjs` chạy sau build, ghi `dist/_headers` theo `PUBLIC_SITE_ENV`.
- **Domain:** `bakifood.com` dùng DNS Cloudflare (CEO đổi nameserver ở nơi mua tên miền; ngày 18/12/2026 tra DNS công khai chưa thấy nameserver của bakifood.com). Địa chỉ chuẩn `https://bakifood.com` (không www), mọi biến thể chuyển 1 bước (F14): 2 Redirect Rule thay cho "Always Use HTTPS" (bật nó thì `http://www` thành 2 bước):
  1. `http.host eq "www.bakifood.com"` (cả http và https) → 301 `concat("https://bakifood.com", http.request.uri.path)`, giữ query.
  2. `http.host eq "bakifood.com" and not ssl` → 301 cùng biểu thức, giữ query.
  Bản ghi `www` để proxied.
  **Cập nhật 18/12/2026:** quy tắc 1 làm bằng Worker riêng `bakifood-www` (`source/www-redirect/`, custom domain `www.bakifood.com`, không assets): 301 thẳng tới `https://bakifood.com` + path + query, cả http lẫn https, 1 bước. Lý do: token OAuth của wrangler không có quyền sửa Rules. Không gắn www vào Worker `bakifood-com` vì `run_worker_first` chỉ lọc theo đường dẫn, không theo host, nên trang tĩnh apex vẫn không chạy Worker. Test: `tests/unit/www-redirect.test.ts`. Deploy tay: `pnpm wrangler deploy --config www-redirect/wrangler.jsonc` (xoá bản ghi DNS `www` cũ trước nếu có). Quy tắc 2 (http apex → https) vẫn cần Redirect Rule do CEO/devops tạo trên dashboard; không bật "Always Use HTTPS" vì khi đó `http://www` thành 2 bước.
- **Staging giống production để đo Lighthouse (F12):** cùng hạ tầng Cloudflare Workers (CDN, HTTP/2–3, nén), chỉ khác tên miền, `noindex`, CSP ở chế độ Report-Only và không nạp GA4.
- **Header bảo mật** (cả hai môi trường): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`. **HSTS** `max-age=31536000; includeSubDomains`, **không** `preload`, chỉ bật sau 2 tuần production chạy ổn.
- **CSP:** staging dùng `Content-Security-Policy-Report-Only` trước; console sạch rồi production mới dùng `Content-Security-Policy`:
  ```
  default-src 'self';
  script-src 'self' https://challenges.cloudflare.com https://www.googletagmanager.com;
  style-src 'self';
  img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com;
  font-src 'self';
  connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com;
  frame-src https://challenges.cloudflare.com https://www.google.com;
  object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';
  upgrade-insecure-requests
  ```
  Để CSP này chạy được: `build.inlineStylesheets: 'never'`; không script nội tuyến (gtag khởi tạo trong file `analytics.ts` riêng, không dán đoạn mã mẫu của Google); không thuộc tính `style=` hay `on…=`; dấu "Đã thông báo Bộ Công Thương" **tự host** ảnh, chỉ là link tới online.gov.vn; nút chia sẻ Facebook/Zalo chỉ là link `target="_blank" rel="noopener noreferrer"`, không nhúng SDK. Thư viện nào bắt buộc cần style nội tuyến thì báo tech-lead trước khi nới CSP.
- **CI:** có repo GitHub (CEO đồng ý tạo, để riêng tư) thì GitHub Actions chạy `pnpm install --frozen-lockfile` + `pnpm check` + build mỗi lần push. Deploy vẫn chạy từ máy cho đến khi CEO muốn tự động.

### 12.1 DNS email (chống giả mạo tên miền)

- `mail.bakifood.com` (domain gửi của Resend): đủ bản ghi SPF, DKIM, MX phụ mà Resend yêu cầu; DMARC riêng `_dmarc.mail.bakifood.com`: `v=DMARC1; p=quarantine` (lên `p=reject` sau 1 tháng gửi ổn).
- `bakifood.com` (gốc, hiện không dùng email) và `bakifood.vn` (không có MX): `TXT v=spf1 -all`, **null MX** (`MX 0 .`), `_dmarc`: `v=DMARC1; p=reject`. Sau này công ty muốn dùng email @bakifood.com thì sửa các bản ghi này trước.
- Sau khi bakifood.vn chuyển sang Worker: xoá các bản ghi DNS còn trỏ về hosting WordPress cũ (trừ bản ghi CEO cần giữ). Tắt hẳn hosting cũ là quyết định của CEO (C11).

## 13. Chuyển hướng bakifood.vn (F14)

Chi tiết và lý do: `adr/002-chuyen-huong-bakifood-vn.md`.
- `scripts/build-redirects.mjs` sinh `src/data/redirects-vn.json` (bảng ánh xạ cũ → mới, lưu trong dự án) từ `bakifood-vn-urls.txt` + `danh-sach-san-pham.csv` (cột `old_url`, `slug`, `merged_into`) + URL từ Search Console bakifood.vn nếu CEO cấp quyền (thêm vào `bakifood-vn-urls.txt`):
  - Sản phẩm giữ nguyên → `/san-pham/<slug>/`; sản phẩm đã gộp → `/san-pham/<merged_into>/`; `/<slug-danh-mục>/` → `/danh-muc/<slug>/`
  - `/gioi-thieu/` → `/gioi-thieu/`; `/bakerbaking/` → `/gia-cong-san-xuat/`; `/lien-he/` → `/lien-he/`; `/cua-hang/` → `/san-pham/`
  - 7 chính sách → `/chinh-sach/<slug>/` (`/dieu-khoan/` và `/dieu-khoan-dieu-kien/` cùng về `/chinh-sach/dieu-khoan/`)
  - `/gio-hang/`, `/thanh-toan/`, `/tai-khoan/`, `/chua-phan-loai/`, `/blog-tin-tuc/` và mọi URL không có trong bảng → `https://bakifood.com/`
- Worker `redirect-vn` gắn `bakifood.vn` + `www.bakifood.vn`, trả **301 thẳng tới URL đích cuối cùng** để chỉ 1 bước. Chuẩn hoá đường dẫn để tra bảng: chữ thường, thêm `/` cuối, bỏ query. Riêng `?s=<từ khoá>` → `/san-pham/?q=<từ khoá>`: cắt còn ≤ 100 ký tự và mã hoá bằng `encodeURIComponent`.
- **`Location` luôn là `https://bakifood.com` + đường dẫn lấy từ bảng** (hoặc `/`); không bao giờ ghép đường dẫn hay host do người dùng gửi lên (chống chuyển hướng mở).
- Zone bakifood.vn **tắt** "Always Use HTTPS" để `http://bakifood.vn/x` cũng chuyển 1 bước.
- `scripts/check-redirects.mjs`: với mọi URL trong danh sách, kiểm 301, `Location` đúng đích, đích trả 200 trực tiếp. Chạy trên `wrangler dev` trước, rồi trên bakifood.vn thật sau khi đổi DNS.
- **Dự phòng** (nếu không đổi được nameserver bakifood.vn): script sinh thêm `.htaccess` (LiteSpeed trên hosting Mắt Bão đọc được); mọi đường dẫn đưa vào `RewriteRule` đều được **thoát ký tự đặc biệt của regex**, đích là URL cố định.
- Sau khi chuyển: Google Search Console → "Thay đổi địa chỉ" từ bakifood.vn sang bakifood.com, gửi sitemap mới.

## 14. Chi phí vận hành (ước tính)

| Hạng mục | Gói | Chi phí |
|---|---|---|
| Cloudflare Workers + static assets, D1, Cron, Turnstile, DNS, 1 rule WAF rate limit | Free (100.000 lượt gọi Worker/ngày; file tĩnh không tính) | 0 đ |
| Resend | Free (khoảng 3.000 email/tháng, 100/ngày theo bảng giá hiện tại; web tự giới hạn 80/ngày) | 0 đ |
| GA4, Search Console | Miễn phí | 0 đ |
| GitHub repo riêng tư | Free | 0 đ |
| Tên miền bakifood.com, bakifood.vn | CEO đang trả | Như hiện tại |

Tổng chi phí phát sinh: **0 đ/tháng**. Mùa cao điểm nếu cần hơn 80 yêu cầu/ngày: gói trả phí thấp nhất của Resend (khoảng 20 USD/tháng theo bảng giá hiện tại, devops kiểm lại khi cần), CEO quyết (C9). Hosting WordPress cũ có thể thôi gia hạn sau khi bakifood.vn chạy ổn trên Cloudflare (C11). Trang quản trị (mục 18) cũng 0 đ/tháng: Sveltia CMS, Worker authenticator, GitHub Free, Workers Builds Free.

## 15. Vận hành (sau khi lên web)

> `devops-release` bổ sung địa chỉ cụ thể khi deploy.

- **Chạy ở đâu:** tài khoản Cloudflare của công ty. Worker `bakifood-com` (bakifood.com, Cron mỗi giờ), `bakifood-com-staging` (workers.dev), `bakifood-vn-redirect` (bakifood.vn). D1: `bakifood-contact` (prod), `bakifood-contact-staging`. Rule WAF rate limit cho `/api/contact` trên zone bakifood.com. Worker `bakifood-cms-auth` (đăng nhập CMS), Workers Builds nối repo GitHub riêng tư (nhánh `main` → production; lịch sử build ở dashboard Worker → Deployments/Builds, có email báo build lỗi).
- **Xem log:** Cloudflare dashboard → Workers → `bakifood-com` → Logs (`observability.enabled = true`, giữ khoảng 3 ngày), hoặc `pnpm wrangler tail` khi đang theo dõi. Email gửi thành công/thất bại: dashboard Resend → Emails. Lượt bị WAF chặn: Security → Events.
- **Cảnh báo:**
  - Resend lỗi → khách thấy thông báo kèm hotline/Zalo, không mất khách.
  - Bật thông báo quota của Resend (nếu gói có) gửi về hộp thư CEO chỉ định. Log có `daily_cap` = đã chạm 80 email/ngày: báo CEO (C9).
  - Sau mỗi lần deploy, QA gửi 1 form thử ("TEST-QA") trên staging. Mỗi tháng kiểm định kỳ: gửi 1 form thử trên production (người nhận xác nhận), xem log `resend_error`, `daily_cap`, `ratelimit_unavailable`, `config_error`.
- **Backup:** toàn bộ nội dung và code nằm trong git (repo GitHub riêng tư khi CEO cho tạo). D1 chỉ chứa dữ liệu đếm tạm, không cần backup.
- **Quay về bản cũ:** Cloudflare giữ các phiên bản đã deploy. `pnpm wrangler rollback` (hoặc dashboard → Deployments → Rollback) đưa web về bản trước trong vài giây. Cách thứ hai: `git revert` rồi `pnpm deploy:prod`.
- **Khoá và token:** lộ khoá Resend → thu hồi trên Resend, tạo khoá mới, đặt lại secret. Lộ hoặc hết hạn token Cloudflare → CEO thu hồi/tạo lại theo 11.1, tự điền `source/.env`.

## 16. Hướng dẫn sửa nội dung (F15)

**CEO và nhân viên** sửa nội dung qua trang quản trị `/admin/` (mục 18), theo tài liệu hướng dẫn có ảnh chụp do đội viết. Mục 16 này dành cho **đội công nghệ** sửa trực tiếp file (khi CMS chưa có, hoặc việc CMS không làm được). Từ khi có repo GitHub + Workers Builds, bước "đưa lên production" ở 16.3 là gộp vào `main` (CEO đồng ý), Workers Builds tự deploy.

Viết cho người chưa làm phần này. Mọi lệnh chạy trong `du-an/bakifood-com/source/`. Cần sẵn: Node + pnpm đã cài, `pnpm install` đã chạy, `source/.env` đã có token Cloudflare do CEO điền (mục 11.1).

### 16.1 Thêm một sản phẩm (mục tiêu ≤ 15 phút tới khi hiện trên staging)
1. Chép một file mẫu: `src/content/products/banh-cookies-bo-hat-dieu-baki-foods.md` → `src/content/products/<slug-moi>.md`. Slug: chữ thường, không dấu, nối bằng gạch, ví dụ `banh-quy-yen-mach-200g`.
2. Đặt ảnh vào `src/assets/products/<slug-moi>-1.jpg` (JPG/PNG, cạnh dài ≤ 2000px; ảnh to hơn thì cứ để, build tự thu nhỏ nhưng repo nặng hơn).
3. Sửa frontmatter: `name`, `categories` (slug trong `src/data/categories.json`), `images[0].src` = `"../../assets/products/<slug-moi>-1.jpg"` + `alt`, các trường tuỳ chọn; xoá trường không có (dòng đó sẽ tự ẩn). Viết mô tả bên dưới dấu `---` thứ hai.
4. `pnpm check` — báo lỗi rõ trường nào sai (thiếu tên, danh mục không tồn tại, ảnh không thấy).
5. `pnpm deploy:staging` — build và đưa lên staging (thời gian build không tính vào 15 phút).
6. Mở `<địa chỉ staging>/san-pham/<slug-moi>/` và `<địa chỉ staging>/danh-muc/<danh-muc>/` để xem. Sitemap: `<địa chỉ staging>/sitemap-index.xml`.
7. Sản phẩm thử: xoá file `.md` và ảnh, `pnpm deploy:staging` lại.

Không phải sửa file giao diện nào. Sản phẩm mới không bắt buộc thêm dòng vào `danh-sach-san-pham.csv` (file đó chỉ dành cho sản phẩm chuyển từ web cũ).

### 16.2 Các việc khác
- **Ẩn sản phẩm:** đặt `draft: true`.
- **Đổi banner trang chủ / bộ sưu tập theo mùa** (ví dụ Tết → Trung Thu): sửa `src/data/banners.json` (tiêu đề, mô tả, nút, `categorySlug`), thay ảnh trong `src/assets/banners/` (hero rộng ≥ 1920px) và đổi đường dẫn ảnh trong file.
- **Đổi hotline, Zalo, email, địa chỉ, giờ làm:** sửa một dòng trong `src/data/site.json`. Mọi trang (header, footer, nút nổi, liên hệ, link gọi, thông báo lỗi form) tự lấy giá trị mới.
- **Đăng bài:** thêm `src/content/posts/<slug>.md` (`title`, `date`, `cover`, `coverAlt`, `excerpt`, `draft: false`) + ảnh bìa trong `src/assets/posts/`. Có bài đầu tiên thì mục "Tin tức" tự hiện trên menu.
- **Sửa chính sách:** sửa `src/content/policies/<slug>.md`, cập nhật `updated`, ghi thay đổi vào `changes`.

### 16.3 Đưa bản sửa lên web
- **Staging:** `pnpm deploy:staging` (ai trong đội cũng được chạy). Nếu sau này CEO cho tạo repo GitHub và bật Workers Builds/GitHub Actions thì thay bằng: commit + push nhánh `dev` → staging tự build.
- **Production:** chỉ sau khi CEO đồng ý cho lần đó: commit lên `main`, `pnpm deploy:prod`, mở bakifood.com kiểm lại trang vừa sửa. Sai thì `pnpm wrangler rollback` (mục 15).
- Ghi một dòng vào `docs/nhat-ky.md`: ngày, sửa gì, ai yêu cầu.

## 17. Bảo mật: tóm tắt (đã qua soát thiết kế của code-reviewer 18/12/2026)

Web công khai, form thu dữ liệu cá nhân. Điểm dễ bị tấn công và cách chặn:
- **Spam/bot, dùng web làm máy gửi thư:** Turnstile (kiểm `hostname` + `action`) + honeypot + 10 lần/10 phút/IP (đếm atomic trong D1, IPv6 theo /64) + rule WAF 5 yêu cầu/10 giây + trần 80 email/ngày + chỉ gửi tới **một** địa chỉ cố định + không bao giờ gửi email xác nhận cho khách (10.1–10.4).
- **Gây tốn tài nguyên:** kiểm kích thước bằng byte thật, kiểm trường và Turnstile **trước** khi ghi D1, nên yêu cầu rác không tạo dòng D1 (10.3).
- **Chèn header email, chèn nội dung:** làm sạch ký tự điều khiển/vô hình, tiêu đề ≤ 150, nhãn nhu cầu ánh xạ phía server, chỉ gửi văn bản thuần, `reply_to` kiểm regex chặt, dòng cảnh báo đầu email (10.4).
- **Nội dung lấy từ web cũ có mã độc:** lọc HTML theo danh sách cho phép, tắt HTML thô trong Markdown + `rehype-sanitize`, test quét nội dung, JSON-LD thoát ký tự, chỉ tải ảnh từ `bakifood.vn/wp-content/uploads/`, mã hoá lại ảnh, logo SVG kiểm sạch và nhúng bằng `<img>` (8.1, mục 7).
- **XSS ở giao diện:** tìm kiếm chỉ dùng `textContent`/`input.value`, không `innerHTML`; CSP chặt, không script nội tuyến (mục 12).
- **Lộ khoá, chiếm tài khoản:** khoá ở Cloudflare secrets / `.env` cục bộ; token Cloudflare quyền tối thiểu, không `wrangler login`; khoá Resend chỉ quyền gửi; 2FA mọi tài khoản và khoá chuyển tên miền (11.1, C10). Production từ chối khoá Turnstile thử (10.2).
- **Lộ dữ liệu cá nhân qua log/phản hồi:** log chỉ mã kết quả; lỗi 400 chỉ trả mã; GA4 không nhận dữ liệu form, tắt "Form interactions" (10.5, mục 6).
- **Gửi hộ từ trang khác:** bắt buộc `Origin` khớp chính xác, chỉ nhận JSON, `OPTIONS` 405 (10.3).
- **Chuyển hướng mở:** `redirect-vn` chỉ trả đích từ bảng trên `https://bakifood.com` (mục 13).
- **Giả mạo email tên miền công ty:** SPF/DKIM/DMARC cho `mail.bakifood.com`, `spf -all` + null MX + DMARC reject cho tên miền không gửi mail (12.1).
- **Thư viện độc hại:** `minimumReleaseAge` 7 ngày, `onlyBuiltDependencies`, `--frozen-lockfile`, `pnpm audit --prod` (mục 12).
- **Lộ bản staging/production qua địa chỉ phụ:** production `workers_dev: false`, `preview_urls: false`; staging `noindex` (mục 12).
- **Bên thứ ba nhận dữ liệu:** Google (Gmail, GA4), Resend, Cloudflare. Liệt kê trong chính sách bảo mật; khía cạnh pháp lý CEO quyết (10.6, C9).

## 18. Trang quản trị nội dung (CMS) — thay đổi phạm vi CEO duyệt 18/12/2026

Lý do chọn và các phương án: `adr/003-trang-quan-tri-sveltia-cms.md`. Phần này **thay** quyết định Q2 cũ (không có trang quản trị). Đội công nghệ vẫn sửa file trực tiếp được như mục 16. `product-analyst` cần bổ sung tiêu chí nghiệm thu cho CMS vào `01-yeu-cau.md`, `qa-tester` bổ sung kịch bản vào `05-kiem-thu.md`.

### 18.1 Thành phần

```
Nhân viên ──► https://cms.bakifood.com   (Worker "bakifood-cms", chỉ assets: Sveltia CMS tự host + config.yml)
                 │ (bakifood.com/admin/* → 301 sang đây)
                 │ đăng nhập
                 ├─► Worker "bakifood-cms-auth" (GitHub App authenticator) ─► github.com (đăng nhập + 2FA)
                 │ đọc/ghi nội dung, ảnh (token của chính nhân viên, chỉ repo này)
                 └─► GitHub API ─► repo riêng tư, nhánh main
                                      │ commit mới
                                      ▼
                     Cloudflare Workers Builds: pnpm install --frozen-lockfile → pnpm check → pnpm build → wrangler deploy
                                      │ đạt                                   │ lỗi
                                      ▼                                       ▼
                     bakifood.com cập nhật (khoảng 2–5 phút)     không deploy, web giữ bản cũ, email báo đội công nghệ
```

- **Sveltia CMS**: gói npm `@sveltia/cms` (khoá 5.7.1), `astro build` gói bằng Vite vào `source/dist-cms/` (không lấy từ CDN; integration `src/integrations/sveltia-cms.mjs`). `index.html` chỉ có một thẻ script trỏ tới bundle. Deploy tay bằng `pnpm deploy:cms`.
- **`config.yml`** sinh lúc build bởi `scripts/lib/cms-config.mjs`: production → `branch: main`. Build staging ra `branch: cms-test`, nhưng **hiện chưa có CMS staging**: chưa có Worker staging cho CMS và `ALLOWED_DOMAINS` chỉ có `cms.bakifood.com`, nên bản staging không đăng nhập được.
- **Worker `bakifood-cms-auth`**: mã `sveltia-cms-auth` chép vào `source/cms-auth/`, khoá phiên bản, code-reviewer soát. `ALLOWED_DOMAINS=cms.bakifood.com` (chỉ host CMS). Tắt log theo request. Secret `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` do CEO tự dán.
- **GitHub App** (CEO tạo dưới tài khoản của mình, devops hướng dẫn): quyền repo **Contents: Read & write**, **Metadata: Read**. Không quyền Pull requests, Workflows, Administration. Chỉ cài vào đúng repo này.
- **Cloudflare Workers Builds** nối với repo (Cloudflare GitHub App, quyền đọc repo): nhánh production `main`; **tắt** build cho nhánh khác (giữ `preview_urls: false`); lệnh build `pnpm install --frozen-lockfile && pnpm check && pnpm build`; biến build `PUBLIC_SITE_ENV=production`, `PUBLIC_TURNSTILE_SITE_KEY`, `NODE_VERSION=26`. Bật email báo build lỗi tới hộp thư đội công nghệ/CEO chỉ định. Chỉ deploy Worker `bakifood-com`; `redirect-vn`, `cms-auth`, `bakifood-cms` (trang quản trị) và `bakifood-www` vẫn deploy tay.
- **Cập nhật 18/12/2026 (soát code N1, N2, N4, N5; tech-lead cập nhật ADR-003):**
  - **N2.** Trang quản trị chạy ở origin riêng `https://cms.bakifood.com`.
    - Worker `bakifood-cms` (`source/cms-site/`) chỉ có assets, không có code. `astro build` ghi CMS vào `source/dist-cms/`, chung repo và chung lệnh build.
    - Origin này không có GA4, Turnstile hay script bên thứ ba. `_headers` riêng: CSP chặn thật, noindex, HSTS, không cache trang và `config.yml`.
    - `bakifood.com/admin` và `/admin/*` trả 301 sang `https://cms.bakifood.com/` (`dist/_redirects`).
    - Deploy tay bằng `pnpm deploy:cms`. Phải deploy lại khi đổi bản Sveltia, đổi cấu hình CMS hay đổi `categories.json`.
    - `cms-auth`: `ALLOWED_DOMAINS=cms.bakifood.com`, tắt log theo request.
  - **N4.** Thay cho khối `/admin/*` trong `_headers` chung ở 18.4.
  - **N1.** Đăng nhập dùng GitHub App, cách tạo ở `docs/huong-dan-ceo-github-app.md`. Sveltia 5.7.1 luôn xin thêm scope `user` và không có tuỳ chọn bỏ; GitHub App bỏ qua scope nên không ảnh hưởng.
  - **N5.** Nội dung nhân viên nhập chỉ dựa vào `rehype-sanitize` và `check-dist` quét bản build. Bỏ luật soát chữ nguồn trong `content-safety.test.ts` (`<script`, `\*`, `\#`, `**` lẻ) vì CMS lưu các ký tự này ở dạng thoát.

### 18.2 Đăng nhập và phân quyền

- Người dùng CMS = CEO + nhân viên được CEO cấp. Mỗi người: tài khoản GitHub miễn phí, **bật 2FA** (bắt buộc), CEO thêm vào repo quyền **Write**. Nghỉ việc → CEO gỡ khỏi repo (mất quyền ngay).
- Không có phân quyền theo mục: ai vào được CMS thì sửa được mọi mục đang hiện trong CMS. CMS **không** hiện code, cấu hình, `danh-sach-san-pham.csv`, `redirects-vn.json`.
- Rủi ro còn lại và cách giảm: xem ADR-003 (quyền Write trên repo, gói Free không có branch protection).
- Tuỳ chọn thêm một lớp: Cloudflare Access trước `/admin/` (mã đăng nhập qua email). Không bật mặc định vì Zero Trust có thể yêu cầu khai báo thẻ thanh toán; CEO quyết (C13).

### 18.3 Nhánh và quy tắc deploy

- `main` = bản production. **Mọi commit vào `main` đều tự lên production** qua Workers Builds.
- Nhân viên (qua CMS) commit thẳng vào `main`.
- Developer làm trên `dev`. Gộp `dev` → `main` chỉ khi CEO đồng ý deploy lần đó (giữ quy ước công ty). Trước khi gộp phải kéo `main` về `dev` để lấy nội dung nhân viên đã sửa. Deploy staging vẫn bằng `pnpm deploy:staging`.
- **Cần CEO đồng ý trước một lần**: nội dung lưu từ CMS được tự deploy production (C12). Không có đồng ý này thì Workers Builds chỉ deploy staging và mỗi lần đưa lên production vẫn phải xin CEO, mất ý nghĩa "lưu xong web tự cập nhật".
- Quay về bản cũ: như mục 15 (`wrangler rollback`). Nội dung sai thì sửa lại trong CMS, hoặc đội công nghệ `git revert` commit đó rồi Workers Builds deploy lại.

### 18.4 Bảo mật (giữ nguyên các yêu cầu đã có)

- **Nội dung nhân viên nhập** vẫn qua schema Astro (sai kiểu, thiếu trường → build lỗi, không deploy), `rehype-sanitize` khi build Markdown, test `content-safety.test.ts` trong `pnpm check` (chạy trên Workers Builds trước mỗi deploy). Giữ `sanitize_preview` mặc định (bật) của Sveltia.
- **Ảnh tải lên:** trường ảnh chỉ nhận JPEG/PNG/WebP; Sveltia đổi sang WebP chất lượng 85, cạnh dài tối đa 2000px, bỏ EXIF; `max_file_size` 10 MB. Test `assets-safety.test.ts` lỗi nếu trong `src/assets/` (trừ `brand/`) có file không phải `.jpg/.jpeg/.png/.webp` (chặn SVG, HTML).
- **CSP riêng cho `/admin/*`**: trong `_headers` dùng `! Content-Security-Policy` để bỏ CSP chung, rồi đặt:
  ```
  default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
  img-src 'self' blob: data: https://*.githubusercontent.com;
  connect-src 'self' blob: data: https://api.github.com https://*.githubusercontent.com https://<host cms-auth>;
  font-src 'self'; media-src blob:; frame-src blob:; worker-src blob:; manifest-src blob:;
  object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
  ```
  (theo hướng dẫn CSP của Sveltia khi tự host; `'unsafe-inline'` cho style **chỉ** ở `/admin/`). Kèm `X-Robots-Tag: noindex`, `Cache-Control: no-store`. Trang công khai giữ CSP mục 12. `/admin/` không có trong sitemap.
- **Worker `cms-auth`**: chỉ trả token cho trang thuộc `ALLOWED_DOMAINS`; log không ghi token; secret chỉ trong Cloudflare.
- **Không cấp nhân viên** token Cloudflare, quyền dashboard Cloudflare, Resend hay GA4.

### 18.5 Ánh xạ nội dung vào CMS

| Mục trong CMS (nhãn tiếng Việt) | Kiểu | Nguồn | Ghi chú |
|---|---|---|---|
| Sản phẩm | Thư mục, mỗi mục một file | `src/content/products/*.md` | Slug tự sinh từ tên, bỏ dấu (`slug.encoding: ascii`, `clean_accents: true`), không đổi sau khi tạo. Ảnh vào `src/assets/products/`, đường dẫn tương đối như mục 5.1. Danh mục chọn từ `categories.json` (relation). Ẩn `oldSlugs` |
| Danh mục | File đơn, danh sách | `src/data/categories.json` | Không cho xoá danh mục đang có sản phẩm (build sẽ lỗi nếu xoá) |
| Banner & bộ sưu tập theo mùa | File đơn | `src/data/banners.json` | Gợi ý kích thước ảnh hero ≥ 1920px |
| Thông tin liên hệ & công ty | File đơn | `src/data/site.json` | Hotline, Zalo có `pattern` kiểm số; MST, tên pháp nhân để chỉ đọc (`readonly`) nếu CEO muốn |
| Chính sách | Thư mục | `src/content/policies/*.md` | Không cho tạo/xoá (chỉ sửa 7 trang). Trường `changes` hiện là "Ghi chú thay đổi so với web cũ (không hiện trên web)" |
| Tin tức | Thư mục | `src/content/posts/*.md` | Có `draft` = "Bản nháp (chưa đăng)" |
| Đối tác, Chứng nhận | File đơn, danh sách | `partners.json`, `certifications.json` | |
| Trang Giới thiệu, Trang Gia công | File đơn | `src/content/pages/*.md` | Chữ dài + danh sách khối |

Không cho tạo/xoá ở mục nào thì dùng `create: false` / `delete: false`. Nhãn, gợi ý (hint), thứ tự trường lấy từ bảng của Phòng Thiết kế (18.6).

### 18.6 Màn hình nhân viên thấy (cho Phòng Thiết kế)

Giao diện là của Sveltia CMS, **không vẽ lại được**. Phòng Thiết kế chỉ quyết: tên mục, nhãn và gợi ý từng trường bằng tiếng Việt, thứ tự và nhóm trường, trường nào bắt buộc / chỉ đọc / ẩn, logo và màu (`logo`, `app_title`, `theme`), và hướng dẫn sử dụng 1–2 trang có ảnh chụp. Vì vậy "mockup" của CMS cho CEO duyệt là: **bảng trường trong `04-thiet-ke.md`** + **ảnh chụp các màn hình Sveltia với dữ liệu mẫu**. Các màn hình:

1. **Đăng nhập** `/admin/`: logo Baki Food, nút "Đăng nhập bằng GitHub" → cửa sổ GitHub (mật khẩu + mã 2FA).
2. **Trang chính**: thanh bên với các mục ở bảng 18.5; ô tìm kiếm chung.
3. **Danh sách sản phẩm**: dạng lưới (ảnh + tên) hoặc bảng, tìm theo tên, lọc theo danh mục, sắp xếp; nút "Tạo mới".
4. **Sửa / tạo sản phẩm**: form các trường tiếng Việt, khung xem trước nội dung (có thể tắt nếu rối), nút Lưu, Xoá.
5. **Sửa mục file đơn** (Liên hệ & công ty, Banner, Danh mục, Đối tác, Chứng nhận, Giới thiệu, Gia công): một form.
6. **Sửa chính sách / tin tức**: form + trình soạn văn bản (đậm, nghiêng, tiêu đề, danh sách, liên kết).
7. **Chọn / tải ảnh**: hộp thoại thư viện ảnh, kéo thả ảnh, ảnh tự đổi sang WebP.
8. **Thư viện ảnh (Assets)**: xem, tìm, xoá ảnh không dùng.
9. **Thông báo**: đã lưu, lỗi (ví dụ thiếu trường bắt buộc). Kèm dòng hướng dẫn trong tài liệu: "Lưu xong 2–5 phút web mới đổi; quá 10 phút chưa thấy thì báo đội công nghệ."
10. **Cài đặt cá nhân**: ngôn ngữ giao diện (chọn Tiếng Việt), giao diện sáng/tối.

### 18.7 Chi phí và giới hạn

0 đ/tháng: Sveltia CMS (MIT), Worker authenticator (Workers Free), GitHub repo riêng tư + collaborator (Free), Workers Builds (gói Free có hạn mức phút build/tháng, đủ cho vài chục lần lưu/ngày; devops kiểm lại hạn mức khi bật). Rủi ro: build có tối ưu ảnh AVIF có thể chậm; nếu một lần build quá 5 phút thì chỉ xuất AVIF cho hero, còn lại WebP (mục 8), và bật cache build của Workers Builds.
