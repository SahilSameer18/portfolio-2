// Run from the repository root: node improve/record-baseline.mjs
// Records local facts only; browser checks and live deployment identity are separate.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

const root = process.cwd();
const destination = path.join(root, 'improve/evidence/phase-1');
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();
const read = (file) => readFile(path.join(root, file), 'utf8');
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
async function filesUnder(directory) {
  const entries = await readdir(path.join(root, directory), { withFileTypes: true });
  const groups = await Promise.all(entries.map(async (entry) => {
    const relative = `${directory}/${entry.name}`;
    return entry.isDirectory() ? filesUnder(relative) : [relative];
  }));
  return groups.flat().sort();
}

await mkdir(destination, { recursive: true });
const pkg = JSON.parse(await read('package.json'));
const lock = JSON.parse(await read('package-lock.json'));
const versions = {};
for (const name of Object.keys({ ...pkg.dependencies, ...pkg.devDependencies }).sort()) {
  const installed = JSON.parse(await read(`node_modules/${name}/package.json`));
  versions[name] = { declared: pkg.dependencies[name] ?? pkg.devDependencies[name], installed: installed.version, locked: lock.packages[`node_modules/${name}`]?.version };
}
const sources = await filesUnder('src');
const assets = await Promise.all((await filesUnder('public')).map(async (file) => {
  const bytes = await readFile(path.join(root, file));
  return { file, bytes: bytes.length, sha256: sha256(bytes) };
}));
const sourceManifest = await Promise.all(sources.map(async (file) => ({ file, sha256: sha256(await readFile(path.join(root, file))) })));
const content = await read('src/data/portfolioData.ts');
const site = await read('src/config/site.ts');
const page = await read('src/app/page.tsx');
const css = await read('src/app/globals.css');
const links = [...new Set([...`${content}\n${site}`.matchAll(/https?:\/\/[^\s'"`<>]+/g)].map((m) => m[0]))].sort();
const snapshot = {
  capturedAt: new Date().toISOString(),
  branch: git('branch', '--show-current'),
  commit: git('rev-parse', 'HEAD'),
  commitSummary: git('log', '-1', '--format=%h %s'),
  workingTreeAtCapture: git('status', '--short'),
  appChangesSinceOriginalAudit: git('diff', '--name-only', '2974cbe068a13c99d3f120326002bd275bce0b8d', 'HEAD', '--', 'src', 'public', 'package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json'),
  environment: { platform: process.platform, release: os.release(), arch: process.arch, node: process.version, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone },
  scripts: pkg.scripts,
  versions,
  sectionOrder: [...page.matchAll(/<(Hero|SelectedWork|About|Skills|Education|Contact)\s*\/>/g)].map((m) => m[1]),
  anchors: ['main', 'home', 'work', 'about', 'skills', 'education', 'contact'],
  plannedAnchorNotYetImplemented: 'experience',
  appFiles: sources.filter((file) => file.startsWith('src/app/')),
  motionFiles: sources.filter((file) => file.startsWith('src/hooks/')),
  breakpoints: [...css.matchAll(/@custom-variant[^;]+;/g)].map((m) => m[0]),
  links,
  assets,
  sourceManifest,
  configManifest: await Promise.all(['package.json', 'package-lock.json', 'next.config.ts', 'tsconfig.json', 'eslint.config.mjs', 'postcss.config.mjs'].map(async (file) => ({ file, sha256: sha256(await readFile(path.join(root, file))) }))),
  production: { url: 'https://sahil-sameer-portfolio.vercel.app/', deploymentId: null, deployedCommit: null, note: 'Public page observed in browser; deployment SHA/ID unavailable. Do not equate production with local SHA.' },
};
await writeFile(path.join(destination, 'inventory.json'), `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Recorded ${sources.length} source files, ${assets.length} public assets and ${Object.keys(versions).length} installed package versions at ${snapshot.commit}.`);
