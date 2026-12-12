import { ArrowRight, Wrench } from 'lucide-react';
import { getTool } from '~/lib/tools';

interface ToolLinkProps {
  readonly app: string;
  readonly tool: string;
}

/** A card that links a post to a free oriz.in tool. An unknown tool fails the build. */
export function ToolLink({ app, tool }: ToolLinkProps) {
  const info = getTool(app, tool);
  return (
    <a
      href={info.href}
      className="not-prose group my-6 flex items-start gap-3 rounded-lg border bg-card p-4 text-card-foreground no-underline transition-colors hover:border-foreground/30 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Wrench className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block font-semibold">{info.title}</span>
        <span className="mt-1 block text-sm text-muted-foreground">{info.description}</span>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium">
          Open the free tool
          <ArrowRight
            className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </span>
    </a>
  );
}
