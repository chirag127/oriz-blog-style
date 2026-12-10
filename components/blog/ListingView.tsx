import Link from 'next/link';
import type { ReactNode } from 'react';
import { InlineAd, PageAds } from '@/components/ads/PageAds';
import type { Post } from '@/lib/content/load';
import { pageCount, paginate } from '@/lib/content/query';
import { PAGE_SIZE } from '@/lib/site';
import { type CrumbItem, Crumbs } from './Crumbs';
import { Pagination } from './Pagination';
import { PostCard } from './PostCard';

export interface Chip {
  readonly title: string;
  readonly href: string;
  readonly count: number;
}

interface ListingViewProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly CrumbItem[];
  /** All posts in this listing, already sorted. */
  readonly posts: readonly Post[];
  readonly page: number;
  /** Listing URL inside the site (page 1). */
  readonly base: string;
  readonly chips?: readonly Chip[];
  readonly chipsLabel?: string;
  readonly showCategory?: boolean;
  readonly intro?: ReactNode;
}

/** A category, subcategory or home listing page with pillar guides first and numbered pages. */
export function ListingView(props: ListingViewProps) {
  const {
    title,
    description,
    crumbs,
    posts,
    page,
    base,
    chips = [],
    chipsLabel,
    showCategory = true,
    intro,
  } = props;
  const pages = pageCount(posts.length, PAGE_SIZE);
  const shown = paginate(posts, page, PAGE_SIZE);
  return (
    <PageAds sensitive={false}>
      <div className="mx-auto w-full max-w-4xl">
        <Crumbs items={crumbs} />
        <header className="mt-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
            {page > 1 && <span className="text-muted-foreground"> (page {page})</span>}
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">{description}</p>
          {intro}
        </header>
        {chips.length > 0 && (
          <nav aria-label={chipsLabel ?? 'Topics'} className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li key={chip.href}>
                  <Link
                    href={chip.href}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {chip.title}
                    <span className="text-xs tabular-nums text-muted-foreground">{chip.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <section aria-label="Posts" className="mt-8 grid gap-4">
          {shown.map((post) => (
            <PostCard key={post.slug} post={post} showCategory={showCategory} />
          ))}
        </section>
        <Pagination base={base} page={page} pages={pages} />
        <InlineAd sensitive={false} />
      </div>
    </PageAds>
  );
}
