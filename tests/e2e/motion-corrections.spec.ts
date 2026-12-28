import { test, expect, type Locator } from '@playwright/test';

async function measureDisclosure(details: Locator, action: () => Promise<unknown>) {
  await details.evaluate(element => {
    const node = element as HTMLElement & { heights: number[] };
    node.heights = [];
    node.addEventListener('click', () => {
      const start = performance.now();
      const sample = () => {
        node.heights.push(parseFloat(getComputedStyle(node, '::details-content').height));
        if (performance.now() - start < 400) requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    }, { once: true });
  });
  await action();
  await details.page().waitForTimeout(430);
  return details.evaluate(element => (element as HTMLElement & { heights: number[] }).heights);
}

for (const touch of [false, true]) {
  test(`${touch ? 'touch' : 'desktop'} file disclosures animate both ways and keep a compact step selector`, async ({ browser }) => {
    const context = await browser.newContext({ viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: touch, isMobile: touch, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:3104/#skills');
    const details = page.locator('.journey-example');
    const summary = details.locator(':scope > summary');
    const heights = await measureDisclosure(details, () => touch ? summary.tap() : summary.click());
    const max = Math.max(...heights);
    expect(heights.some(value => value > 0 && value < max * 0.9)).toBe(true);
    if (touch) expect((await details.boundingBox())!.height).toBeLessThan(700);
    await page.getByRole('button', { name: 'Direct upload', exact: true }).click();
    await expect(page.locator('#journey-explanation h4')).toHaveText('Direct upload');
    const nested = details.locator('.diagram-text');
    const innerHeights = await measureDisclosure(nested, () => nested.locator('summary').click());
    expect(innerHeights.some(value => value > 0 && value < Math.max(...innerHeights) * 0.9)).toBe(true);
    const closeHeights = await measureDisclosure(details, () => touch ? summary.tap() : summary.click());
    expect(closeHeights.some(value => value > 0 && value < Math.max(...closeHeights) * 0.9)).toBe(true);
    await expect(details).not.toHaveAttribute('open');
    await context.close();
  });
}

test('touch More panel has enter and exit motion with immediate native state', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3104/#work');
  const details = page.locator('.compact-dock details');
  const panel = details.locator('.more-links');
  await details.locator('summary').tap();
  await expect(details).toHaveAttribute('open');
  await expect(panel).toHaveCSS('opacity', '1');
  expect(await panel.evaluate(element => getComputedStyle(element).transitionDuration)).toContain('0.2s');
  await details.locator('summary').tap();
  await expect(details).not.toHaveAttribute('open');
  await expect(panel).toHaveCSS('opacity', '0');
  await context.close();
});

test('project pictures target websites and enlargement remains separately labelled', async ({ page }) => {
  await page.goto('/#work');
  for (const image of await page.locator('#work [data-case-image]').all()) {
    expect(await image.getAttribute('href')).toMatch(/^https:\/\//);
    expect(await image.getAttribute('aria-label')).toContain('website');
  }
  await expect(page.getByRole('link', { name: /Enlarge .* public product image/ })).toHaveCount(3);
});
