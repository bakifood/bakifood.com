// Sveltia CMS configuration (02-ky-thuat.md 18), generated at build time so it follows the
// environment and the real category list. Paths are relative to the repository root, which is
// the project folder (du-an/bakifood-com), so every content path starts with "source/".
//
// Inputs (env, all optional):
//   PUBLIC_SITE_ENV  production -> branch main; staging -> branch cms-test (02 18.1)
//   CMS_GITHUB_REPO  override of the private repository (default bakifood/bakifood.com, C5)
//   CMS_AUTH_URL     URL of the bakifood-cms-auth Worker (T22)

// Same rule as the contact form (F5, src/lib/contact-form.ts normalizePhone), stored as digits only
// so tel: and Zalo links stay exact. Checked again at build by tests/unit/cms-data.test.ts.
export const PHONE_RE = '^(0[35789]\\d{8}|02\\d{8,9})$';
const PHONE = [
  PHONE_RE,
  'Số điện thoại không hợp lệ: chỉ gõ chữ số, không dấu cách/dấu chấm. Di động 10 số bắt đầu 03, 05, 07, 08, 09; máy bàn 10–11 số bắt đầu 02. Ví dụ 0777333868',
];
/**
 * Banner button target: a section of the home page (#bst-tet) or a path on this site. "//host"
 * is refused, it would be a link to another site (review G1).
 */
export const BANNER_LINK_RE = '^(#[a-z0-9-]+|/(?!/)[a-z0-9/_-]*)$';
const HTTPS = ['^(https://[^\\s"<>]+)?$', 'Phải là link bắt đầu bằng https://'];
export const IMAGE_TYPES = 'image/jpeg,image/png,image/webp';
export const MAX_UPLOAD = 10 * 1024 * 1024;
/**
 * The CMS has its own origin (review N2): Worker "bakifood-cms" (cms-site/wrangler.jsonc) serves
 * only the CMS files, so no site script (GA4, Turnstile) ever runs next to a GitHub token.
 */
export const CMS_ORIGIN = 'https://cms.bakifood.com';
/** bakifood-cms-auth Worker (T22) on this account's workers.dev subdomain; CMS_AUTH_URL overrides. */
export const DEFAULT_AUTH_URL = 'https://bakifood-cms-auth.bakifood-com.workers.dev';

/** Rich text toolbar for staff: basic formatting only (F17). */
const TEXT_BUTTONS = [
  'bold',
  'italic',
  'link',
  'heading-two',
  'heading-three',
  'bulleted-list',
  'numbered-list',
  'quote',
];

/**
 * @param {{
 *   siteEnv?: string,
 *   repo?: string,
 *   authUrl?: string,
 *   categories: { slug: string, name: string }[],
 * }} opts
 */
