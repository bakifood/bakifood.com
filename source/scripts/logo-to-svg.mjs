#!/usr/bin/env node
// Convert the vector PDF logos in docs/brand/ to SVG with mupdf (WASM), crop to the
// drawn content, optimise with svgo, then check the SVG is safe (02-ky-thuat.md, 7).
// Also writes favicon.svg, favicon-32.png, apple-touch-icon.png and og-default.jpg,
// plus PNG previews in docs/tmp/logo-check/ for visual comparison with the originals.
//
// Usage (from source/):  node scripts/logo-to-svg.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as mupdf from 'mupdf';
import { optimize } from 'svgo';
import sharp from 'sharp';
import { findUnsafeSvg } from './lib/svg-safety.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BRAND = path.join(ROOT, '../docs/brand');
const OUT = path.join(ROOT, 'src/assets/brand');
const PUBLIC = path.join(ROOT, 'public');
const CHECK = path.join(ROOT, '../docs/tmp/logo-check');

const LOGOS = [
  {
    name: 'logo-main',
    pdf: 'logo-main/PDF logo Baki - main.pdf',
    png: 'logo-main/PNG main logo - main color.png',
  },
  {
    name: 'logo-non-slogan',
    pdf: 'logo-non-slogan/PDF logo Baki - non Slogan.pdf',
    png: 'logo-non-slogan/PNG main logo non slogan - main color.png',
  },
  {
    name: 'icon',
    pdf: 'icon/PDF logo Baki - icon.pdf',
    png: 'icon/PNG icon logo - main color.png',
  },
];

/** Bounding box (in PDF points) of non-transparent pixels, rendered at `scale`. */
function contentBox(page, scale = 8) {
  const pix = page.toPixmap(
    mupdf.Matrix.scale(scale, scale),
    mupdf.ColorSpace.DeviceRGB,
    false,
    false,
  );
  const w = pix.getWidth();
  const h = pix.getHeight();
  const n = pix.getNumberOfComponents(); // RGB on white
  const stride = pix.getStride();
  const px = pix.getPixels();
  let x0 = w;
  let y0 = h;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * stride + x * n;
      if (px[i] < 240 || px[i + 1] < 240 || px[i + 2] < 240) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  const [bx, by] = page.getBounds();
  if (x1 < 0) throw new Error('empty page');
  return {
    x: bx + x0 / scale,
    y: by + y0 / scale,
    width: (x1 - x0 + 1) / scale,
    height: (y1 - y0 + 1) / scale,
  };
}

function pageToSvg(page) {
  const buf = new mupdf.Buffer();
  const writer = new mupdf.DocumentWriter(buf, 'svg', 'text=path,no-reuse-images');
  const device = writer.beginPage(page.getBounds());
  page.run(device, mupdf.Matrix.identity);
  writer.endPage();
  writer.close();
  return new TextDecoder().decode(buf.asUint8Array());
}

function cropSvg(svg, box) {
  const round = (v) => Math.round(v * 100) / 100;
  const vb = `${round(box.x)} ${round(box.y)} ${round(box.width)} ${round(box.height)}`;
  return svg.replace(/<svg\b[^>]*>/, (tag) =>
    tag
      .replace(/\swidth="[^"]*"/, ` width="${round(box.width)}"`)
      .replace(/\sheight="[^"]*"/, ` height="${round(box.height)}"`)
      .replace(/\sviewBox="[^"]*"/, ` viewBox="${vb}"`),
  );
}

function recolor(svg, color) {
  return svg
    .replace(/fill="(?!none)[^"]*"/g, `fill="${color}"`)
    .replace(/stroke="(?!none)[^"]*"/g, `stroke="${color}"`)
    .replace(/fill:(?!none)[^;"]+/g, `fill:${color}`)
    .replace(/stroke:(?!none)[^;"]+/g, `stroke:${color}`);
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await mkdir(PUBLIC, { recursive: true });
  await mkdir(CHECK, { recursive: true });
  const results = [];
  for (const logo of LOGOS) {
    const doc = mupdf.Document.openDocument(
      await readFile(path.join(BRAND, logo.pdf)),
      'application/pdf',
    );
    const page = doc.loadPage(0);
    const box = contentBox(page);
    const raw = cropSvg(pageToSvg(page), box);
    const optimized = optimize(raw, {
      multipass: true,
      plugins: [
        'preset-default',
        'removeScripts',
        { name: 'removeAttrs', params: { attrs: ['on.*', 'xml:space'] } },
      ],
    });
    // Drop the full-page white background rectangle (non-slogan PDF has one)
    // so the logo works on any background.
    const data = optimized.data.replace(/<path fill="#fff" d="M0 [\d.]+h[\d.]+V0H0Z"\/>/g, '');
    const problems = findUnsafeSvg(data);
    if (problems.length) throw new Error(`${logo.name}: unsafe SVG: ${problems.join(', ')}`);
    const colors = [...new Set(data.match(/#[0-9a-fA-F]{3,6}\b/g) ?? [])];
    await writeFile(path.join(OUT, `${logo.name}.svg`), data);
    const white = recolor(data, '#fff');
    const black = recolor(data, '#000');
    await writeFile(path.join(OUT, `${logo.name}-white.svg`), white);
    await writeFile(path.join(OUT, `${logo.name}-black.svg`), black);

    // Visual check: render SVG next to the original PNG at the same width.
    const orig = sharp(path.join(BRAND, logo.png));
    const meta = await orig.metadata();
    const svgPng = await sharp(Buffer.from(data), { density: 300 })
      .resize({ width: meta.width })
      .png()
      .toBuffer({ resolveWithObject: true });
    await writeFile(path.join(CHECK, `${logo.name}-svg.png`), svgPng.data);
    await orig
      .clone()
      .png()
      .toFile(path.join(CHECK, `${logo.name}-original.png`));
    const origTrim = await orig.clone().trim().toBuffer({ resolveWithObject: true });
    const ratioSvg = box.width / box.height;
    const ratioPng = origTrim.info.width / origTrim.info.height;
    results.push({
      name: logo.name,
      ratioSvg: ratioSvg.toFixed(4),
      ratioPng: ratioPng.toFixed(4),
      diffPercent: ((Math.abs(ratioSvg - ratioPng) / ratioPng) * 100).toFixed(2),
      colors,
      bytes: data.length,
    });
    if (logo.name === 'icon') await writeIcons(data);
    if (logo.name === 'logo-main') await writeOgImage(data);
  }
  await writeFile(path.join(CHECK, 'result.json'), JSON.stringify(results, null, 2));
  console.table(results);
}

async function writeIcons(iconSvg) {
  await writeFile(path.join(PUBLIC, 'favicon.svg'), iconSvg);
  await sharp(Buffer.from(iconSvg), { density: 600 })
    .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(PUBLIC, 'favicon-32.png'));
  await sharp(Buffer.from(iconSvg), { density: 600 })
    .resize(140, 140, { fit: 'contain', background: '#ffffff' })
    .extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .png()
    .toFile(path.join(PUBLIC, 'apple-touch-icon.png'));
}

async function writeOgImage(logoSvg) {
  const logo = await sharp(Buffer.from(logoSvg), { density: 600 })
    .resize({ width: 640, height: 420, fit: 'inside' })
    .png()
    .toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#fffaf2' } })
    .composite([{ input: logo, gravity: 'center' }])
    .jpeg({ quality: 88 })
    .toFile(path.join(PUBLIC, 'og-default.jpg'));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
