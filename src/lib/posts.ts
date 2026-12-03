import { getCollection, render, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export type PostSummary = {
  id: string;
  href: string;
  title: string;
  description: string;
  tags: string[];
  date: Date;
  minutes: string;
  words: number;
};

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getPostSummaries(): Promise<PostSummary[]> {
  const posts = await getPosts();
  return Promise.all(
    posts.map(async (post) => {
      const { remarkPluginFrontmatter: fm } = await render(post);
      return {
        id: post.id,
        href: `/blog/${post.id}/`,
        title: post.data.title,
        description: post.data.description,
        tags: post.data.tags,
        date: post.data.pubDate,
        minutes: shortMinutes(fm.minutesRead),
        words: fm.wordCount ?? 0,
      };
    }),
  );
}

export function shortMinutes(text?: string) {
  return (text ?? '').replace(/\s*read$/, '') || '1 min';
}

const pad = (n: number) => String(n).padStart(2, '0');

export const fullDate = (d: Date) => `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
export const shortDate = (d: Date) => `${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
