import { test, expect, type Page } from '@playwright/test';

type NativeEvent = { type: string; path: string; names?: string[] };
type ObservedWindow = Window & { caseEvents: NativeEvent[] };

async function observe(page: Page) {
  await page.addInitScript(() => {
    const state = window as unknown as ObservedWindow;
    state.caseEvents = [];
    const native = document.startViewTransition?.bind(document);
    if (!native) return;
    document.startViewTransition = callback => {
      state.caseEvents.push({ type: 'start', path: location.pathname });
      const transition = native(callback);
      void transition.ready.then(() => state.caseEvents.push({ type: 'ready', path: location.pathname,
        names: [...document.querySelectorAll<HTMLElement>('[data-case-image]')].filter(element => element.getClientRects().length && element.style.viewTransitionName === 'case-product').map(element => element.dataset.caseImage!),
      }), () => state.caseEvents.push({ type: 'skipped', path: location.pathname }));
      void transition.finished.then(() => state.caseEvents.push({ type: 'finished', path: location.pathname }));
      return transition;
    };
  });
}

async function home(page: Page, project = 'inforge') {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await observe(page);
  await page.goto('/#home');
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await page.locator(`#work [data-case-image="${project}"]`).scrollIntoViewIfNeeded();
  await page.waitForTimeout(650);
}

function link(page: Page, project = 'inforge') { return page.locator(`#work a[href="/work/${project}"]`); }
async function clean(page: Page) {
  await expect(page.locator('html')).not.toHaveAttribute('data-case-transition');
  expect(await page.locator('[data-case-image]').evaluateAll(elements => elements.every(element => (element as HTMLElement).style.viewTransitionName !== 'case-product'))).toBe(true);
}

for (const project of ['prepstack', 'inforge', 'vaultdrive']) {
  test(`${project} carries one real image into its case without reloading`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await home(page, project);
    await page.evaluate(() => { (window as Window & { continuityMarker?: string }).continuityMarker = 'same-document'; });
    await link(page, project).click();
    await expect(page).toHaveURL(new RegExp(`/work/${project}$`));
    await expect(page.locator('#case-title')).toBeFocused();
    await clean(page);
    const events = await page.evaluate(() => (window as unknown as ObservedWindow).caseEvents);
    expect(events.find(event => event.type === 'ready')?.names).toEqual([project]);
    expect(await page.evaluate(() => (window as Window & { continuityMarker?: string }).continuityMarker)).toBe('same-document');
    await expect(page.locator('.case-page img').first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

for (const mode of ['reduced', 'unsupported', 'throwing-api'] as const) {
  test(`${mode} preserves immediate case navigation and cleans snapshots`, async ({ page }) => {
    await home(page);
    if (mode === 'reduced') await page.emulateMedia({ reducedMotion: 'reduce' });
    if (mode === 'unsupported') await page.evaluate(() => Object.defineProperty(document, 'startViewTransition', { configurable: true, value: undefined }));
    if (mode === 'throwing-api') await page.evaluate(() => { document.startViewTransition = () => { throw new Error('Unavailable compositor'); }; });
    await link(page).click();
    await expect(page).toHaveURL(/\/work\/inforge$/);
    await expect(page.locator('#case-title')).toHaveText('InForge');
    await clean(page);
    expect(await page.evaluate(() => (window as unknown as ObservedWindow).caseEvents)).toEqual([]);
  });
}

test('keyboard and modified clicks retain Next/native link behavior', async ({ page, context }) => {
  await home(page);
  const popupPromise = context.waitForEvent('page');
  await link(page).click({ modifiers: ['ControlOrMeta'] });
  const popup = await popupPromise;
  await popup.waitForURL(/\/work\/inforge$/);
  await expect(page).toHaveURL(/\/#home$/);
  await popup.close();
  await link(page).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/work\/inforge$/);
  expect(await page.evaluate(() => (window as unknown as ObservedWindow).caseEvents)).toEqual([]);
  await clean(page);
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => document.activeElement?.getBoundingClientRect().width)).toBeGreaterThan(0);
});

test('Back/Forward and Selected work return preserve history, scroll and clean state', async ({ page }) => {
  const warnings: string[] = [];
  page.on('console', message => { if (message.text().includes('script tag while rendering')) warnings.push(message.text()); });
  await home(page);
  const priorScroll = await page.evaluate(() => scrollY);
  await link(page).click();
  await expect(page).toHaveURL(/\/work\/inforge$/);
  await clean(page);
  await page.goBack();
  await expect(page).toHaveURL(/\/#home$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(priorScroll - 100);
  await clean(page);
  await page.goForward();
  await expect(page).toHaveURL(/\/work\/inforge$/);
  await clean(page);
  await page.getByRole('link', { name: '← Selected work', exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await clean(page);
  await expect(page.locator('#work [data-case-image="inforge"]')).toBeVisible();
  const returned = await page.evaluate(() => (window as unknown as ObservedWindow).caseEvents.filter(event => event.type === 'ready' && event.path === '/'));
  expect(returned.length).toBeGreaterThanOrEqual(2);
  expect(warnings).toEqual([]);
});

test('touch supports shared-image forward and reverse journeys instead of desktop-only fallback', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  await observe(page);
  await page.goto('http://127.0.0.1:3104/#home');
  await page.locator('.inforge .product-image-link').scrollIntoViewIfNeeded();
  await page.waitForTimeout(650);
  await link(page).tap();
  await expect(page).toHaveURL(/\/work\/inforge$/);
  await clean(page);
  await page.getByRole('link', { name: '← Selected work', exact: true }).tap();
  await expect(page).toHaveURL(/\/#work$/);
  await clean(page);
  const ready = await page.evaluate(() => (window as unknown as ObservedWindow).caseEvents.filter(event => event.type === 'ready'));
  expect(ready.some(event => event.path === '/work/inforge')).toBe(true);
  expect(ready.some(event => event.path === '/')).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  await context.close();
});

test('slow destinations release the snapshot while navigation continues', async ({ page }) => {
  await page.route('**/work/inforge*', async route => {
    await new Promise(resolve => setTimeout(resolve, 1700));
    await route.continue();
  });
  await home(page);
  await link(page).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-case-transition', { timeout: 1000 });
  await expect(page).toHaveURL(/\/work\/inforge$/);
  await clean(page);
});

test('interrupted transitions continue navigation without stale names or overlays', async ({ page }) => {
  await home(page);
  await page.evaluate(() => {
    const native = document.startViewTransition.bind(document);
    document.startViewTransition = callback => {
      const transition = native(callback);
      setTimeout(() => dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })), 20);
      return transition;
    };
  });
  await link(page).click();
  await expect(page).toHaveURL(/\/work\/inforge$/);
  await clean(page);
});

test('no-JS project and return links remain ordinary usable anchors', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3104/#work');
  await page.getByRole('link', { name: 'Read case study', exact: false }).click();
  await expect(page).toHaveURL(/\/work\/prepstack$/);
  await expect(page.locator('#case-title')).toBeVisible();
  await page.getByRole('link', { name: '← Selected work', exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator('#work-title')).toBeVisible();
  await context.close();
});
