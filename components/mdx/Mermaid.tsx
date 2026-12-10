'use client';

import { useEffect, useId, useRef, useState } from 'react';

// mermaid is large, so it loads only when a diagram scrolls near the screen. Renders run one at a time,
// because mermaid keeps global state while it draws.
let queue: Promise<unknown> = Promise.resolve();

function renderDiagram(id: string, chart: string, dark: boolean): Promise<string> {
  const job = queue.then(async () => {
    const { default: mermaid } = await import('mermaid');
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: dark ? 'dark' : 'neutral',
      fontFamily: 'inherit',
    });
    const { svg } = await mermaid.render(id, chart);
    return svg;
  });
  queue = job.catch(() => undefined);
  return job;
}

export function Mermaid({ chart }: { readonly chart: string }) {
  const reactId = useId();
  const id = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [dark, setDark] = useState(false);
  const [svg, setSvg] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains('dark'));
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = box.current;
    if (!element || near) return;
    if (typeof IntersectionObserver !== 'function') {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    renderDiagram(`${id}-${dark ? 'd' : 'l'}`, chart, dark).then(
      (result) => {
        if (!cancelled) setSvg(result);
      },
      () => {
        if (!cancelled) setFailed(true);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [near, dark, chart, id]);

  return (
    <figure className="not-prose my-8">
      <div
        ref={box}
        role="img"
        aria-label="Diagram. A text version is below it."
        className="flex min-h-40 items-center justify-center overflow-x-auto rounded-lg border bg-card p-4 [&_svg]:h-auto [&_svg]:max-w-full"
      >
        {svg ? (
          // biome-ignore lint/security/noDangerouslySetInnerHtml: mermaid renders with securityLevel "strict", which sanitizes the SVG.
          <div className="w-full [&_svg]:mx-auto" dangerouslySetInnerHTML={{ __html: svg }} />
        ) : (
          <p className="text-sm text-muted-foreground">
            {failed ? 'The diagram could not be drawn. Read the text version below.' : 'Loading diagram...'}
          </p>
        )}
      </div>
      <details className="mt-2 text-sm" data-pagefind-ignore="all">
        <summary className="cursor-pointer font-medium hover:underline">Show the diagram as text</summary>
        <pre className="mt-2 overflow-x-auto rounded-md bg-muted p-3 text-xs">
          <code>{chart}</code>
        </pre>
      </details>
    </figure>
  );
}
