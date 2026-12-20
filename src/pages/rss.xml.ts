import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../lib/blog';
import { siteName } from '../data/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();

  return rss({
    title: siteName,
    description: 'Tulisan dan tutorial tentang web development.',
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
  });
}
