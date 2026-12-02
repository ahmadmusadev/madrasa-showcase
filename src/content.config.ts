import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tabs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/tabs' }),
  schema: z.object({
    slug: z.string(),
    title_ur: z.string(),
    order: z.number(),
    roles: z.array(z.string()),
    summary_ur: z.string(),
    desktop_screenshot: z.string(),
    mobile_screenshot: z.string(),
    dark_screenshot: z.string().optional()
  })
});

export const collections = { tabs };
