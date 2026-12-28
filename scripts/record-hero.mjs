import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const stage = process.argv[2];
if (!['before', 'after'].includes(stage)) throw new Error('Choose before or after');
const directory = `improve/evidence/phase-5/${stage}`;
await mkdir(directory, { recursive: true });
const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'msedge' : undefined });
const records = [];
try {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'no-preference', recordVideo: { dir: directory, size: { width, height } } });
    const page = await context.newPage();
    const started = Date.now();
    await page.goto('http://127.0.0.1:3104/');
    for (const elapsed of [250, 1000, 2500]) {
      await page.waitForTimeout(Math.max(0, started + elapsed - Date.now()));
      await page.screenshot({ path: `${directory}/hero-${width}-${elapsed}.jpg`, type: 'jpeg', quality: 85 });
    }
    await page.waitForTimeout(1000);
    const video = page.video();
    const settled = await page.locator('[data-motion="hero-photo"]').evaluate(element => ({ rect: element.getBoundingClientRect().toJSON(), opacity: getComputedStyle(element).opacity, intro: document.documentElement.className }));
    await context.close();
    await video.saveAs(`${directory}/hero-${width}.webm`);
    await video.delete();
    records.push({ width, height, browser: browser.version(), elapsedMs: Date.now() - started, settled, video: `hero-${width}.webm` });
  }
} finally { await browser.close(); }
await writeFile(`${directory}/capture.json`, JSON.stringify({ source: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), stage, records }, null, 2));
console.log(`Saved ${stage} hero recordings at both sizes`);
