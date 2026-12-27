// Local test fixtures only. Run alongside the unchanged production server on 3100.
// 3102 blocks scripts, 3103 fails images, 3104 denies clipboard writes. App files stay unchanged.
import http from 'node:http';

for (const [port, mode] of [[3102, 'scripts-blocked'], [3103, 'images-blocked'], [3104, 'clipboard-denied']]) {
  const server = http.createServer(async (request, response) => {
    const requestUrl = new URL(request.url, 'http://127.0.0.1');
    if (mode === 'images-blocked' && (requestUrl.pathname === '/_next/image' || /\.(png|jpe?g|webp|avif|svg)$/i.test(requestUrl.pathname))) {
      response.writeHead(503, { 'content-type': 'text/plain', 'cache-control': 'no-store' });
      response.end('Intentional image failure for baseline testing.');
      return;
    }
    try {
      const upstream = await fetch(`http://127.0.0.1:3100${requestUrl.pathname}${requestUrl.search}`, { signal: AbortSignal.timeout(15000) });
      response.statusCode = upstream.status;
      for (const name of ['content-type', 'location']) {
        const value = upstream.headers.get(name);
        if (value) response.setHeader(name, value);
      }
      response.setHeader('cache-control', 'no-store');
      if (mode === 'scripts-blocked') response.setHeader('content-security-policy', "script-src 'none'");
      if (mode === 'clipboard-denied') response.setHeader('permissions-policy', 'clipboard-write=()');
      response.end(Buffer.from(await upstream.arrayBuffer()));
    } catch {
      response.writeHead(502, { 'content-type': 'text/plain' });
      response.end('Baseline upstream unavailable. Start the production server on port 3100.');
    }
  });
  server.listen(port, '127.0.0.1', () => console.log(`${mode}: http://127.0.0.1:${port}`));
}
