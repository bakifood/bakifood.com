import type { ImageMetadata } from 'astro';

const productImages = import.meta.glob<{ default: ImageMetadata }>('../assets/products/*.jpg', {
  eager: true,
});

/** Product image by file name, e.g. "set-qua-tet-khai-hoa-phu-quy-1.jpg". Throws at build if missing. */
export function productImage(file: string): ImageMetadata {
  const mod = productImages[`../assets/products/${file}`];
  if (!mod) throw new Error(`Image not found in src/assets/products: ${file}`);
  return mod.default;
}

const partnerImages = import.meta.glob<{ default: ImageMetadata }>('../assets/partners/*.png', {
  eager: true,
});

/** Partner logo by file name (src/data/partners.json). Throws at build if missing. */
export function partnerImage(file: string): ImageMetadata {
  const mod = partnerImages[`../assets/partners/${file}`];
  if (!mod) throw new Error(`Image not found in src/assets/partners: ${file}`);
  return mod.default;
}
