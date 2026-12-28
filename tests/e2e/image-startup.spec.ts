import { test, expect } from '@playwright/test';

test.use({ baseURL: process.env.PLAYWRIGHT_DEV_URL ?? 'http://127.0.0.1:3104' });

for (const width of [1440, 390]) {
  test(`hero first paint does not rewind or disappear at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.addInitScript(() => {
      const samples: { phase: string; opacity: string; scale: number }[] = [];
      (window as unknown as { startupSamples: typeof samples }).startupSamples = samples;
      const sample = () => {
        const image = document.querySelector<HTMLImageElement>('[data-motion="hero-photo"] img');
        if (image && performance.getEntriesByName('first-contentful-paint').length) {
          samples.push({ phase: document.documentElement.dataset.heroIntro ?? 'unset', opacity: getComputedStyle(image.closest('figure')!).opacity, scale: new DOMMatrix(getComputedStyle(image).transform).a });
        }
        if (samples.length < 180) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled', { timeout: 6500 });
    const samples = await page.evaluate(() => (window as unknown as { startupSamples: { phase: string; opacity: string; scale: number }[] }).startupSamples);
    expect(samples.length).toBeGreaterThan(0);
    expect(samples[0].phase).not.toBe('unset');
    if (samples[0].phase === 'prepared') expect(samples[0].scale).toBeGreaterThan(1);
    expect(samples.every(sample => Number(sample.opacity) > 0)).toBe(true);
    const settled = samples.findIndex(sample => sample.phase === 'settled');
    if (settled >= 0) expect(samples.slice(settled).every(sample => sample.phase === 'settled')).toBe(true);
    await expect(page.locator('[data-motion="hero-photo"] img')).toHaveCSS('transform', 'none');
    await expect(page.locator('h1')).toBeVisible();
    await page.locator('#home').screenshot({ path: info.outputPath(`settled-${width}.jpg`), type: 'jpeg', quality: 80 });
    await info.attach('startup-frames', { body: JSON.stringify(samples), contentType: 'application/json' });
    expect(errors).toEqual([]);
  });
}

test('missing application JavaScript releases the prepared photo to static content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/*', route => route.request().resourceType() === 'script' ? route.abort() : route.continue());
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled', { timeout: 5000 });
  await expect(page.locator('[data-motion="hero-photo"]')).toHaveCSS('opacity', '1');
  await expect(page.getByRole('link', { name: 'View work', exact: true })).toBeVisible();
  await expect(page.locator('[data-motion="hero-photo"] img')).toHaveCSS('transform', 'none');
});

test('hero control interaction settles the opening before native navigation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await page.getByRole('link', { name: 'View work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled');
});

test('project wipe is prepared offscreen and never masks its caption or link wrapper', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#home');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  const media = page.locator('.flagship-gallery');
  await expect(media).toHaveAttribute('data-media-reveal', 'prepared');
  await expect(media).toHaveCSS('clip-path', 'none');
  // A loaded product must remain readable even before the entrance starts.
  expect(await media.locator('img').evaluate(image => getComputedStyle(image).clipPath)).not.toContain('100%');
  await media.evaluate(element => element.scrollIntoView());
  await expect(media).toHaveAttribute('data-media-reveal', 'settled');
  await expect(media.locator('img')).toHaveCSS('clip-path', 'none');
  await expect(media.locator('figcaption')).toBeVisible();
});

test('About photo combines main wipe with requested blur and settles after loading', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/*', async route => {
    if (route.request().resourceType() === 'image' && route.request().url().includes('sahil-about')) await new Promise(resolve => setTimeout(resolve, 400));
    await route.continue();
  });
  await page.goto('/#home');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  const figure = page.locator('#about figure');
  const image = figure.locator('img');
  expect(await image.evaluate(element => getComputedStyle(element).clipPath)).toContain('100%');
  await expect(image).toHaveCSS('filter', 'blur(6px)');
  await figure.evaluate(element => element.scrollIntoView());
  await expect(figure).toHaveCSS('clip-path', 'none');
  await expect(image).toHaveCSS('opacity', '1');
  await expect(figure).toHaveAttribute('data-media-reveal', 'settled');
  await expect(image).toHaveCSS('clip-path', 'none');
  await expect(image).toHaveCSS('filter', 'none');
  expect(await image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await figure.screenshot({ path: info.outputPath('about-sharp.jpg'), type: 'jpeg', quality: 80 });
});

test('direct About entry never hides an image already on screen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#about');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await expect(page.locator('#about figure')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('#about figure img')).toHaveCSS('clip-path', 'none');
  await expect(page.locator('#about figure img')).toHaveCSS('filter', 'none');
  await expect(page.locator('html')).not.toHaveClass(/intro/);
});

test('hero background name cannot flash while the runtime is loading', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/*', async route => {
    if (route.request().resourceType() === 'script') await new Promise(resolve => setTimeout(resolve, 900));
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'prepared');
  await expect(page.locator('[data-motion="hero-title"]')).toHaveCSS('opacity', '0');
  await expect(page.locator('[data-motion="hero-surname"]')).toHaveCSS('opacity', '0');
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled', { timeout: 6500 });
  await expect(page.locator('[data-motion="hero-title"]')).toHaveCSS('opacity', '1');
});

test('phone About wipe and blur share the original gradual duration', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#home');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'touch');
  const figure = page.locator('#about figure');
  await figure.evaluate(element => element.scrollIntoView());
  await expect(figure).toHaveAttribute('data-media-reveal', 'running');
  await page.waitForTimeout(400);
  await expect(figure).toHaveAttribute('data-media-reveal', 'running', { timeout: 100 });
  await expect(figure.locator('img')).not.toHaveCSS('filter', 'none', { timeout: 100 });
  const middle = await figure.locator('img').evaluate(image => getComputedStyle(image).clipPath);
  expect(middle).not.toBe('none');
  expect(middle).not.toContain('100%');
  await expect(figure).toHaveAttribute('data-media-reveal', 'settled');
  await expect(figure.locator('img')).toHaveCSS('filter', 'none');
  await expect(figure.locator('img')).toHaveCSS('clip-path', 'none');
});
