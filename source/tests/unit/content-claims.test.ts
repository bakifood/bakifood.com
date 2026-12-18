// Advertising-claims guard (content review B7, 18/12/2026). Fails `pnpm check` if user-facing text
// in pages, components, layouts, data or content (incl. CMS edits) brings back claims the company
// cannot back up: GMP (no certificate), "100%", absolute/leading words, health-effect claims.
// Vietnamese law: Luật Quảng cáo Điều 8 khoản 9, 11; NĐ 15/2018 (ordinary food, no health effects).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import categories from '../../src/data/categories.json';
import { buildCmsConfig } from '../../scripts/lib/cms-config.mjs';

const ROOT = path.resolve(__dirname, '../..');

function walk(dir: string, exts: string[]): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((e) => name.endsWith(e))) out.push(full);
  }
  return out;
}

// \b does not work with Vietnamese letters, so word edges use Unicode lookarounds.
const W = (s: string) => new RegExp(`(?<![\\p{L}\\p{N}])${s}(?![\\p{L}\\p{N}])`, 'iu');

export const BANNED: [RegExp, string][] = [
  [W('GMP'), 'GMP: the company has no GMP certificate'],
  [/100\s*%/u, '"100%": absolute claim'],
  [W('tự nhiên 100'), '"tự nhiên 100"'],
  [W('giữ dáng'), '"giữ dáng": health-effect claim'],
  [W('vóc dáng'), '"vóc dáng": health-effect claim'],
  [W('độc quyền'), '"độc quyền": exclusivity without proof'],
  [W('tuyệt đối'), '"tuyệt đối": absolute claim'],
  [W('hoàn hảo'), '"hoàn hảo": absolute claim'],
  [W('duy nhất'), '"duy nhất": leading claim'],
  [W('hàng đầu'), '"hàng đầu": leading claim'],
  [W('số (1|một)'), '"số 1": leading claim'],
  [W('(tốt|ngon|chính xác|trọn vẹn|rẻ|uy tín|chất lượng) nhất'), '"... nhất": superlative'],
  [W('thượng hạng'), '"thượng hạng": absolute claim'],
  [W('vượt trội'), '"vượt trội": comparative claim'],
  [W('siêu thực phẩm'), '"siêu thực phẩm"'],
  [W('độc hại'), '"không ... độc hại" implies other additives'],
  [W('(bổ máu|dưỡng huyết|đẹp da|giảm cân|tích mỡ|đường huyết|tim mạch|trí não)'), 'health effect'],
  [W('(mẹ bầu|người ăn kiêng|tốt cho sức kh(ỏe|oẻ))'), 'health effect / sensitive audience'],
  // Hotfix content-legal (18/12/2026, CEO: "remove anything at risk"): health/lifestyle framing and
  // nutrient-content claims the company has no lab basis for. Ordinary food may not imply health effects.
  [W('healthy'), '"healthy": health framing'],
  [W('lành (mạnh|thật)'), '"lành mạnh": health framing'],
  [W('eat[\\s-]*clean'), '"eat clean": diet framing'],
  [W('ăn kiêng'), '"ăn kiêng": diet framing'],
  [W('(tập luyện|thể thao)'), 'sports/fitness audience'],
  [W('sức kh(ỏe|oẻ)'), '"sức khỏe" in advertising copy'],
  [W('(chất xơ|omega|vitamin|canxi|khoáng chất|dưỡng chất|protein)'), 'nutrient claim'],
  [W('(ít|giảm) đường'), '"ít đường": nutrient-content claim (use "ít ngọt" for taste)'],
  [W('không (sử dụng |dùng |có |chứa )?chất bảo quản'), '"không chất bảo quản": unverified claim'],
  [W('tạo ngọt nhân tạo'), '"không chất tạo ngọt nhân tạo": unverified claim'],
  [W('tinh luyện'), '"đường tinh luyện": unverified claim'],
  [
    /(?<![\p{L}\p{N}])(?<!giá trị )dinh dưỡng(?![\p{L}\p{N}])/iu,
    '"dinh dưỡng" outside the nutrition table',
  ],
  [W('bổ sung'), '"bổ sung": supplement framing'],
  [W('(tự nhiên|thiên nhiên)'), '"tự nhiên": unverified natural claim'],
  [
    /2018[\s\S]{0,120}năm thành lập|năm thành lập[\s\S]{0,120}2018|thành lập (từ |vào |năm )*2018/iu,
    '2018 is the start-up year; the company was founded in 2020',
  ],
];

/**
 * Intentional exceptions, removed before matching:
 * - the registered legal name "Công ty Cổ phần Thực phẩm Sức khỏe Baker Baking Food" (site.json
 *   legalName, policy pages) cannot be changed by copywriting;
 * - URLs (lab-report PDF links) and lowercase kebab-case tokens with 3+ parts: slugs, oldSlugs,
 *   category slugs and image file names keep old words like "healthy" so links and 301s do not
 *   break. Short tokens such as "omega-3" are still checked.
 * "Giá trị dinh dưỡng trong 100g" (mandatory label data) is allowed by the lookbehind above.
 */
