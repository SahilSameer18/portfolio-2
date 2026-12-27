// Run while the baseline server is running on 127.0.0.1:3100.
// Checks HTTP responses only, not authenticated product workflows.
import { readFile, writeFile } from 'node:fs/promises';

const directory = new URL('./evidence/phase-1/', import.meta.url);
const inventory = JSON.parse(await readFile(new URL('inventory.json', directory), 'utf8'));
const routes = ['/', '/robots.txt', '/sitemap.xml', '/opengraph-image', '/twitter-image', '/icon', '/apple-icon', '/assets/sameer-resume.pdf', '/phase-1-nonexistent-route'];
const targets = [
  ...routes.map((route) => ({ url: `http://127.0.0.1:3100${route}`, scope: 'local' })),
  ...routes.slice(0, 8).map((route) => ({ url: `https://sahil-sameer-portfolio.vercel.app${route}`, scope: 'production' })),
  ...inventory.links.filter((url) => !url.includes('sahil-sameer-portfolio.vercel.app')).map((url) => ({ url, scope: 'external-link' })),
];
const results = [];
for (let index = 0; index < targets.length; index += 5) {
  results.push(...await Promise.all(targets.slice(index, index + 5).map(async (target) => {
    const started = Date.now();
    try {
      const response = await fetch(target.url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) });
      const names = ['content-type', 'cache-control', 'x-robots-tag', 'strict-transport-security', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'content-security-policy', 'x-frame-options', 'x-vercel-id'];
      return { ...target, checkedAt: new Date().toISOString(), status: response.status, finalUrl: response.url, elapsedMs: Date.now() - started, headers: Object.fromEntries(names.map((name) => [name, response.headers.get(name)])) };
    } catch (error) {
      return { ...target, checkedAt: new Date().toISOString(), error: String(error), cause: error.cause?.code ?? null };
    }
  })));
}
const homeResponse = await fetch('http://127.0.0.1:3100/');
const html = await homeResponse.text();
const ssr = {
  note: 'HTML response inspection only. No-JavaScript browser runtime is a separate unrun test.',
  status: homeResponse.status,
  requiredStrings: Object.fromEntries(['SAHIL', 'Backend-Focused Full Stack Developer', 'PrepStack', 'InForge', 'VaultDrive', 'sahilsameer.dev18@gmail.com', '/assets/sameer-resume.pdf'].map((text) => [text, html.includes(text)])),
};
await writeFile(new URL('endpoint-results.json', directory), `${JSON.stringify({ method: 'HEAD (home SSR inspected with GET)', results, ssr }, null, 2)}\n`);
console.log(JSON.stringify({ checked: results.length, errors: results.filter((result) => result.error), non200: results.filter((result) => result.status && result.status !== 200).map(({ url, status }) => ({ url, status })), ssr }, null, 2));
