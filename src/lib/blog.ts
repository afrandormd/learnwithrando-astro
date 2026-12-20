import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

// Draft tampil saat dev, tapi disembunyikan di build produksi
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// timeZone UTC supaya tanggal nggak mundur sehari di zona waktu tertentu
export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d);


// "AI Agent" -> "ai-agent"
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export interface Category {
  slug: string;
  name: string;
  count: number;
}

// Kategori diurutkan dari yang tulisannya paling banyak
export function getCategories(posts: CollectionEntry<'blog'>[]): Category[] {
  const map = new Map<string, Category>();

  for (const p of posts) {
    const name = p.data.category;
    if (!name) continue;

    const slug = slugify(name);
    const found = map.get(slug);
    if (found) found.count++;
    else map.set(slug, { slug, name, count: 1 });
  }

  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
