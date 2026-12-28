import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { chapters } from '../../src/config/chapters';

const cases = ['prepstack', 'inforge', 'vaultdrive'];

async function ready(page: Page, path = '/') {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

async function noOverflow(page: Page) {
  const size = await page.evaluate(() => ({ viewport: innerWidth, content: document.documentElement.scrollWidth }));
  expect(size.content, JSON.stringify(size)).toBeLessThanOrEqual(size.viewport + 1);
}

async function loadCaptureMedia(page: Page) {
  // A full-page screenshot alone does not load offscreen lazy images.
  for (const image of await page.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await image.evaluate(element => (element as HTMLImageElement).decode());
    await expect(image).toHaveCSS('background-image', 'none');
  }
  await page.evaluate(() => scrollTo(0, 0));
}

test('all chapters, skill categories and project routes are available', async ({ page, request }) => {
  await ready(page);
  await expect(page.locator('h1')).toHaveCount(1);
  for (const [id] of chapters) await expect(page.locator(`#${id}`)).toBeVisible();
  await expect(page.locator('.skills-list article')).toHaveCount(8);
  await expect(page.locator('.journey-example')).not.toHaveAttribute('open');
  for (const slug of cases) {
    await expect(page.locator(`a[href="/work/${slug}"]`).first()).toBeVisible();
    const response = await request.get(`/work/${slug}`);
    expect(response.status()).toBe(200);
  }
  const resume = await page.locator('.hero-resume-access a').getAttribute('href');
  const response = await request.get(resume!);
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/pdf');
  await expect(page.locator('#contact a[href^="mailto:"]')).toBeVisible();
});

// Boundary samples, not the Cartesian product of every device and viewport.
for (const [width, height] of [[320,568],[390,844],[600,800],[768,1024],[899,900],[900,720],[901,720],[1024,768],[1199,719],[1200,720],[1366,768],[1440,900],[1366,519],[1366,520]]) {
  test(`responsive layout ${width}x${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await ready(page);
    await noOverflow(page);
    const side = width >= 900 && height >= 520;
    await expect(page.locator('.signature-dock')).toBeVisible({ visible: side });
    await expect(page.locator('.compact-dock')).toBeVisible({ visible: !side });
    const dock = page.locator(side ? '.signature-dock' : '.compact-dock');
    for (const control of await dock.locator(':scope > a, :scope > details > summary').all()) {
      const box = await control.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(44);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
    const bounds = await dock.boundingBox();
    expect(bounds!.y).toBeGreaterThanOrEqual(0);
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(height);
    const portrait = await page.locator('[data-motion="hero-photo"]').boundingBox();
    const surname = await page.locator('[data-motion="hero-surname"]').boundingBox();
    expect(portrait!.x).toBeGreaterThanOrEqual(0);
    expect(portrait!.x + portrait!.width).toBeLessThanOrEqual(width);
    expect(surname!.x).toBeGreaterThanOrEqual(-1);
    expect(surname!.x + surname!.width).toBeLessThanOrEqual(width + 1);
    if ([390,768,1440].includes(width)) {
      await loadCaptureMedia(page);
      await page.screenshot({ path: info.outputPath(`homepage-${width}.jpg`), fullPage: true, type: 'jpeg', quality: 78 });
      await page.locator('#home').screenshot({ path: info.outputPath(`hero-${width}.jpg`), type: 'jpeg', quality: 85 });
    }
  });
}

test('native anchors, scroll-aware location/theme and history', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await ready(page);
  const dock = page.getByRole('navigation', { name: 'Main navigation', exact: true });
  for (const [id] of chapters) {
    await dock.locator(`[data-section="${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(dock.locator(`[data-section="${id}"]`)).toHaveAttribute('aria-current', 'location');
  }
  await page.goBack();
  await expect(page).toHaveURL(/#education$/);
  await page.goForward();
  await expect(page).toHaveURL(/#contact$/);
  await page.setViewportSize({ width: 1440, height: 1600 });
  await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('body')).toHaveAttribute('data-nav-theme', 'dark');
  await page.setViewportSize({ width: 1440, height: 900 });
  // Passive scroll must update theme/location without adding a history entry/hash.
  await page.locator('#experience').evaluate(element => element.scrollIntoView());
  await expect(dock.locator('[data-section="experience"]')).toHaveAttribute('aria-current', 'location');
  await expect(page.locator('body')).toHaveAttribute('data-nav-theme', 'light');
  await expect(page).toHaveURL(/#contact$/);
  await ready(page, '/#skills');
  await expect(dock.locator('[data-section="skills"]')).toHaveAttribute('aria-current', 'location');
});

test('compact menu keyboard, selection, outside click and focus clearance', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  const menu = page.locator('.compact-dock details');
  const trigger = menu.locator('summary');
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open');
  await page.keyboard.press('Tab');
  await expect(menu.locator('[data-section="skills"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.locator('[data-section="skills"]').click();
  await expect(menu).not.toHaveAttribute('open');
  await expect(page.locator('#skills')).toBeFocused();
  await trigger.click();
  await page.locator('#skills h2').click();
  await expect(menu).not.toHaveAttribute('open');
  const email = page.locator('.contact-email');
  await email.focus();
  await expect(email).toBeFocused();
  const emailBox = await email.boundingBox();
  const dockBox = await page.locator('.compact-dock').boundingBox();
  expect(emailBox!.y + emailBox!.height).toBeLessThan(dockBox!.y);
});

test('native disclosures and keyboard-operable file example', async ({ page }) => {
  await ready(page, '/#skills');
  await page.locator('.journey-example > summary').click();
  const confirm = page.getByRole('button', { name: 'Confirm upload' });
  await confirm.focus();
  await page.keyboard.press('Enter');
  await expect(confirm).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#journey-explanation h4')).toHaveText('Confirm upload');
  await expect(page.locator('.journey-path-active')).toHaveCSS('stroke-dashoffset', '0px');
  await page.locator('.diagram-text > summary').click();
  await expect(page.locator('.diagram-text li')).toHaveCount(3);
  const disclosure = page.locator('.contribution-disclosure').first();
  await disclosure.locator('summary').click();
  await expect(disclosure).toHaveAttribute('open');
});

test('copy success, repeated clicks, reset and permission failure', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      writeText: async (text: string) => { (window as unknown as { copiedEmail: string }).copiedEmail = text; },
    } });
  });
  await ready(page, '/#contact');
  const button = page.getByRole('button', { name: 'Copy email' });
  await button.click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  const email = await page.locator('.contact-email').textContent();
  expect(await page.evaluate(() => (window as unknown as { copiedEmail: string }).copiedEmail)).toBe(email);
  await button.click();
  await expect(page.getByRole('status')).toHaveText('Email address copied.');
  await expect(page.getByRole('status')).toBeEmpty({ timeout: 7000 });
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => { throw new Error('Denied'); } } }); });
  await button.click();
  await expect(page.getByRole('status')).toContainText('Could not copy');
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
});

