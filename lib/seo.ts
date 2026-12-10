import { buildMetadata, type PageInput, type SiteConfig } from '@chirag127/seo';
import type { Metadata } from 'next';
import { BASE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';

export const SEO_SITE: SiteConfig = {
  name: SITE_NAME,
  url: SITE_URL,
  tagline: SITE_TAGLINE,
  description: SITE_DESCRIPTION,
  locale: 'en_IN',
  defaultOgImage: 'og-default.png',
  icons: { icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }] },
  manifest: false,
};

/** Site paths start with "/" in this repo; the kit resolves them against SITE_URL, so drop the slash. */
export function seoPath(path: string): string {
  return path.replace(/^\/+/, '');
}

export function pageMetadata(page: PageInput): Metadata {
  const metadata = buildMetadata({ site: SEO_SITE, page: { ...page, path: seoPath(page.path ?? '/') } });
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { 'application/rss+xml': [{ url: `${SITE_URL}feed.xml`, title: `${SITE_NAME} RSS feed` }] },
    },
  };
}
