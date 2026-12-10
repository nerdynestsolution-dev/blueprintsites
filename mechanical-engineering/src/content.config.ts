import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      credentials: z.string(),
      role: z.string(),
      department: z.enum(['Leadership', 'Mechanical', 'BIM & Design']),
      education: z.string(),
      registration: z.string(),
      order: z.number(),
      headshot: image().optional(),
      badge: z.string().optional(),
      dossierId: z.string().optional(),
      yearsExperience: z.string().optional(),
      shortBio: z.string().optional(),
      specializations: z.array(z.string()).optional(),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortSummary: z.string(),
      icon: z.string(),
      deliverables: z.array(z.string()),
      order: z.number(),
      disciplineCode: z.string().optional(),
      disciplineTag: z.string().optional(),
      specBadge: z.string().optional(),
      highlights: z.array(z.string()).optional(),
      tags: z.array(z.string()).optional(),
      featuredDark: z.boolean().optional(),
      image: image().optional(),
      imageCaption: z.string().optional(),
    }),
});

const markets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/markets' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      typicalProjects: z.array(z.string()),
      image: image().optional(),
      order: z.number(),
      sectorCode: z.string().optional(),
      sectorTag: z.string().optional(),
      icon: z.string().optional(),
      complianceBadge: z.string().optional(),
      standards: z.array(z.string()).optional(),
      featuredWide: z.boolean().optional(),
      imageCaption: z.string().optional(),
      benchmark: z
        .object({
          ach: z.string(),
          redundancy: z.string(),
          acoustics: z.string(),
          euiRange: z.string(),
          primaryStandard: z.string(),
        })
        .optional(),
    }),
});

export const collections = { people, services, markets };
