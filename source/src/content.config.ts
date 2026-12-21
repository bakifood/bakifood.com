import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import categories from './data/categories.json';

const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];
const slug = z.string().regex(/^[a-z0-9-]{1,120}$/);

// The CMS writes "/assets/products/x.jpg" when an image is picked from "Tệp dùng chung" (the
// shared folder) and "../../assets/products/x.jpg" from the entry folder. Both mean
// src/assets/products/x.jpg; rewrite the first form so image() resolves it relative to the entry.
const cmsPath = (v: unknown) =>
  typeof v === 'string' && /^\/assets\/(products|posts)\/[^/]+$/.test(v) ? `../..${v}` : v;

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      subtitle: z.string().optional(),
      categories: z.array(z.enum(categorySlugs)).min(1),
      images: z
        .array(z.object({ src: z.preprocess(cmsPath, image()), alt: z.string().min(1) }))
        .min(1),
      spec: z.string().optional(),
      // Retail prices incl. VAT (CEO 21/12/2026, reverses Q3): one row per gift-set variant, or one
      // row with a unit ("/túi 500g"). Display only: no cart, no online ordering.
      prices: z
        .array(
          z.object({
            variant: z.string().min(1).max(120).optional(),
            price: z.number().int().positive().max(1_000_000_000),
            unit: z.string().min(1).max(40).optional(),
            detail: z.string().min(1).max(200).optional(),
          }),
        )
        .default([]),
      ingredients: z.string().optional(),
      benefits: z.string().optional(),
      storage: z.string().optional(),
      seasonal: z.enum(['tet', 'trung-thu']).nullable().default(null),
      featured: z.boolean().default(false),
      order: z.number().int().default(100),
      related: z.array(reference('products')).default([]),
      oldSlugs: z.array(slug).default([]),
      seoDescription: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const policies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/policies' }),
  schema: z.object({
    title: z.string().min(1),
    order: z.number().int(),
    updated: z.coerce.date(),
    sourceUrl: z.url(),
    changes: z
      .array(
        z.object({
          type: z.enum(['bỏ', 'sửa']),
          before: z.string(),
          after: z.string(),
          reason: z.string(),
        }),
      )
      .default([]),
  }),
});

// News (F9). Written by staff through the CMS; "Tin tức" shows in the menu only when at
// least one post is published (draft: false).
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1).max(150),
      date: z.coerce.date(),
      cover: z.preprocess(cmsPath, image()),
      coverAlt: z.string().min(1).max(200),
      description: z.string().max(300).optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { products, policies, posts };
