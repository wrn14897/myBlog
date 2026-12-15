import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Public category URLs from the old Gatsby site. `gatsby-node.js` slugged
 * categories with lodash `kebabCase`. Keep these values stable.
 */
const categorySlugs: Record<string, string> = {
  Hacking: 'hacking',
  Security: 'security',
  CTF: 'ctf',
  Algorithm: 'algorithm',
  PttBrain: 'ptt-brain',
  '🐳': '🐳',
  DevOps: 'dev-ops',
  'Design Pattern': 'design-pattern',
};

export function categorySlug(category: string) {
  return categorySlugs[category] ?? category.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function categoryPath(category: string) {
  return `/categories/${encodeURIComponent(categorySlug(category))}/`;
}

export function asDate(value: Date | string) {
  return value instanceof Date ? value : new Date(value);
}

export function isoDate(value: Date | string) {
  return asDate(value).toISOString().slice(0, 10);
}

export function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(asDate(value));
}

export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => data.draft !== true);
  return posts.sort((a, b) => asDate(b.data.date).valueOf() - asDate(a.data.date).valueOf());
}
