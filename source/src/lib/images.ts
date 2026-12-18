import type { ImageMetadata } from 'astro';

// Imported product photos are .jpg; images uploaded through the CMS are converted to .webp.
const productImages = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

/**
 * Product image by file name or by any path ending in the file name (the CMS stores
 * "/assets/products/x.webp" in banners.json). Only files inside src/assets/products are used.
 * Throws at build if missing, so a wrong value never deploys.
 */
export function productImage(fileOrPath: string): ImageMetadata {
  const file = fileOrPath.split('/').pop() ?? '';
  const mod = productImages[`../assets/products/${file}`];
  if (!mod) throw new Error(`Image not found in src/assets/products: ${fileOrPath}`);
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
