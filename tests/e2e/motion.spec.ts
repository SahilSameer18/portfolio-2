import { test, expect, type Page } from '@playwright/test';

async function full(page: Page) {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#home');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await page.evaluate(() => document.fonts.ready);
}

test('development StrictMode does not consume offscreen reveals during setup cleanup', async ({ page }) => {
  test.skip(!process.env.PLAYWRIGHT_DEV_URL, 'Requires an explicitly selected development server');
  const targetWarnings: string[] = [];
  page.on('console', message => { if (message.text().includes('GSAP target')) targetWarnings.push(message.text()); });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(`${process.env.PLAYWRIGHT_DEV_URL}/#home`);
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#work-title')).not.toHaveAttribute('data-motion-settled', 'true');
  await page.locator('#work').evaluate(element => scrollTo(0, element.getBoundingClientRect().top + scrollY - 140));
  await expect(page.locator('#work-title')).toHaveAttribute('data-motion-settled', 'true');
  expect(targetWarnings).toEqual([]);
});

test('live modes remove pointer effects and leave no hidden/split content', async ({ page }) => {
  await full(page);
  await expect(page.locator('.cursor-ring')).toHaveCount(1);
  for (let index = 0; index < 3; index++) {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'reduced');
    await expect(page.locator('.cursor-ring')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveClass(/lenis|intro/);
    await expect(page.locator('.motion-line')).toHaveCount(0);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('.cursor-ring')).toHaveCount(1);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'touch');
  await expect(page.locator('.cursor-ring')).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveClass(/lenis/);
});

test('headings reveal once, reflow restores markup and closing keeps contact usable', async ({ page }) => {
  await full(page);
  const heading = page.locator('#work-title');
  await page.locator('#work').evaluate(element => scrollTo(0, element.getBoundingClientRect().top + scrollY - 140));
  await expect(heading).toHaveAttribute('data-motion-settled', 'true');
  await expect(heading.locator('.motion-line')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Useful products. Considered engineering.' })).toHaveCount(1);
  await page.locator('#contact').evaluate(element => element.scrollIntoView());
  await expect(page.locator('.contact-email')).toBeVisible();
  await page.locator('.contact-email').focus();
  await expect(page.locator('.contact-email')).toBeFocused();
  await page.setViewportSize({ width: 1000, height: 720 });
  await expect(page.locator('.motion-line')).toHaveCount(0);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('magnetic inner arrows keep link bounds stable and nested cursor state does not flicker', async ({ page }) => {
  await full(page);
  const link = page.getByRole('link', { name: 'View work', exact: true });
  const before = await link.boundingBox();
  await link.hover({ position: { x: before!.width - 5, y: 8 } });
  await expect(page.locator('.cursor-ring')).toHaveClass(/cursor-hover/);
  await link.locator('span').last().hover();
  await expect(page.locator('.cursor-ring')).toHaveClass(/cursor-hover/);
  const after = await link.boundingBox();
  expect(after!.x).toBeCloseTo(before!.x, 1);
  expect(after!.y).toBeCloseTo(before!.y, 1);
  expect(after!.width).toBeCloseTo(before!.width, 1);
  await page.evaluate(() => dispatchEvent(new Event('blur')));
  await expect(page.locator('.cursor-ring')).toHaveClass(/cursor-hidden/);
});

test('native progress and route re-entry clean owned motion without pin or canvas', async ({ page }) => {
  await full(page);
  for (let index = 0; index < 2; index++) {
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator('[data-motion="progress"]')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    await page.goto('/work/prepstack');
    await expect(page.locator('.cursor-ring')).toHaveCount(0);
    await page.goto('/#skills');
    await expect(page.locator('.cursor-ring')).toHaveCount(1);
    await expect(page.locator('#skills-title .motion-line')).toHaveCount(0);
  }
  await expect(page.locator('canvas,.pin-spacer')).toHaveCount(0);
  await expect(page.locator('.skills-list article')).toHaveCount(8);
  await expect(page.locator('.journey-example')).not.toHaveAttribute('open');
});

test('delayed or failed hero resources never leave essential content hidden', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.route('**/*', route => ['image','font'].includes(route.request().resourceType()) ? route.abort() : route.continue());
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 5000 });
  await expect(page.getByRole('link', { name: 'View work', exact: true })).toHaveCSS('opacity', '1');
  await expect(page.locator('h1')).toHaveCSS('opacity', '1');
  await page.keyboard.press('Escape');
  await page.locator('.signature-dock [data-section="work"]').click();
  await expect(page).toHaveURL(/#work$/);
});

test('keyboard interrupts opening and visible frame timings can be recorded', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.keyboard.press('Escape');
  await expect(page.locator('html')).not.toHaveClass(/intro/);
  await expect(page.locator('h1')).toHaveCSS('opacity', '1');
  const frames = await page.evaluate(() => new Promise<number[]>(resolve => {
    const samples: number[] = [];
    let previous = performance.now();
    const frame = (now: number) => {
      samples.push(now - previous); previous = now;
      if (samples.length === 30) resolve(samples); else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }));
  await info.attach('frame-sample', { body: JSON.stringify({ samplesMs: frames, note: 'Local headless sample, not real-device performance certification' }), contentType: 'application/json' });
  expect(errors).toEqual([]);
});

test('opaque theme and hover pairs retain contrast across decorative fill samples', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const measurements: unknown[] = [];
  for (const path of ['/#contact', '/missing-motion-check']) {
    await page.goto(path);
    const button = page.locator('.signature-button').first();
    await button.hover();
    for (const progress of [0,25,50,75,100]) {
      const sample = await button.evaluate(element => {
        const rgb = (value: string) => value.match(/[\d.]+/g)!.slice(0,3).map(Number);
        const style = getComputedStyle(element);
        const surface = getComputedStyle(element.closest('.signature')!);
        const bg = rgb(style.backgroundColor === 'rgba(0, 0, 0, 0)' ? surface.backgroundColor : style.backgroundColor);
        const fg = rgb(style.color);
        const luminance = (color: number[]) => color.map(channel => channel / 255).map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4).reduce((sum, channel, index) => sum + channel * [0.2126,0.7152,0.0722][index], 0);
        const ratio = (background: number[]) => {
          const a = luminance(fg), b = luminance(background);
          return (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
        };
        // Worst case includes the complete six-percent decorative foreground tint.
        return { fg, bg, contrast: Math.min(ratio(bg), ratio(bg.map((channel, index) => channel * .94 + fg[index] * .06))) };
      });
      measurements.push({ path, progress, ...sample });
      expect(sample.contrast).toBeGreaterThanOrEqual(4.5);
      if (progress !== 100) await page.waitForTimeout(65);
    }
  }
  await info.attach('contrast-samples', { body: JSON.stringify(measurements), contentType: 'application/json' });
});
