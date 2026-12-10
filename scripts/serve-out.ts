// Tiny static server that mimics the Worker: out/ is served under /blog/style/ with html_handling
// "auto-trailing-slash" and not_found_handling "404-page". Usage: node scripts/serve-out.ts [port]
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const BASE = '/blog/style';
const root = resolve(process.cwd(), 'out');
const port = Number(process.argv[2] ?? process.env.PORT ?? 4323);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.woff2': 'font/woff2',
};

const isFile = (path: string): boolean => existsSync(path) && statSync(path).isFile();

function send(res: ServerResponse, path: string, status = 200): void {
  res.writeHead(status, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}

if (!existsSync(root)) {
  console.error(`Missing ${root}. Run pnpm build first.`);
  process.exit(1);
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const full = decodeURIComponent(url.pathname);
  if (full === '/' || full === BASE) {
    res.writeHead(307, { location: `${BASE}/` }).end();
    return;
  }
  if (!full.startsWith(`${BASE}/`)) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Outside /blog/style/');
    return;
  }
  const pathname = full.slice(BASE.length);
  const target = normalize(join(root, pathname));
  if (!target.startsWith(root)) {
    res.writeHead(400).end('Bad path');
    return;
  }
  if (pathname.endsWith('/') && isFile(join(target, 'index.html')))
    return send(res, join(target, 'index.html'));
  if (isFile(target)) return send(res, target);
  if (!pathname.endsWith('/') && isFile(join(target, 'index.html'))) {
    res.writeHead(307, { location: `${full}/${url.search}` }).end();
    return;
  }
  if (isFile(`${target}.html`)) return send(res, `${target}.html`);
  send(res, join(root, '404.html'), 404);
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving ${root} at http://127.0.0.1:${port}${BASE}/`);
});
