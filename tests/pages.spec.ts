/** What has to be true of every page. */
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { pages } from './site';

/** Opens a page, and loads what it would load only when somebody scrolls. */
async function open(page: Page, address: string) {
  await page.goto(address);
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    await Promise.all([...document.images].map((image) => image.decode()));
    await document.fonts.ready;
  });
}

test('an address that does not exist leads to a page that helps', async ({ page }) => {
  const faults: string[] = [];
  page.on('pageerror', (error) => faults.push(String(error)));
  page.on('response', (response) => { if (response.status() >= 400 && response.request().resourceType() !== 'document') faults.push(response.url()); });
  const answer = await page.goto('/projects/nothing/here');
  expect(answer?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Nothing at this address');
  await expect(page.locator('.dial')).toHaveCount(7);
  expect(faults).toEqual([]);
});

for (const address of pages) {
  test.describe(address, () => {
    test('loads without a fault, and nothing comes from another address', async ({ page, baseURL }) => {
      const faults: string[] = [];
      page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) faults.push(message.text()); });
      page.on('pageerror', (error) => faults.push(String(error)));
      page.on('response', (response) => { if (response.status() >= 400) faults.push(`${response.status()} ${response.url()}`); });
      page.on('request', (request) => { if (!request.url().startsWith(baseURL ?? '')) faults.push(`from outside: ${request.url()}`); });
      await open(page, address);
      expect(faults).toEqual([]);
    });

    test('says what it is', async ({ page }) => {
      await page.goto(address);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Yahia Zagad/);
      const about = await page.locator('meta[name=description]').getAttribute('content');
      expect(about?.length).toBeGreaterThan(20);
      expect(about?.length).toBeLessThan(200);
      // Its picture for shared links is there.
      const card = new URL(await page.locator('meta[property="og:image"]').getAttribute('content') ?? '');
      expect((await page.request.get(card.pathname)).status()).toBe(200);
      // The browser around the page takes the colour of its first screen.
      const colour = await page.locator('meta[name=theme-color]').getAttribute('content');
      const ground = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
      const hex = `#${(ground.match(/\d+/g) ?? []).slice(0, 3).map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`;
      expect(colour).toBe(hex);
    });

    test('can be used by everybody', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, address);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`)).toEqual([]);
    });

    test('fits every screen', async ({ page }) => {
      await open(page, address);
      for (const width of [320, 360, 414, 600, 768, 900, 1024, 1280, 1440, 1920, 2560]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width} px wide`).toBe(width);
      }
    });

    test('stands still for those who asked for less motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(address);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });

    test('leads only to places that exist', async ({ page }) => {
      await page.goto(address);
      const links = await page.locator('a[href]').evaluateAll((all) => [...new Set(all.map((a) => (a as HTMLAnchorElement).href))]);
      const here = new URL(page.url()).origin;
      for (const link of links.filter((href) => href.startsWith(here))) {
        const { pathname, hash } = new URL(link);
        const answer = await page.request.get(pathname);
        expect(answer.status(), link).toBe(200);
        if (hash) expect(await answer.text(), link).toContain(`id="${hash.slice(1)}"`);
      }
    });
  });
}
