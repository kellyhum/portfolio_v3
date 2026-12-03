import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const date = z.preprocess((v) => {
  if (typeof v === 'string') {
    const m = v.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  }
  return v;
}, z.coerce.date());

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    pubDate: date,
    updatedDate: date.optional(),
    tags: z
      .array(z.string())
      .default([])
      .transform((t) => t.map((s) => s.trim().toLowerCase()).filter(Boolean)),
    tldr: z.array(z.string()).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
