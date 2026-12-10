import { Analytics, ConsentBanner } from '@chirag127/consent';
import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteShell } from '@/components/shell/SiteShell';
import { ANALYTICS } from '@/lib/ads';
import { SEO_SITE } from '@/lib/seo';
import { PRIVACY_URL } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site: SEO_SITE });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny kit theme script that prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <SiteShell>{children}</SiteShell>
        <ConsentBanner privacyHref={PRIVACY_URL} />
        <Analytics {...ANALYTICS} />
      </body>
    </html>
  );
}
