// Read-only loopback server for review prototypes; never expose the repository root.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const conceptRoot = path.resolve('improve/design/concepts');
const assetRoot = path.resolve('public/assets');
const fontRoot = path.resolve('public/fonts');
const designRoot = path.resolve('improve/design');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf', '.svg': 'image/svg+xml' };
http.createServer(async (request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname); }
  catch { response.writeHead(400); response.end(); return; }
  const isAsset = pathname.startsWith('/assets/');
  const isFont = pathname.startsWith('/fonts/');
  const isDesign = pathname.startsWith('/layouts/') || pathname === '/system.css';
  const base = isAsset ? assetRoot : isFont ? fontRoot : isDesign ? designRoot : conceptRoot;
  const relative = isAsset ? pathname.slice('/assets/'.length) : isFont ? pathname.slice('/fonts/'.length) : pathname.slice(1) || 'index.html';
  const target = path.resolve(base, relative);
  if (!target.startsWith(`${base}${path.sep}`)) { response.writeHead(403); response.end(); return; }
  try {
    const bytes = await readFile(target);
    response.writeHead(200, { 'content-type': types[path.extname(target)] || 'application/octet-stream', 'cache-control': 'no-store' });
    response.end(bytes);
  } catch { response.writeHead(404); response.end('Review artifact not found.'); }
}).listen(3120, '127.0.0.1', () => console.log('Concept review: http://127.0.0.1:3120/?variant=A&section=work'));
