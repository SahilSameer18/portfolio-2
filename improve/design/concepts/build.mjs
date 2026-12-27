// REVIEW PROTOTYPE: three visual directions, selected by ?variant=A|B|C.
// Run from the repository root. Freezes the existing settled hero; never edits src/public.
import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';

const destination = path.resolve('improve/design/concepts');
const original = await readFile('.next/server/app/index.html', 'utf8');
const hero = original.match(/<section\b[^>]*\bid="home"[\s\S]*?<\/section>/)?.[0];
const dock = original.match(/<nav\b[\s\S]*?<\/nav>/)?.[0];
const rootClass = original.match(/<html\b[^>]*class="([^"]*)"/)?.[1];
if (!hero || !dock || !rootClass) throw new Error('Expected baseline hero/dock missing. Build the unchanged portfolio first.');
const cssFiles = (await readdir('.next/static/chunks')).filter((file) => file.endsWith('.css'));
const css = (await Promise.all(cssFiles.map((file) => readFile(`.next/static/chunks/${file}`, 'utf8')))).join('\n');
await mkdir(path.join(destination, 'reference/chunks'), { recursive: true });
await mkdir(path.join(destination, 'reference/media'), { recursive: true });
await mkdir(path.join(destination, 'captures'), { recursive: true });
await writeFile(path.join(destination, 'reference/chunks/baseline.css'), css);
const fonts = [...new Set([...css.matchAll(/\.\.\/media\/([^)'"\s]+\.woff2)/g)].map((match) => match[1]))];
for (const font of fonts) await copyFile(`.next/static/media/${font}`, path.join(destination, 'reference/media', font));
const fixedHero = hero.replace(/\s+srcSet="[^"]*"/gi, '').replace(/src="[^"]*"/g, 'src="/assets/sahil-hero.webp"');
await writeFile(path.join(destination, 'reference/hero.html'), fixedHero);
await writeFile(path.join(destination, 'reference/dock.html'), dock);
await writeFile(path.join(destination, 'reference/manifest.json'), `${JSON.stringify({
  sourceCommit: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', windowsHide: true }).trim(),
  capturedAt: new Date().toISOString(),
  note: 'Static settled SSR hero and dock; no intro scripts or new animation. Image src uses the same original portrait. Font files copied from existing local Next build; licensing/subsetting review remains for final design handoff.',
  heroSha256: createHash('sha256').update(fixedHero).digest('hex'),
  rootClass, fonts,
}, null, 2)}\n`);

const html = `<!doctype html>
<html lang="en" class="${rootClass}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sahil — original concept studies</title><link rel="stylesheet" href="reference/chunks/baseline.css"><link rel="stylesheet" href="concepts.css"></head>
<body><div id="prototype-root"></div><script src="concepts.js"></script></body></html>`;
await writeFile(path.join(destination, 'index.html'), html);
console.log(`Concept shell ready; original hero frozen with ${fonts.length} existing font files.`);
