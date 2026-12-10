import { Crumbs } from '@/components/blog/Crumbs';
import { GLOSSARY, glossaryAnchor } from '@/lib/glossary';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Glossary of style, beauty and shopping terms',
  description:
    'Plain-language definitions of the label, standard and shopping terms used across the Oriz Style guides.',
  path: '/glossary/',
});

export default function GlossaryPage() {
  const entries = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  return (
    <div className="mx-auto w-full max-w-3xl">
      <Crumbs
        items={[
          { title: 'Blog', href: 'https://oriz.in/blog/' },
          { title: 'Style', href: '/' },
          { title: 'Glossary' },
        ]}
      />
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Glossary</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Short definitions of the terms used in these guides. In a post, tap an underlined term to see its
        definition.
      </p>
      <dl className="mt-8 grid gap-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            id={glossaryAnchor(entry.id)}
            className="scroll-mt-6 rounded-lg border p-4 target:ring-2 target:ring-ring"
          >
            <dt className="font-semibold">{entry.term}</dt>
            <dd className="mt-1 text-muted-foreground">{entry.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
