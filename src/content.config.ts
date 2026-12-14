import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(165),
      locale: z.enum(['en', 'id']),
      translationKey: z.string(),
      category: z.enum([
        'fat-loss',
        'metabolic-health',
        'healthy-aging',
        'nutrition',
        'muscle-mass',
      ]),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      readingTime: z.string(),
      coverImage: image(),
      coverAlt: z.string(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { articles };
