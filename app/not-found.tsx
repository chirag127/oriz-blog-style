import type { Metadata } from 'next';
import Link from 'next/link';
import { getPosts } from '@/lib/content/load';
import { activeCategories } from '@/lib/content/query';
import { categoryHref } from '@/lib/taxonomy';

export const metadata: Metadata = {
  title: 'Page not found | Oriz Style',
  description: 'This page does not exist. Pick a category of style guides instead.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">This page does not exist. Try the search, or one of these:</p>
      <ul className="mt-6 grid gap-2">
        <li>
          <Link className="font-medium underline-offset-4 hover:underline" href="/">
            Style home
          </Link>
        </li>
        {activeCategories(getPosts()).map(({ category }) => (
          <li key={category.id}>
            <Link className="font-medium underline-offset-4 hover:underline" href={categoryHref(category.id)}>
              {category.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
