'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { type ChartSpec, formatValue } from '@/lib/chart';

// recharts (about 170 KB gzip) loads only when a chart scrolls near the screen, never in first-load JS.
const ChartRenderer = dynamic(() => import('./ChartRenderer'), {
  ssr: false,
  loading: () => <div className="size-full rounded-md bg-muted motion-safe:animate-pulse" />,
});

interface ChartProps {
  readonly spec: ChartSpec;
}

export function Chart({ spec }: ChartProps) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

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
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);

  const kind = spec.type === 'line' ? 'Line chart' : 'Bar chart';
  return (
    <figure className="not-prose my-8 rounded-lg border bg-card p-4 text-card-foreground">
      <figcaption className="mb-3 text-sm font-semibold">{spec.title}</figcaption>
      <div
        ref={box}
        role="img"
        aria-label={`${kind}: ${spec.title}. The same numbers are in the table below.`}
        className="h-72 w-full"
      >
        {near ? <ChartRenderer spec={spec} /> : null}
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium hover:underline">Show the numbers as a table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="border-b py-1 pr-4 font-semibold">
                  {spec.x}
                </th>
                <th scope="col" className="border-b py-1 font-semibold">
                  {spec.y}
                  {spec.unit ? ` (${spec.unit})` : ''}
                </th>
              </tr>
            </thead>
            <tbody>
              {spec.data.map((row) => (
                <tr key={String(row[spec.x])}>
                  <td className="border-b py-1 pr-4">{String(row[spec.x])}</td>
                  <td className="border-b py-1 tabular-nums">{formatValue(row[spec.y], spec.unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
