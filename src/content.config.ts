import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const post = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  category: z.string(),
  slug: z.string(),
  draft: z.boolean().default(false),
});

function markdown(base: string) {
  return glob({
    pattern: '**/*.md',
    base,
    generateId: ({ data, entry }) =>
      typeof data.slug === 'string' && data.slug.length > 0 ? data.slug : entry.replace(/\.md$/, ''),
  });
}

export const collections = {
  blog: defineCollection({
    loader: markdown('./src/content/blog'),
    schema: post,
  }),
  drafts: defineCollection({
    loader: markdown('./src/content/drafts'),
    schema: post,
  }),
};
