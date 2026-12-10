import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const menu = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/menu' }),
  schema: z.object({
    title: z.string(),
    koreanTitle: z.string().optional(),
    category: z.enum([
      'korean-fusion',
      'house-drinks',
      'sip-specials',
      'shots',
      'essentials',
      'wine',
      'beer',
      'cocktails',
      'combos',
    ]),
    price: z.string(),
    description: z.string().optional(),
    spicyLevel: z.number().min(0).max(3).optional(), // 0: None, 1: Mild, 2: Spicy, 3: Fiery (Kitchen dishes only)
    isPopular: z.boolean().default(false),
    isLateNight: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
    dietary: z.array(z.string()).default([]), // Vegetarian, Gluten-Free Friendly, etc.
    order: z.number().default(99),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    dayOfWeek: z.string().optional(), // For recurring: e.g. "Tuesday", "Friday"
    date: z.string().optional(), // For special events: e.g. "2026-10-18"
    time: z.string(),
    category: z.string().default('special'),
    specials: z.string(),
    isFeatured: z.boolean().default(false),
    badge: z.string(),
    order: z.number().default(99),
  }),
});

export const collections = { menu, events };
