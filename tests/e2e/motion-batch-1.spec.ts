import { test, expect, type Page, type Locator } from '@playwright/test';

test.use({ baseURL: process.env.PLAYWRIGHT_DEV_URL ?? 'http://127.0.0.1:3104' });

async function full(page: Page, path = '/#home') {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(path);
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await page.evaluate(() => document.fonts.ready);
}

async function pose(layer: Locator) {
  return layer.evaluate(element => {
    const matrix = new DOMMatrix(getComputedStyle(element).transform);
    return { y: matrix.m42, scale: matrix.m11, xz: matrix.m13, yz: matrix.m23 };
  });
}

test('hero exit begins after the protected opening and does not move name or frame', async ({ page }) => {
  await full(page, '/');
  const layer = page.locator('[data-hero-depth]');
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled');
  expect((await pose(layer)).y).toBeCloseTo(0, 1);
  expect((await pose(layer)).scale).toBeCloseTo(1, 3);
  const before = await page.locator('[data-motion="hero-surname"]').boundingBox();
  await page.evaluate(() => scrollTo(0, 230));
  await expect.poll(async () => (await pose(layer)).y).toBeLessThan(-5);
  expect((await pose(layer)).scale).toBeGreaterThan(1);
  const after = await page.locator('[data-motion="hero-surname"]').boundingBox();
  expect(after!.x).toBeCloseTo(before!.x, 1);
  expect(after!.y + await page.evaluate(() => scrollY)).toBeCloseTo(before!.y, 1);
  await page.evaluate(() => scrollTo(0, 0));
  await expect.poll(async () => Math.abs((await pose(layer)).y)).toBeLessThan(0.1);
});

for (const id of ['inforge', 'vaultdrive', 'about']) {
  test(`${id} has bounded reversible media depth with a fixed frame`, async ({ page }) => {
    await full(page);
    const layer = page.locator(`[data-media-depth="${id}"]`);
    const frame = layer.locator('..');
    const top = await frame.evaluate(element => element.getBoundingClientRect().top + scrollY);
    await page.evaluate(y => scrollTo(0, y), top - 700);
    await page.waitForTimeout(450);
    const first = await pose(layer);
    const width = (await frame.boundingBox())!.width;
    await page.evaluate(y => scrollTo(0, y), top - 100);
    await page.waitForTimeout(450);
    const second = await pose(layer);
    expect(Math.abs(first.y - second.y)).toBeGreaterThan(3);
    expect(Math.abs(second.y)).toBeLessThanOrEqual(24.1);
    expect(second.scale).toBeCloseTo(id === 'about' ? 1.06 : 1.1, 2);
    expect((await frame.boundingBox())!.width).toBeCloseTo(width, 1);
    await page.evaluate(y => scrollTo(0, y), top - 700);
    await expect.poll(async () => Math.abs((await pose(layer)).y - first.y)).toBeLessThan(0.2);
  });
}

test('product tilt keeps native link bounds stable and resets on keyboard focus', async ({ page }) => {
  await full(page);
  const layer = page.locator('[data-media-depth="inforge"] [data-media-tilt]');
  const link = page.locator('.inforge .product-image-link');
  await link.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  const before = (await link.boundingBox())!;
  await page.mouse.move(before.x + before.width * 0.9, before.y + before.height * 0.2);
  await expect.poll(async () => Math.abs((await pose(layer)).xz)).toBeGreaterThan(0.005);
  const after = (await link.boundingBox())!;
  expect(after.x).toBeCloseTo(before.x, 1);
  expect(after.width).toBeCloseTo(before.width, 1);
  await page.keyboard.press('Tab');
  await link.focus();
  await expect.poll(async () => Math.abs((await pose(layer)).xz)).toBeLessThan(0.0001);
});

test('Work curtain runs once without hiding the chapter or its controls', async ({ page }) => {
  await full(page);
  const curtain = page.locator('[data-work-curtain]');
  await expect(curtain).toHaveAttribute('data-curtain-state', 'prepared');
  await page.locator('.flagship-gallery .product-image-link').evaluate(element => scrollTo(0, element.getBoundingClientRect().top + scrollY - innerHeight * 0.8));
  await expect(curtain).toHaveAttribute('data-curtain-state', 'running');
  await expect(curtain).toHaveCSS('pointer-events', 'none');
  await expect(curtain).toHaveAttribute('data-curtain-state', 'settled');
  await expect(curtain).toHaveCSS('display', 'none');
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator('#work').scrollIntoViewIfNeeded();
  await expect(curtain).toHaveAttribute('data-curtain-state', 'settled');
});

test('Experience expansion is native, gradual, reversible and immediate for keyboard/reduced motion', async ({ page }) => {
  await full(page);
  const details = page.locator('.contribution-disclosure').first();
  const summary = details.locator('summary');
  const height = () => details.evaluate(element => parseFloat(getComputedStyle(element, '::details-content').height));
  await details.evaluate(element => {
    const details = element as HTMLDetailsElement & { heights?: number[] };
    details.heights = [];
    details.addEventListener('click', () => {
      const start = performance.now();
      const sample = () => {
        details.heights!.push(parseFloat(getComputedStyle(details, '::details-content').height));
        if (performance.now() - start < 300) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    }, { once: true });
  });
  await summary.click();
  expect(await details.getAttribute('open')).not.toBeNull();
  await page.waitForTimeout(350);
  const final = await height();
  const heights = await details.evaluate(element => (element as HTMLDetailsElement & { heights: number[] }).heights);
  expect(heights.some(value => value > 0 && value < final * 0.95)).toBe(true);
  await summary.click();
  expect(await details.getAttribute('open')).toBeNull();
  await summary.click();
  await page.waitForTimeout(300);
  expect(await height()).toBeCloseTo(final, 0);
  await summary.focus();
  await page.keyboard.press('Space');
  await expect(details).not.toHaveAttribute('open');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await summary.click();
  expect(await height()).toBeCloseTo(final, 0);
});

test('mode changes keep reduced static and give phones smaller depth without pointer tilt', async ({ page }) => {
  await full(page);
  const depth = page.locator('[data-media-depth="inforge"]');
  for (let index = 0; index < 2; index++) {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(depth).toHaveCSS('transform', 'none');
    await expect(page.locator('[data-media-tilt]').first()).toHaveCSS('transform', 'none');
    await expect(page.locator('[data-work-curtain]')).toHaveCSS('display', 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect.poll(async () => (await pose(depth)).scale).toBeCloseTo(1.1, 2);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'touch');
  await expect.poll(async () => (await pose(depth)).scale).toBeCloseTo(1.035, 3);
  await expect(page.locator('[data-media-tilt]').first()).toHaveCSS('transform', 'none');
  await depth.scrollIntoViewIfNeeded();
  await expect(depth.locator('img')).toHaveCSS('opacity', '1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});
