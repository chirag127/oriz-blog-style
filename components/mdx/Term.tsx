import type { ReactNode } from 'react';
import { getGlossaryEntry, glossaryAnchor } from '@/lib/glossary';
import { withBase } from '@/lib/site';

interface TermProps {
  readonly id: string;
  readonly children?: ReactNode;
}

/**
 * A glossary term with a click toggletip. It uses the native Popover API, so it needs no JavaScript:
 * the button opens the definition, Escape or a click outside closes it. remark-glossary inserts it
 * once per term per post, so the popover id is unique on the page.
 */
export function Term({ id, children }: TermProps) {
  const entry = getGlossaryEntry(id);
  if (!entry) throw new Error(`Unknown glossary term "${id}"`);
  const popoverId = `glossary-${id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="oz-term cursor-help rounded-sm underline decoration-dotted decoration-from-font underline-offset-4 hover:decoration-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${typeof children === 'string' ? children : entry.term}: show definition`}
      >
        {children}
      </button>
      <span id={popoverId} popover="auto" className="oz-term-pop" data-pagefind-ignore="all">
        <strong className="block">{entry.term}</strong>
        <span className="mt-1 block">{entry.definition}</span>
        <a
          className="mt-2 inline-block font-medium underline"
          href={withBase(`/glossary/#${glossaryAnchor(id)}`)}
        >
          All terms in the glossary
        </a>
      </span>
    </>
  );
}
