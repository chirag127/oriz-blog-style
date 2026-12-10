import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

export interface CrumbItem {
  readonly title: string;
  /** A path inside this site, or an absolute URL. The last item is the current page. */
  readonly href?: string;
}

/** Breadcrumb trail: Blog > Style > Category > Subcategory. */
export function Crumbs({ items }: { readonly items: readonly CrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground" data-pagefind-ignore="all">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.title}-${item.href ?? ''}`} className="inline-flex items-center gap-1">
              {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
              {last || !item.href ? (
                <span
                  aria-current={last ? 'page' : undefined}
                  className={last ? 'text-foreground' : undefined}
                >
                  {item.title}
                </span>
              ) : item.href.startsWith('http') ? (
                <a href={item.href} className="rounded-sm hover:text-foreground hover:underline">
                  {item.title}
                </a>
              ) : (
                <Link href={item.href} className="rounded-sm hover:text-foreground hover:underline">
                  {item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
