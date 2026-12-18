import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import categories from './data/categories.json';

const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];
const slug = z.string().regex(/^[a-z0-9-]{1,120}$/);

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      subtitle: z.string().optional(),
      categories: z.array(z.enum(categorySlugs)).min(1),
      images: z.array(z.object({ src: image(), alt: z.string().min(1) })).min(1),
      spec: z.string().optional(),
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

export const collections = { products, policies };