export function buildCmsConfig({ siteEnv = '', repo, authUrl, categories }) {
  const categoryOptions = categories.map((c) => ({ label: c.name, value: c.slug }));
  const productsMedia = '../../assets/products';

  return {
    backend: {
      name: 'github',
      repo: repo || 'bakifood/bakifood.com',
      branch: siteEnv === 'staging' ? 'cms-test' : 'main',
      ...(authUrl ? { base_url: authUrl } : {}),
      // Sign-in is a GitHub App (review N1): its token is limited to the app's permissions
      // (Contents RW, Metadata R) on the one repository it is installed on, and GitHub ignores
      // OAuth scopes for it. Sveltia 5.7.1 always asks for "<auth_scope>,user" (no option drops
      // "user"), so auth_scope is left at its default; it would only matter for an OAuth App.
      commit_messages: {
        create: 'CMS: thêm {{collection}} "{{slug}}"',
        update: 'CMS: sửa {{collection}} "{{slug}}"',
        delete: 'CMS: xoá {{collection}} "{{slug}}"',
        uploadMedia: 'CMS: tải ảnh "{{path}}"',
        deleteMedia: 'CMS: xoá ảnh "{{path}}"',
      },
    },
    app_title: 'Quản trị Baki Food',
    logo: { src: '/favicon.svg' },
    site_url: 'https://bakifood.com',
    // Global media: product photos (each collection/field below narrows it).
    media_folder: 'source/src/assets/products',
    public_folder: '/assets/products',
    media_libraries: {
      default: {
        config: {
          max_file_size: MAX_UPLOAD,
          slugify_filename: true,
          transformations: {
            raster_image: { format: 'webp', quality: 85, width: 2000, height: 2000 },
          },
        },
      },
      // No Pexels/Unsplash/Pixabay pickers: only our own photos (licensing + CSP).
      stock_assets: false,
    },
    slug: { encoding: 'ascii', clean_accents: true, maxlength: 120 },
    output: { omit_empty_optional_fields: true },
    editor: { preview: false },
    collections: [
      {
        name: 'products',
        label: 'Sản phẩm',
        label_singular: 'sản phẩm',
        icon: 'cookie',
        description: 'Thêm, sửa, ẩn sản phẩm. Lưu xong khoảng 2–5 phút web mới cập nhật.',
        folder: 'source/src/content/products',
        create: true,
        // Deleting breaks links from other products and old URLs: hide with "Ẩn khỏi web".
        delete: false,
        identifier_field: 'name',
        slug: '{{name}}',
        summary: '{{name}}',
        sortable_fields: ['name', 'order'],
        view_filters: categoryOptions.map((c) => ({
          label: c.label,
          field: 'categories',
          pattern: c.value,
        })),
        media_folder: productsMedia,
        public_folder: productsMedia,
        fields: [
          {
            name: 'name',
            label: 'Tên sản phẩm',
            widget: 'string',
            pattern: ['^.{2,150}$', 'Từ 2 đến 150 ký tự'],
          },
          { name: 'subtitle', label: 'Dòng phụ dưới tên', widget: 'string', required: false },
          {
            name: 'categories',
            label: 'Danh mục',
            widget: 'select',
            multiple: true,
            min: 1,
            options: categoryOptions,
          },
          {
            name: 'images',
            label: 'Ảnh sản phẩm',
            label_singular: 'ảnh',
            widget: 'list',
            min: 1,
            hint: 'Ảnh đầu tiên là ảnh chính. JPG/PNG/WebP, tối đa 10 MB; ảnh tự đổi sang WebP.',
            summary: '{{alt}}',
            thumbnail: 'src',
            fields: [
              {
                name: 'src',
                label: 'Ảnh',
                widget: 'image',
                accept: IMAGE_TYPES,
                choose_url: false,
              },
              {
                name: 'alt',
                label: 'Mô tả ảnh (cho người khiếm thị và Google)',
                widget: 'string',
              },
            ],
          },
          { name: 'spec', label: 'Quy cách', widget: 'string', required: false },
          {
            // CEO 21/12/2026: retail price incl. VAT, display only (no cart, no online ordering).
            name: 'prices',
            label: 'Giá bán lẻ (đã gồm VAT)',
            label_singular: 'mức giá',
            widget: 'list',
            required: false,
            summary: '{{variant}} {{price}} {{unit}}',
            hint: 'Set quà nhiều phiên bản: mỗi phiên bản một dòng. Sản phẩm túi: một dòng, ghi đơn vị như "/túi 500g". Để trống thì web hiện "Liên hệ báo giá".',
            fields: [
              {
                name: 'variant',
                label: 'Phiên bản (không bắt buộc)',
                widget: 'string',
                required: false,
                pattern: ['^.{1,120}$', 'Tối đa 120 ký tự'],
              },
              {
                name: 'price',
                label: 'Giá (đồng, chỉ nhập số)',
                widget: 'number',
                value_type: 'int',
                min: 1,
                max: 1000000000,
              },
              {
                name: 'unit',
                label: 'Đơn vị (không bắt buộc), ví dụ /túi 500g',
                widget: 'string',
                required: false,
                pattern: ['^.{1,40}$', 'Tối đa 40 ký tự'],
              },
              {
                name: 'detail',
                label: 'Ghi chú (không bắt buộc), ví dụ kích thước hộp',
                widget: 'string',
                required: false,
                pattern: ['^.{1,200}$', 'Tối đa 200 ký tự'],
              },
            ],
          },
          { name: 'ingredients', label: 'Thành phần', widget: 'text', required: false },
          { name: 'benefits', label: 'Công dụng', widget: 'text', required: false },
          { name: 'storage', label: 'Bảo quản', widget: 'text', required: false },
          {
            name: 'seasonal',
            label: 'Theo mùa',
            widget: 'select',
            required: false,
            options: [
              { label: 'Tết', value: 'tet' },
              { label: 'Trung thu', value: 'trung-thu' },
            ],
          },
          { name: 'featured', label: 'Nổi bật ở trang chủ', widget: 'boolean', default: false },
          {
            name: 'order',
            label: 'Thứ tự hiển thị',
            widget: 'number',
            value_type: 'int',
            default: 100,
            hint: 'Số nhỏ đứng trước.',
          },
          {
            name: 'related',
            label: 'Sản phẩm liên quan',
            widget: 'relation',
            collection: 'products',
            value_field: '{{slug}}',
            display_fields: ['name'],
            search_fields: ['name'],
            multiple: true,
            required: false,
          },
          {
            name: 'seoDescription',
            label: 'Mô tả ngắn cho Google (không bắt buộc)',
            widget: 'text',
            required: false,
            pattern: ['^[\\s\\S]{0,160}$', 'Tối đa 160 ký tự'],
          },
          { name: 'oldSlugs', widget: 'hidden', default: [] },
          {
            name: 'draft',
            label: 'Ẩn khỏi web',
            widget: 'boolean',
            default: false,
            hint: 'Bật để tạm ẩn sản phẩm (thay cho xoá).',
          },
          {
            name: 'body',
            label: 'Mô tả chi tiết',
            widget: 'markdown',
            buttons: TEXT_BUTTONS,
            editor_components: [],
            modes: ['rich_text'],
          },
        ],
      },
      {
        name: 'posts',
        label: 'Tin tức',
        label_singular: 'bài viết',
        icon: 'newspaper',
        folder: 'source/src/content/posts',
        create: true,
        delete: true,
        identifier_field: 'title',
        slug: '{{title}}',
        summary: '{{title}} ({{date}})',
        sortable_fields: ['title', 'date'],
        media_folder: '../../assets/posts',
        public_folder: '../../assets/posts',
        fields: [
          {
            name: 'title',
            label: 'Tiêu đề',
            widget: 'string',
            pattern: ['^.{2,150}$', 'Từ 2 đến 150 ký tự'],
          },
          {
            name: 'date',
            label: 'Ngày đăng',
            widget: 'datetime',
            type: 'date',
            format: 'YYYY-MM-DD',
            default: '{{now}}',
          },
          {
            name: 'cover',
            label: 'Ảnh đại diện',
            widget: 'image',
            accept: IMAGE_TYPES,
            choose_url: false,
          },
          { name: 'coverAlt', label: 'Mô tả ảnh đại diện', widget: 'string' },
          {
            name: 'description',
            label: 'Tóm tắt (không bắt buộc)',
            widget: 'text',
            required: false,
            pattern: ['^[\\s\\S]{0,300}$', 'Tối đa 300 ký tự'],
          },
          {
            name: 'draft',
            label: 'Bản nháp (chưa đăng)',
            widget: 'boolean',
            default: false,
            hint: 'Bật khi bài chưa xong; tắt để đăng lên web.',
          },
          {
            name: 'body',
            label: 'Nội dung',
            widget: 'markdown',
            buttons: TEXT_BUTTONS,
            editor_components: ['image'],
            modes: ['rich_text'],
          },
        ],
      },
      {
        name: 'pages',
        label: 'Trang chủ & thông tin',
        icon: 'tune',
        files: [
          {
            name: 'banners',
            label: 'Banner trang chủ & bộ sưu tập theo mùa',
            file: 'source/src/data/banners.json',
            media_folder: '/source/src/assets/products',
            public_folder: '/assets/products',
            fields: [
              {
                name: 'hero',
                label: 'Banner đầu trang',
                widget: 'object',
                fields: [
                  { name: 'eyebrow', label: 'Dòng nhỏ phía trên', widget: 'string' },
                  { name: 'lead', label: 'Đoạn giới thiệu', widget: 'text' },
                  {
                    name: 'image',
                    label: 'Ảnh nền',
                    widget: 'image',
                    accept: IMAGE_TYPES,
                    choose_url: false,
                    hint: 'Ảnh ngang, rộng tối thiểu 1920px.',
                  },
                  { name: 'imageAlt', label: 'Mô tả ảnh nền', widget: 'string' },
                  {
                    name: 'ctaPrimary',
                    label: 'Nút chính',
                    widget: 'object',
                    fields: [
                      { name: 'label', label: 'Chữ trên nút', widget: 'string' },
                      {
                        name: 'href',
                        label: 'Đi tới',
                        widget: 'string',
                        hint: 'Ví dụ #bst-tet (khối quà Tết) hoặc /san-pham/',
                        pattern: [
                          BANNER_LINK_RE,
                          'Chỉ nhận #muc-tren-trang hoặc /duong-dan/ trong web',
                        ],
                      },
                    ],
                  },
                  {
                    name: 'ctaSecondary',
                    label: 'Nút phụ (mở Zalo)',
                    widget: 'object',
                    fields: [
                      { name: 'label', label: 'Chữ trên nút', widget: 'string' },
                      { name: 'href', widget: 'hidden', default: 'zalo' },
                    ],
                  },
                  {
                    name: 'countdown',
                    label: 'Đếm ngày đến Tết',
                    widget: 'object',
                    fields: [
                      {
                        name: 'date',
                        label: 'Ngày Tết',
                        widget: 'datetime',
                        type: 'date',
                        format: 'YYYY-MM-DD',
                      },
                      { name: 'label', label: 'Chữ sau số ngày', widget: 'string' },
                    ],
                  },
                ],
              },
              {
                name: 'seasonal',
                label: 'Bộ sưu tập theo mùa',
                widget: 'object',
                fields: [
                  { name: 'eyebrow', label: 'Dòng nhỏ phía trên', widget: 'string' },
                  { name: 'title', label: 'Tiêu đề (phần đầu)', widget: 'string' },
                  { name: 'titleEm', label: 'Tiêu đề (phần nghiêng, màu vàng)', widget: 'string' },
                  {
                    name: 'titleAfter',
                    label: 'Tiêu đề (phần cuối)',
                    widget: 'string',
                    required: false,
                  },
                  {
                    name: 'perks',
                    label: 'Ưu điểm',
                    label_singular: 'ưu điểm',
                    widget: 'list',
                    field: { name: 'perk', label: 'Ưu điểm', widget: 'string' },
                  },
                  {
                    name: 'image',
                    label: 'Ảnh',
                    widget: 'image',
                    accept: IMAGE_TYPES,
                    choose_url: false,
                  },
                  { name: 'imageAlt', label: 'Mô tả ảnh', widget: 'string' },
                  {
                    name: 'categorySlug',
                    label: 'Danh mục hiện trong khối',
                    widget: 'select',
                    options: categoryOptions,
                  },
                  { name: 'ctaLabel', label: 'Chữ trên nút', widget: 'string' },
                ],
              },
              {
                name: 'ribbon',
                label: 'Dải chữ chạy',
                label_singular: 'cụm chữ',
                widget: 'list',
                field: { name: 'item', label: 'Cụm chữ', widget: 'string' },
              },
            ],
          },
          {
            name: 'site',
            label: 'Thông tin liên hệ & công ty',
            file: 'source/src/data/site.json',
            fields: [
              { name: 'brandName', label: 'Tên thương hiệu', widget: 'string', readonly: true },
              {
                name: 'legalName',
                label: 'Tên công ty (pháp lý)',
                widget: 'string',
                readonly: true,
              },
              { name: 'taxId', label: 'Mã số thuế', widget: 'string', readonly: true },
              { name: 'slogan', label: 'Khẩu hiệu', widget: 'string' },
              { name: 'contactFormEnabled', widget: 'hidden' },
              { name: 'hotline', label: 'Hotline', widget: 'string', pattern: PHONE },
              { name: 'zalo', label: 'Số Zalo', widget: 'string', pattern: PHONE },
              {
                name: 'email',
                label: 'Email',
                widget: 'string',
                pattern: ['^[^\\s@<>"]+@[^\\s@<>"]+\\.[a-zA-Z]{2,}$', 'Email không hợp lệ'],
              },
              { name: 'address', label: 'Địa chỉ', widget: 'string' },
              { name: 'factoryAddress', label: 'Địa chỉ nhà xưởng', widget: 'string' },
              { name: 'workingHours', label: 'Giờ làm việc', widget: 'string' },
              { name: 'facebook', label: 'Trang Facebook', widget: 'string', pattern: HTTPS },
              { name: 'messenger', label: 'Link Messenger', widget: 'string', pattern: HTTPS },
              {
                name: 'instagram',
                label: 'Instagram',
                widget: 'string',
                pattern: HTTPS,
                required: false,
              },
              {
                name: 'tiktok',
                label: 'TikTok',
                widget: 'string',
                pattern: HTTPS,
                required: false,
              },
              {
                name: 'youtube',
                label: 'YouTube',
                widget: 'string',
                pattern: HTTPS,
                required: false,
              },
              {
                name: 'mapLink',
                label: 'Link Google Maps (không bắt buộc)',
                widget: 'string',
                pattern: HTTPS,
                required: false,
              },
              { name: 'mapEmbedUrl', widget: 'hidden' },
              {
                name: 'bctUrl',
                label: 'Link "Đã thông báo Bộ Công Thương" (không bắt buộc)',
                widget: 'string',
                pattern: HTTPS,
                required: false,
              },
              { name: 'ga4Id', widget: 'hidden' },
              { name: 'gscVerification', widget: 'hidden' },
            ],
          },
        ],
      },
      {
        name: 'policies',
        label: 'Chính sách',
        label_singular: 'chính sách',
        icon: 'gavel',
        description: 'Chỉ sửa nội dung 7 trang chính sách; không tạo hay xoá trang.',
        folder: 'source/src/content/policies',
        create: false,
        delete: false,
        duplicate: false,
        identifier_field: 'title',
        sortable_fields: ['title', 'order'],
        fields: [
          { name: 'title', label: 'Tiêu đề', widget: 'string' },
          { name: 'order', widget: 'hidden' },
          {
            name: 'updated',
            label: 'Ngày cập nhật',
            widget: 'datetime',
            type: 'date',
            format: 'YYYY-MM-DD',
            hint: 'Đổi thành hôm nay khi sửa nội dung.',
          },
          { name: 'sourceUrl', widget: 'hidden' },
          {
            name: 'changes',
            label: 'Ghi chú thay đổi so với web cũ (không hiện trên web)',
            label_singular: 'ghi chú',
            widget: 'list',
            required: false,
            collapsed: true,
            summary: '{{type}}: {{reason}}',
            fields: [
              {
                name: 'type',
                label: 'Loại',
                widget: 'select',
                options: [
                  { label: 'Bỏ', value: 'bỏ' },
                  { label: 'Sửa', value: 'sửa' },
                ],
              },
              { name: 'before', label: 'Trước', widget: 'text' },
              { name: 'after', label: 'Sau', widget: 'text', required: false },
              { name: 'reason', label: 'Lý do', widget: 'text' },
            ],
          },
          {
            name: 'body',
            label: 'Nội dung',
            widget: 'markdown',
            buttons: TEXT_BUTTONS,
            editor_components: [],
            modes: ['rich_text'],
          },
        ],
      },
    ],
  };
}

