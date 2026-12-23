import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One folder per project, one Markdown file per language:
 * src/content/projects/<slug>/en.md and src/content/projects/<slug>/id.md
 */
const projects = defineCollection({
  loader: glob({ pattern: '*/{en,id}.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      category: z.string(),
      role: z.string(),
      period: z.coerce.string(),
      status: z.coerce.string(),
      stack: z.array(z.string()).min(1),
      /** Used by the filter buttons on the home page. */
      tags: z.array(z.string()).default([]),
      highlights: z.array(z.string()).default([]),
      metrics: z.array(z.object({ value: z.coerce.string(), label: z.string() })).default([]),
      featured: z.boolean().default(true),
      order: z.number().default(99),
      cover: image().optional(),
      gallery: z.array(z.object({ src: image(), caption: z.string().optional() })).default([]),
    }),
});

export const collections = { projects };
