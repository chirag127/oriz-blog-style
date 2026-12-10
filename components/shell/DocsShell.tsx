'use client';

import { SiteShell as KitShell, type SiteFooterProps, type SiteNav } from '@chirag127/layout';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ReactNode, useCallback } from 'react';
import { BASE_PATH, SITE_NAME, withBase } from '@/lib/site';

interface DocsShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly children: ReactNode;
}

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
    aria-hidden="true"
  >
    ST
  </span>
);

/** Client wrapper around the oriz-kit shell: reads the current path and passes next/link. */
export function DocsShell({ nav, footer, children }: DocsShellProps) {
  // usePathname() has no basePath, which matches the nav hrefs.
  const pathname = usePathname() ?? '/';
  // Pagefind results already carry /blog/style/; sidebar fallback items are paths inside this site.
  const onNavigate = useCallback((url: string) => {
    const full = /^(?:[a-z]+:)?\/\//i.test(url) || url.startsWith(`${BASE_PATH}/`) ? url : withBase(url);
    window.location.assign(full);
  }, []);
  return (
    <div className="oriz-shell">
      <KitShell
        brand={{ name: SITE_NAME, href: '/', icon: BRAND_ICON }}
        nav={nav}
        currentPath={pathname}
        linkComponent={Link}
        footer={footer}
        contentWidth="full"
        search={{
          bundlePath: `${BASE_PATH}/pagefind/`,
          placeholder: 'Search style guides',
          label: 'Search style guides',
          onNavigate,
        }}
      >
        {children}
      </KitShell>
    </div>
  );
}