export function stripExceptions(text: string): string {
  return text
    .replace(/thực phẩm sức kh(ỏe|oẻ) baker baking/giu, ' ')
    .replace(/https?:\/\/[^\s)"'<>]+/gu, ' ')
    .replace(/(?<![\p{L}\p{N}])[a-z0-9]+(?:-[a-z0-9]+){2,}(?![\p{L}\p{N}])/gu, ' ');
}

/** User-facing text only: drop <style> blocks, style="" attributes and CSS-like `n%` in class lists. */
export function visibleText(src: string): string {
  return stripExceptions(
    src
      .normalize('NFC')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/\sstyle=(?:"[^"]*"|'[^']*'|\{[^}]*\})/gi, ' '),
  );
}

export function findClaims(src: string): string[] {
  const text = visibleText(src);
  return BANNED.filter(([re]) => re.test(text)).map(([, why]) => why);
}

describe('claims matcher', () => {
  it('catches banned text and ignores CSS', () => {
    expect(findClaims('<b>100%</b><span>Nguyên liệu</span>')).not.toEqual([]);
    expect(findClaims('Theo HACCP, GMP, ISO 22000')).not.toEqual([]);
    expect(findClaims('hỗ trợ quá trình Giữ Dáng')).not.toEqual([]);
    expect(findClaims('chính xác nhất')).not.toEqual([]);
    expect(findClaims('<div style="width: 100%">x</div>')).toEqual([]);
    expect(findClaims('<style>.a { width: 100%; }</style><p>Ít ngọt</p>')).toEqual([]);
    expect(findClaims('thống nhất, đồng nhất, số 10, 100g, Dáng thon')).toEqual([]);
  });

  it('catches health and nutrient claims', () => {
    for (const s of [
      'Bánh quy & kẹo healthy',
      'Bánh Healthy Biscotti',
      'lối sống lành mạnh',
      'thực đơn Eat Clean',
      'người theo chế độ ăn kiêng',
      'giàu chất xơ',
      'chất béo Omega-3',
      'omega-3',
      'có canxi và vitamin E',
      'Bánh trung thu ít đường',
      'không chất bảo quản',
      'không chất tạo ngọt nhân tạo',
      'không sử dụng đường tinh luyện hóa học',
      'hạt dinh dưỡng',
      'bữa ăn nhẹ dinh dưỡng',
      'Sức khỏe bắt nguồn từ thực phẩm',
      'lời chúc sức khoẻ',
      'người tập luyện thể thao',
      'Vị ngọt thanh từ thiên nhiên',
      'Thành Phần Tự Nhiên',
      '<b>2018</b>\n<span>Năm thành lập</span>',
      'thành lập năm 2018',
    ]) {
      expect(findClaims(s), s).not.toEqual([]);
    }
  });

  it('allows intentional exceptions', () => {
    for (const s of [
      'Công ty Cổ phần Thực phẩm Sức khỏe Baker Baking Food',
      'Công Ty Cổ phần thực phẩm sức khỏe Baker Baking Food cam kết',
      '**Giá trị dinh dưỡng trong 100g:**',
      'categories:\n  - banh-quy-keo-healthy',
      '  - src: ../../assets/products/banh-healthy-biscotti-mix-vi-eat-clean-1.jpg',
      '"slug": "banh-quy-keo-healthy"',
      "  'banh-quy-keo-healthy',",
      '[Phiếu kiểm nghiệm](https://bakifood.vn/wp-content/uploads/2026/05/KN-Healthy-Biscotti.pdf)',
      'chất bảo quản (INS 200, INS 266)',
      '<b>2018</b><span>Năm khởi nghiệp</span>',
      'thành lập năm 2020',
      'Bánh quy & kẹo ít ngọt',
    ]) {
      expect(findClaims(s), s).toEqual([]);
    }
  });
});

describe('no unsupported advertising claims', () => {
  const files = [
    ...walk(path.join(ROOT, 'src/pages'), ['.astro', '.ts', '.md']),
    ...walk(path.join(ROOT, 'src/components'), ['.astro']),
    ...walk(path.join(ROOT, 'src/layouts'), ['.astro']),
    ...walk(path.join(ROOT, 'src/data'), ['.json']),
    ...walk(path.join(ROOT, 'src/content'), ['.md']),
  ];

  it('scans files', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it('covers every folder and file the CMS edits (posts included)', () => {
    const PROJECT = path.resolve(ROOT, '..');
    const config = buildCmsConfig({ categories }) as {
      collections: { folder?: string; files?: { file: string }[] }[];
    };
    const targets = config.collections.flatMap((c) =>
      c.folder ? [c.folder] : (c.files ?? []).map((x) => x.file),
    );
    expect(targets).toContain('source/src/content/posts');
    const roots = ['src/content', 'src/data'].map((r) => path.join(ROOT, r));
    for (const t of targets) {
      const abs = path.join(PROJECT, t);
      expect(
        roots.some((r) => abs.startsWith(r)),
        t,
      ).toBe(true);
    }
  });

  it.each(files.map((f) => [path.relative(ROOT, f), f]))('%s', (_n, f) => {
    let text = readFileSync(f, 'utf8');
    // Policies record removed wording in the frontmatter `changes` list (not shown on the page).
    // Skip that list only; name, subtitle, alt and seoDescription are user-facing and stay checked.
    if (f.endsWith('.md'))
      text = text.replace(/^changes:\r?\n(?:[ \t].*\r?\n|-(?!--).*\r?\n|\r?\n)*/m, '');
    expect(findClaims(text)).toEqual([]);
  });
});
