'use client';

import { AnchorProvider, TOCItem } from 'fumadocs-core/toc';
import type { TocEntry } from '@/lib/mdx/render';

/** Right-sidebar table of contents. Highlights the heading in view (fumadocs-core headless TOC). */
export function TocNav({ toc }: { readonly toc: readonly TocEntry[] }) {
  if (toc.length === 0) return null;
  return (
    <AnchorProvider toc={toc.map((item) => ({ ...item }))} single>
      <nav aria-label="On this page" className="text-sm" data-pagefind-ignore="all">
        <p className="mb-2 font-semibold">On this page</p>
        <ul className="flex flex-col gap-0.5 border-l">
          {toc.map((item) => (
            <li key={item.url}>
              <TOCItem
                href={item.url}
                className={`-ml-px block border-l-2 border-transparent py-1 text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-foreground data-[active=true]:font-medium data-[active=true]:text-foreground ${
                  item.depth === 3 ? 'pl-6' : 'pl-3'
                }`}
              >
                {item.title}
              </TOCItem>
            </li>
          ))}
        </ul>
      </nav>
    </AnchorProvider>
  );
}