for (const slug of cases) {
  test(`case ${slug}: shell, media, links, metadata and contrast`, async ({ page }, info) => {
    await ready(page, `/work/${slug}`);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#evidence')).toContainText('Evidence');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`/work/${slug}$`));
    await expect(page.locator('.case-next a').first()).toHaveAttribute('href', /^\/work\//);
    for (const width of [320,768,1440]) {
      await page.setViewportSize({ width, height: 900 });
      await noOverflow(page);
      if (width !== 768) {
        await loadCaptureMedia(page);
        await page.screenshot({ path: info.outputPath(`${slug}-${width}.jpg`), fullPage: true, type: 'jpeg', quality: 78 });
      }
    }
    const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
    expect(result.violations).toEqual([]);
    await page.locator('.case-reading').first().evaluate(element => element.scrollIntoView());
    await expect(page.locator('body')).toHaveAttribute('data-nav-theme', 'light');
    await expect(page.locator('.signature-dock [data-section="work"]')).toHaveAttribute('aria-current', 'location');
  });
}

test('homepage accessibility including open menus and disclosures', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  await page.locator('.journey-example > summary').click();
  await page.locator('.contribution-disclosure summary').first().click();
  await page.locator('.compact-dock summary').click();
  const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze();
  expect(result.violations).toEqual([]);
});