/** CSP of cms.bakifood.com (02-ky-thuat.md 18.4). The CMS is self-hosted, so no CDN is allowed. */
export function adminCsp(authUrl) {
  const auth = authUrl ? ` ${new URL(authUrl).origin}` : '';
  return [
    "default-src 'self'",
    // WebAssembly (WebP encoder for uploaded photos, HEIC/PDF decoders) needs 'wasm-unsafe-eval';
    // it does not allow eval() of JavaScript.
    "script-src 'self' 'wasm-unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://*.githubusercontent.com",
    `connect-src 'self' blob: data: https://api.github.com https://*.githubusercontent.com https://www.githubstatus.com${auth}`,
    "font-src 'self'",
    'media-src blob:',
    'frame-src blob:',
    "worker-src 'self' blob:",
    'manifest-src blob:',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');
}

/** HSTS for every host (review N3). TODO(2 weeks after launch): max-age=31536000. */
export const HSTS = 'max-age=86400';

/**
 * dist-cms/_headers: the whole cms.bakifood.com host. Its own file, so no public-site header
 * (Report-Only CSP) has to be detached. Cache-Control only on exact paths: Cloudflare joins values
 * of the same header from several matching rules.
 */
export function cmsHeaders(authUrl) {
  return [
    '# cms.bakifood.com: Sveltia CMS only (02-ky-thuat.md 18). Generated by src/integrations/sveltia-cms.mjs.',
    '/*',
    `  Content-Security-Policy: ${adminCsp(authUrl)}`,
    '  X-Robots-Tag: noindex, nofollow',
    '  X-Content-Type-Options: nosniff',
    '  Referrer-Policy: no-referrer',
    '  X-Frame-Options: DENY',
    '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
    `  Strict-Transport-Security: ${HSTS}`,
    '',
    '/',
    '  Cache-Control: no-store',
    '',
    '/index.html',
    '  Cache-Control: no-store',
    '',
    '/config.yml',
    '  Cache-Control: no-store',
    '',
    '/_app/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n');
}

/** dist/_redirects: the old /admin/ address on the public site goes to the CMS host. */
export function adminRedirects() {
  return [
    '# /admin/ moved to its own origin (review N2). Generated by src/integrations/sveltia-cms.mjs.',
    `/admin ${CMS_ORIGIN}/ 301`,
    `/admin/* ${CMS_ORIGIN}/ 301`,
    '',
  ].join('\n');
}

/** dist-cms/index.html. `entry` is the hashed bundle path, e.g. /_app/sveltia-cms-x.js. */
export function cmsIndexHtml(entry, extraHead = '') {
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Quản trị Baki Food</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="cms-config-url" href="/config.yml" type="application/yaml" />${extraHead}
  </head>
  <body>
    <script type="module" src="${entry}"></script>
  </body>
</html>
`;
}
