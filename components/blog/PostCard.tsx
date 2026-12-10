import { Clock } from 'lucide-react';
import Link from 'next/link';
import type { Post } from '@/lib/content/load';
import { formatDate } from '@/lib/site';
import { categoryHref, getCategory } from '@/lib/taxonomy';

/** One post in a listing: title, summary, type, reading time and last update. */
export function PostCard({
  post,
  showCategory = true,
}: {
  readonly post: Post;
  readonly showCategory?: boolean;
}) {
  const category = getCategory(post.category);
  return (
    <article className="group relative rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:border-foreground/30 hover:bg-accent/40 motion-safe:transition-shadow motion-safe:hover:shadow-sm">
      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {post.type === 'pillar' && (
          <span className="rounded-full bg-primary px-2 py-0.5 font-medium text-primary-foreground">
            Pillar guide
          </span>
        )}
        {showCategory && category && (
          <Link
            href={categoryHref(category.id)}
            className="relative z-10 rounded-sm hover:text-foreground hover:underline"
          >
            {category.short}
          </Link>
        )}
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" aria-hidden="true" />
          {post.readingMinutes} min read
        </span>
        <span>Updated {formatDate(post.updated)}</span>
      </div>
      <h3 className="text-lg font-semibold leading-snug">
        <Link
          href={`/${post.slug}/`}
          className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
    </article>
  );
}
