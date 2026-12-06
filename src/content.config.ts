import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Knowledge-base articles: src/content/insights/<lang>/<slug>.md
 * Entry id = "<lang>/<slug>". The sitemap endpoint reads the same files, keep the layout.
 */
const insights = defineCollection({
  loader: glob({ pattern: '{nl,en}/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().min(140).max(160),
    /** Same value on the Dutch and the English version of an article. */
    translationKey: z.string(),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    /** Key of `photos` in src/data/photos.ts. */
    cover: z.enum([
      'heroCanal',
      'rowHouses',
      'apartments',
      'mixedUse',
      'complex',
      'facadeDetail',
      'keys',
      'signing',
      'conversation',
      'tenantLiving',
      'cologne',
      'dutchCityAerial',
      'bikesStreet',
      'planning',
    ]),
    /** The direct answer in 40–60 words. */
    summary: z.string(),
    takeaways: z.array(z.string()).min(3).max(4),
    readingMinutes: z.number().int().positive(),
  }),
});

export const collections = { insights };
