import { JsonLd, webSiteJsonLd } from '@chirag127/seo';
import Link from 'next/link';
import { ListingView } from '@/components/blog/ListingView';
import { getPosts } from '@/lib/content/load';
import { activeCategories } from '@/lib/content/query';
import { pageMetadata } from '@/lib/seo';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site';
import { categoryHref } from '@/lib/taxonomy';

export const metadata = pageMetadata({ title: SITE_NAME, description: SITE_DESCRIPTION, path: '/' });

export default function HomePage() {
  const posts = getPosts();
  const categories = activeCategories(posts);
  const pillars = posts.filter((post) => post.type === 'pillar');
  return (
    <>
      <JsonLd
        data={webSiteJsonLd({
          name: SITE_NAME,
          url: SITE_URL,
          description: SITE_DESCRIPTION,
          inLanguage: 'en-IN',
        })}
      />
      <ListingView
        title={SITE_TAGLINE}
        description={`${SITE_DESCRIPTION} ${posts.length} guides, each with primary sources and a last-checked date.`}
        crumbs={[{ title: 'Blog', href: 'https://oriz.in/blog/' }, { title: 'Style' }]}
        posts={posts}
        page={1}
        base="/"
        chips={categories.map(({ category, count }) => ({
          title: category.short,
          href: categoryHref(category.id),
          count,
        }))}
        chipsLabel="Categories"
        intro={
          pillars.length > 0 && (
            <section aria-labelledby="pillars-title" className="mt-8">
              <h2 id="pillars-title" className="text-xl font-semibold">
                Start with a pillar guide
              </h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {pillars.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/${post.slug}/`}
                      className="block h-full rounded-lg border p-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-xl font-semibold">Latest guides</h2>
            </section>
          )
        }
      />
    </>
  );
}
