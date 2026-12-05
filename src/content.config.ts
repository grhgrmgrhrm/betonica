import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const servicesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string(),
    label: z.string(),
    order: z.number(),
    category: z.enum(['beton', 'diagnostika', 'inzheneriya', 'vodoemy']),
    cta: z.string().default('Получить расчёт'),
    badge: z.string().optional(),
    related: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

export const collections = {
  services: servicesCollection,
};
