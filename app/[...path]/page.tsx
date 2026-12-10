import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ListingView } from '@/components/blog/ListingView';
import { PostView } from '@/components/blog/PostView';
import { getPosts } from '@/lib/content/load';
import { activeSubcategories, inCategory, inSubcategory } from '@/lib/content/query';
import { listingPath, type Route, resolveRoute, routePaths } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { SITE_DESCRIPTION, SITE_NAME } from '@/lib/site';
import { categoryHref, subcategoryHref } from '@/lib/taxonomy';

export const dynamicParams = false;

interface Props {
  readonly params: Promise<{ path: string[] }>;
}

export function generateStaticParams(): { path: string[] }[] {
  return routePaths(getPosts()).map((path) => ({ path }));
}

async function route(props: Props): Promise<Route> {
  const { path } = await props.params;
  const found = resolveRoute(path, getPosts());
  if (!found) notFound();
  return found;
}

function suffix(page: number): string {
  return page > 1 ? ` (page ${page})` : '';
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await route(props);
  switch (found.kind) {
    case 'post':
      return pageMetadata({
        title: found.post.title,
        description: found.post.description,
        path: `/${found.post.slug}/`,
        type: 'article',
        publishedTime: found.post.published,
        modifiedTime: found.post.updated,
        authors: [found.post.author],
        keywords: found.post.tags,
      });
    case 'home':
      return pageMetadata({
        title: `Latest guides${suffix(found.page)}`,
        description: SITE_DESCRIPTION,
        path: listingPath('/', found.page),
      });
    case 'category':
      return pageMetadata({
        title: `${found.category.title}${suffix(found.page)}`,
        description: found.category.description,
        path: listingPath(categoryHref(found.category.id), found.page),
      });
    case 'subcategory':
      return pageMetadata({
        title: `${found.sub.title}: ${found.category.short}${suffix(found.page)}`,
        description: `${found.sub.title} guides in ${found.category.title.toLowerCase()}. ${found.category.description}`,
        path: listingPath(subcategoryHref(found.category.id, found.sub.id), found.page),
      });
  }
}

export default async function CatchAllPage(props: Props) {
  const found = await route(props);
  const posts = getPosts();
  const blog = { title: 'Blog', href: 'https://oriz.in/blog/' };
  switch (found.kind) {
    case 'post':
      return <PostView post={found.post} posts={posts} />;
    case 'home':
      return (
        <ListingView
          title={`Latest from ${SITE_NAME}`}
          description={SITE_DESCRIPTION}
          crumbs={[blog, { title: 'Style', href: '/' }, { title: `Page ${found.page}` }]}
          posts={posts}
          page={found.page}
          base="/"
        />
      );
    case 'category': {
      const { category } = found;
      return (
        <ListingView
          title={category.title}
          description={category.description}
          crumbs={[blog, { title: 'Style', href: '/' }, { title: category.short }]}
          posts={inCategory(posts, category.id)}
          page={found.page}
          base={categoryHref(category.id)}
          showCategory={false}
          chipsLabel="Subcategories"
          chips={activeSubcategories(posts, category).map(({ sub, count }) => ({
            title: sub.title,
            href: subcategoryHref(category.id, sub.id),
            count,
          }))}
        />
      );
    }
    case 'subcategory': {
      const { category, sub } = found;
      return (
        <ListingView
          title={sub.title}
          description={`${sub.title} guides in ${category.title.toLowerCase()}.`}
          crumbs={[
            blog,
            { title: 'Style', href: '/' },
            { title: category.short, href: categoryHref(category.id) },
            { title: sub.title },
          ]}
          posts={inSubcategory(posts, category.id, sub.id)}
          page={found.page}
          base={subcategoryHref(category.id, sub.id)}
          showCategory={false}
        />
      );
    }
  }
}
