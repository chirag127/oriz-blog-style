import {
  articleJsonLd,
  breadcrumbListJsonLd,
  faqPageJsonLd,
  JsonLd,
  type JsonLdObject,
} from '@chirag127/seo';
import { CalendarCheck, Clock, ListTree } from 'lucide-react';
import Link from 'next/link';
import { InlineAd, PageAds } from '@/components/ads/PageAds';
import { mdxComponents } from '@/components/mdx/components';
import type { Post } from '@/lib/content/load';
import { relatedPosts } from '@/lib/content/query';
import { extractFaq } from '@/lib/faq';
import { compilePost, type TocEntry } from '@/lib/mdx/render';
import { AUTHOR_NAME, absoluteUrl, formatDate, SITE_NAME } from '@/lib/site';
import { categoryHref, getCategory, getSubcategory, subcategoryHref } from '@/lib/taxonomy';
import { Crumbs } from './Crumbs';
import { PostCard } from './PostCard';
import { TocNav } from './TocNav';

function InlineToc({ toc }: { readonly toc: readonly TocEntry[] }) {
  if (toc.length < 3) return null;
  return (
    <details
      open
      className="my-6 rounded-lg border bg-card p-4 text-card-foreground"
      data-pagefind-ignore="all"
    >
      <summary className="flex cursor-pointer items-center gap-2 font-semibold">
        <ListTree className="size-4" aria-hidden="true" />
        Contents
      </summary>
      <ol className="mt-3 grid gap-1 text-sm">
        {toc
          .filter((item) => item.depth === 2)
          .map((item) => (
            <li key={item.url}>
              <a
                href={item.url}
                className="rounded-sm text-muted-foreground hover:text-foreground hover:underline"
              >
                {item.title}
              </a>
            </li>
          ))}
      </ol>
    </details>
  );
}

function hostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** A post: breadcrumbs, title, TL;DR, contents, the MDX body, sources, related posts and the right TOC. */
export async function PostView({ post, posts }: { readonly post: Post; readonly posts: readonly Post[] }) {
  const category = getCategory(post.category);
  const sub = getSubcategory(post.category, post.subcategory);
  if (!category || !sub) throw new Error(`${post.file}: taxonomy entry missing`);
  const { Content, toc } = await compilePost(post.file, post.body);
  const components = mdxComponents();
  const related = relatedPosts(post, posts, 4);
  const pillar =
    post.type === 'pillar'
      ? undefined
      : posts.find(
          (item) => item.category === post.category && item.type === 'pillar' && item.slug !== post.slug,
        );
  const faq = extractFaq(post.body);
  const url = absoluteUrl(`/${post.slug}/`);

  const crumbs = [
    { title: 'Blog', href: 'https://oriz.in/blog/' },
    { title: 'Style', href: '/' },
    { title: category.short, href: categoryHref(category.id) },
    { title: sub.title, href: subcategoryHref(category.id, sub.id) },
  ];
  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      publisherName: 'Oriz',
      image: absoluteUrl('/og-default.png'),
    }),
    breadcrumbListJsonLd([
      { name: 'Blog', url: 'https://oriz.in/blog/' },
      { name: 'Style', url: absoluteUrl('/') },
      { name: category.short, url: absoluteUrl(categoryHref(category.id)) },
      { name: sub.title, url: absoluteUrl(subcategoryHref(category.id, sub.id)) },
      { name: post.title, url },
    ]),
  ];
  if (faq.length > 0) jsonLd.push(faqPageJsonLd(faq));

  return (
    <PageAds sensitive={post.sensitive}>
      <JsonLd data={jsonLd} />
      <div className="mx-auto w-full max-w-6xl xl:grid xl:grid-cols-[minmax(0,1fr)_15rem] xl:gap-10">
        <article className="mx-auto w-full min-w-0 max-w-3xl" data-pagefind-body>
          <Crumbs items={crumbs} />
          <header className="mt-4">
            {post.type === 'pillar' && (
              <p className="mb-2 text-sm font-medium text-muted-foreground" data-pagefind-ignore="all">
                Pillar guide
              </p>
            )}
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-lg text-muted-foreground">{post.description}</p>
            <div
              className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground"
              data-pagefind-ignore="all"
            >
              <span>By {post.author}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-4" aria-hidden="true" />
                {post.readingMinutes} min read
              </span>
              <span>Updated {formatDate(post.updated)}</span>
              <span className="inline-flex items-center gap-1">
                <CalendarCheck className="size-4" aria-hidden="true" />
                Facts last checked {formatDate(post.lastChecked)}
              </span>
            </div>
          </header>

          <section aria-labelledby="tldr-title" className="mt-6 rounded-lg border bg-muted/50 p-4">
            <h2 id="tldr-title" className="text-base font-semibold">
              TL;DR
            </h2>
            <p className="mt-1 leading-relaxed">{post.tldr}</p>
          </section>

          {pillar && (
            <p className="mt-4 text-sm" data-pagefind-ignore="all">
              Part of the pillar guide{' '}
              <Link href={`/${pillar.slug}/`} className="font-medium underline underline-offset-4">
                {pillar.title}
              </Link>
              .
            </p>
          )}

          <InlineToc toc={toc} />

          <div className="oz-prose prose prose-neutral max-w-none dark:prose-invert sm:prose-lg prose-a:underline-offset-4 prose-table:text-base">
            <Content components={components} />
          </div>

          {post.sources.length > 0 && (
            <section
              aria-labelledby="sources-title"
              className="mt-10 border-t pt-6"
              data-pagefind-ignore="all"
            >
              <h2 id="sources-title" className="text-xl font-semibold">
                Primary sources
              </h2>
              <ol className="mt-3 grid list-decimal gap-1 pl-6 text-sm">
                {post.sources.map((source) => (
                  <li key={source} className="[overflow-wrap:anywhere]">
                    <a
                      href={source}
                      rel="noopener"
                      className="underline underline-offset-4 hover:no-underline"
                    >
                      {hostname(source)}
                    </a>
                    <span className="text-muted-foreground"> ({source})</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section
            aria-label="About this post"
            className="mt-8 rounded-lg border p-4 text-sm text-muted-foreground"
            data-pagefind-ignore="all"
          >
            Written by {AUTHOR_NAME} for {SITE_NAME}. General information only, not medical, legal or
            financial advice. Rules and prices change, so check the official source before you act. Published{' '}
            {formatDate(post.published)}.{post.sensitive ? ' This page shows no ads.' : ''}
          </section>

          <InlineAd sensitive={post.sensitive} />

          {related.length > 0 && (
            <section aria-labelledby="related-title" className="mt-10" data-pagefind-ignore="all">
              <h2 id="related-title" className="text-xl font-semibold">
                Related guides
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <PostCard key={item.slug} post={item} />
                ))}
              </div>
            </section>
          )}
        </article>
        <aside className="hidden xl:block" aria-label="Table of contents">
          <div className="sticky top-6 max-h-[calc(100svh-3rem)] overflow-y-auto pb-6">
            <TocNav toc={toc} />
          </div>
        </aside>
      </div>
    </PageAds>
  );
}
