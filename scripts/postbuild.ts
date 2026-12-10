// Runs after `next build`:
// 1. Flattens Next.js 16 RSC segment prefetch files (a static host has no rewrite for them).
// 2. Checks that every HTML page points at /blog/style/_next/ and never at an unprefixed /_next/.
// 3. Builds the Pagefind index into out/pagefind/ with result URLs under /blog/style/.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import * as pagefind from 'pagefind';

const BASE_PATH = '/blog/style';
const out = resolve(process.cwd(), 'out');

if (!existsSync(out)) {
  console.error('Missing out/. Run next build first.');
  process.exit(1);
}

// Next.js 16 writes post/__next.post/__PAGE__.txt, but the client router asks for post/__next.post.__PAGE__.txt.
function flattenSegments(dir: string): number {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) {
      const walk = (current: string, prefix: string): void => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          const childPath = join(current, child.name);
          const name = `${prefix}.${child.name}`;
          if (child.isDirectory()) walk(childPath, name);
          else {
            renameSync(childPath, join(dir, name));
            moved += 1;
          }
        }
      };
      walk(full, entry.name);
      rmSync(full, { recursive: true, force: true });
    } else if (entry.name !== '_next' && entry.name !== 'pagefind') {
      moved += flattenSegments(full);
    }
  }
  return moved;
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'pagefind' ? [] : htmlFiles(full);
    return entry.name.endsWith('.html') ? [full] : [];
  });
}

const flattened = flattenSegments(out);
const pages = htmlFiles(out);
const bad = pages.filter((file) => /(?:src|href)="\/_next\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`Unprefixed /_next/ URLs in: ${bad.map((file) => relative(out, file)).join(', ')}`);
  process.exit(1);
}

// Pagefind: index only pages that mark a body (posts), with explicit URLs under the base path.
rmSync(join(out, 'pagefind'), { recursive: true, force: true });
const { index, errors } = await pagefind.createIndex({ forceLanguage: 'en' });
if (!index) throw new Error(`Pagefind failed: ${errors.join('; ')}`);
let indexed = 0;
for (const file of pages) {
  const html = readFileSync(file, 'utf8');
  if (!html.includes('data-pagefind-body')) continue;
  const rel = relative(out, file).replaceAll('\\', '/');
  const path = rel === 'index.html' ? '/' : `/${rel.replace(/index\.html$/, '')}`;
  const added = await index.addHTMLFile({ url: `${BASE_PATH}${path}`, content: html });
  if (added.errors.length > 0) throw new Error(`Pagefind ${rel}: ${added.errors.join('; ')}`);
  indexed += 1;
}
const written = await index.writeFiles({ outputPath: join(out, 'pagefind') });
if (written.errors.length > 0) throw new Error(`Pagefind write: ${written.errors.join('; ')}`);
await pagefind.close();

console.log(`postbuild: flattened ${flattened} RSC segment files.`);
console.log(
  `postbuild: ${pages.length} HTML pages, no unprefixed /_next/ URLs; Pagefind indexed ${indexed} posts.`,
);
