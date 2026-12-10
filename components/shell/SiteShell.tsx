// Server component: builds the left sidebar (this hub's categories and subcategories) from the posts
// at build time. Only subcategories that have posts are listed.
import type { NavGroup, SiteNav } from '@chirag127/layout';
import type { ReactNode } from 'react';
import { getPosts } from '@/lib/content/load';
import { activeCategories, activeSubcategories } from '@/lib/content/query';
import { PRIVACY_URL, REPO_URL, SITE_NAME } from '@/lib/site';
import { categoryHref, subcategoryHref } from '@/lib/taxonomy';
import { DocsShell } from './DocsShell';

function buildNav(): SiteNav {
  const posts = getPosts();
  const groups: NavGroup[] = activeCategories(posts).map(({ category }) => ({
    title: category.short,
    items: activeSubcategories(posts, category).map(({ sub, count }) => ({
      title: sub.title,
      href: subcategoryHref(category.id, sub.id),
      badge: count,
    })),
    hub: { title: `All ${category.short.toLowerCase()}`, href: categoryHref(category.id) },
  }));
  return {
    label: 'Style hub',
    items: [{ title: 'Style home', href: '/' }],
    groups,
    bottomItems: [
      { title: 'Glossary', href: '/glossary/' },
      { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
    ],
  };
}

export function SiteShell({ children }: { readonly children: ReactNode }) {
  const posts = getPosts();
  const year = new Date().getFullYear();
  return (
    <DocsShell
      nav={buildNav()}
      footer={{
        brandName: SITE_NAME,
        tagline:
          'Sourced guides on clothes, accessories, jewellery, skincare, grooming and safe shopping in India.',
        columns: [
          {
            title: 'Categories',
            items: activeCategories(posts).map(({ category }) => ({
              title: category.short,
              href: categoryHref(category.id),
            })),
          },
          {
            title: 'More',
            items: [
              { title: 'Glossary', href: '/glossary/' },
              { title: 'All blog hubs', href: 'https://oriz.in/blog/' },
              { title: 'Privacy policy', href: PRIVACY_URL },
              { title: 'Source code (MIT)', href: REPO_URL },
            ],
          },
        ],
        bottom: `© ${year} Oriz by Chirag Singhal. General information, not medical, legal or financial advice.`,
      }}
    >
      {children}
    </DocsShell>
  );
}