test('failed image and fonts preserve readable content and actions', async ({ page }) => {
  await page.route('**/*', route => ['image','font'].includes(route.request().resourceType()) ? route.abort() : route.continue());
  await ready(page);
  // Offscreen lazy images must enter the viewport before a network failure can occur.
  for (const media of await page.locator('.product-media').all()) {
    await media.scrollIntoViewIfNeeded();
    await expect(media.locator('.product-image-fallback')).toBeVisible();
  }
  await expect(page.locator('.product-image-fallback')).toHaveCount(3);
  await expect(page.locator('.hero-resume-access a')).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
  await noOverflow(page);
});

test('404 returns a real error response and recovery links', async ({ page }) => {
  const response = await page.goto('/work/does-not-exist');
  expect(response!.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Return home' })).toBeVisible();
});

test('no JavaScript: native navigation, complete text and contact remain usable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3104/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-motion="hero-photo"] img')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Copy email' })).toBeDisabled();
  await page.locator('.compact-dock summary').click();
  await page.locator('.compact-dock [data-section="skills"]').click();
  await page.locator('.journey-example > summary').click();
  await page.locator('.diagram-text > summary').click();
  await expect(page.locator('.diagram-text li')).toHaveCount(3);
  await expect(page.locator('.skills-list article')).toHaveCount(8);
  await expect(page.locator('.hero-resume-access a')).toBeVisible();
  await expect(page.locator('a[href^="mailto:"]')).toBeVisible();
  await noOverflow(page);
  await context.close();
});

test('normal motion settles into the approved readable hero', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await ready(page);
  await expect(page.locator('html')).toHaveAttribute('data-motion-mode', 'full');
  await expect(page.locator('html')).toHaveAttribute('data-hero-intro', 'settled', { timeout: 6000 });
  await expect(page.locator('html')).not.toHaveClass(/intro/, { timeout: 6000 });
  await expect(page.locator('[data-motion="hero-title"]')).toHaveCSS('opacity', '1');
  await expect(page.locator('[data-motion="hero-photo"]')).toHaveCSS('opacity', '1');
  await page.getByRole('link', { name: 'View work', exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
});

test('keyboard traversal reaches visible controls without dock obstruction', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  let reachedContact = false;
  for (let index = 0; index < 65; index++) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement;
      const rect = element.getBoundingClientRect();
      const dock = document.querySelector('.compact-dock')!;
      return { tag: element.tagName, height: rect.height, top: rect.top, bottom: rect.bottom,
        dock: dock.contains(element), dockTop: dock.getBoundingClientRect().top,
        contact: element.matches('a[href^="mailto:"]'), opacity: getComputedStyle(element).opacity };
    });
    if (focus.tag === 'BODY') break;
    expect(focus.height).toBeGreaterThan(0);
    expect(focus.opacity).not.toBe('0');
    expect(focus.top).toBeGreaterThanOrEqual(-1);
    if (!focus.dock) expect(focus.bottom).toBeLessThanOrEqual(focus.dockTop - 1);
    reachedContact ||= focus.contact;
  }
  expect(reachedContact).toBe(true);
});

test('touch laptop uses compact navigation and text enlargement reflows', async ({ browser }) => {
  const context = await browser.newContext({ hasTouch: true, reducedMotion: 'reduce', viewport: { width: 1024, height: 768 } });
  const page = await context.newPage();
  await ready(page, 'http://127.0.0.1:3104/');
  await expect(page.locator('.compact-dock')).toBeVisible();
  await expect(page.locator('.signature-dock')).toBeHidden();
  await page.setViewportSize({ width: 320, height: 800 });
  await page.evaluate(() => {
    const elements = [...document.querySelectorAll<HTMLElement>('h1,h2,h3,h4,p,li,a,button,summary,figcaption,span')];
    const sizes = elements.map(element => parseFloat(getComputedStyle(element).fontSize));
    elements.forEach((element, index) => { element.style.fontSize = `${sizes[index] * 1.3}px`; });
  });
  await noOverflow(page);
  await context.close();
});
