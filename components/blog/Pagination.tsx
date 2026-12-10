import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { listingPath } from '@/lib/routes';

interface PaginationProps {
  readonly base: string;
  readonly page: number;
  readonly pages: number;
}

const LINK =
  'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-md border px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export function Pagination({ base, page, pages }: PaginationProps) {
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pages" className="mt-8 flex flex-wrap items-center gap-2" data-pagefind-ignore="all">
      {page > 1 && (
        <Link href={listingPath(base, page - 1)} rel="prev" className={LINK}>
          <ChevronLeft className="size-4" aria-hidden="true" />
          Newer
        </Link>
      )}
      {Array.from({ length: pages }, (_, index) => index + 1).map((n) =>
        n === page ? (
          <span
            key={n}
            aria-current="page"
            className={`${LINK} bg-primary text-primary-foreground hover:bg-primary`}
          >
            {n}
          </span>
        ) : (
          <Link key={n} href={listingPath(base, n)} className={LINK} aria-label={`Page ${n}`}>
            {n}
          </Link>
        ),
      )}
      {page < pages && (
        <Link href={listingPath(base, page + 1)} rel="next" className={LINK}>
          Older
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
