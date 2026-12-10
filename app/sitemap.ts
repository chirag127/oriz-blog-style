import { buildSitemap, type SitemapPage } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { getPosts } from '@/lib/content/load';
import { routePaths } from '@/lib/routes';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPosts();
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const pages: SitemapPage[] = [{ path: '' }, { path: 'glossary/' }];
  for (const path of routePaths(posts)) {
    const post = path.length === 1 ? bySlug.get(path[0] ?? '') : undefined;
    pages.push(post ? { path: `${post.slug}/`, lastModified: post.updated } : { path: `${path.join('/')}/` });
  }
  return buildSitemap(pages, { baseUrl: SITE_URL });
}
