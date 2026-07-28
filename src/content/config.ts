import { defineCollection, z } from 'astro:content';

// This is the SINGLE SOURCE OF TRUTH for what a tutorial JSON file looks like.
// Every file in src/content/tutorials/*.json is validated against this schema at
// build time. If a file is missing a required field, the build fails loudly —
// which is exactly what you want, so a broken tutorial never reaches Google.

const tutorials = defineCollection({
  type: 'data', // JSON/YAML data entries (not Markdown)
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    description: z.string(), // used for the meta description + social preview
    keywords: z.array(z.string()).default([]),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    updated: z.string(), // ISO date, e.g. "2026-07-27"
    coverImage: z.string().optional(),
    steps: z
      .array(
        z.object({
          heading: z.string(),
          body: z.string(),
          image: z.string().nullable().optional(),
          code: z.string().nullable().optional(),
        })
      )
      .min(1),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
  }),
});

export const collections = { tutorials };
