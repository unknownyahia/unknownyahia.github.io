/** The parts of the site that move or answer. */
import { expect, test } from '@playwright/test';
import { loop, mistakes, principles, rules } from '../src/data/principles';
import { ids, me, pageOf, projects } from '../src/data/site';

test('the watch shows the time in Qatar, and says what each dial is about', async ({ page }) => {
  await page.goto('/');
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Qatar', hour: '2-digit', minute: '2-digit' });
  await expect.poll(async () => (await page.locator('[data-clock]').textContent()) === time.format(new Date())).toBe(true);
  await expect(page.locator('[data-code]')).toHaveText(/^\d{3} \d{3}$/);

  const usual = page.locator('[data-tell=""]');
  await expect(usual).toBeVisible();
  for (const id of ids) {
    await page.locator(`.dial[data-dial=${id}]`).hover();
    await expect(page.locator(`#tell-${id}`)).toBeVisible();
    await expect(usual).toBeHidden();
  }
  await page.mouse.move(1, 1);
  await expect(usual).toBeVisible();
});

test('the watch can be used with the keyboard', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip the menu' })).toBeFocused();
  await page.locator('.dial[data-dial=aeris]').focus();
  await expect(page.locator('#tell-aeris')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('#aeris')).toBeInViewport();
});

test('a dial leads to its project, and the small watch leads back', async ({ page }) => {
  // On a screen as wide as this one the small watch stands in the margin.
  await page.setViewportSize({ width: 1700, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const small = page.getByRole('link', { name: 'Back to the watch at the top' });
  await expect(small).toBeHidden();
  await page.locator('.dial[data-dial=khalil]').click();
  await expect(page.locator('#khalil')).toBeInViewport();
  await expect(small).toBeVisible();
  await expect(small).toHaveAttribute('data-at', 'khalil');
  await small.click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(small).toBeHidden();
});

test('on a smaller screen the small watch comes only to those who scroll back up', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const small = page.getByRole('link', { name: 'Back to the watch at the top' });
  const goTo = (top: number) => page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
  await goTo(3000);
  await page.waitForTimeout(300);
  await expect(small).toBeHidden();
  await goTo(2800);
  await expect(small).toBeVisible();
  await goTo(3200);
  await expect(small).toBeHidden();
});

test('the verse holds with two words and breaks with the third', async ({ page }) => {
  await page.goto('/');
  const verse = page.locator('#khalil .choices');
  await expect(verse.getByText('The meter holds. It is al-wāfir')).toBeVisible();
  await page.getByRole('radio', { name: 'the moon' }).check();
  await expect(verse.getByText('Here the line breaks')).toBeVisible();
  await expect(verse.getByText('The meter holds. It is al-wāfir')).toBeHidden();
  await expect(page.locator('#khalil [data-verdict]')).toContainText('Here the line breaks');
  await expect(page.locator('#khalil .fact')).toContainText('do not settle for less than the moon.', { useInnerText: true });
  await page.getByRole('radio', { name: 'the Pleiades' }).check();
  await expect(verse.getByText('The meter holds with this word, too.')).toBeVisible();
});

test('the slider and the picture both move the edge between night and day', async ({ page }) => {
  await page.goto('/');
  const shot = page.locator('#mingrove .shot');
  const slider = page.getByRole('slider', { name: 'From night to day' });
  await slider.fill('80');
  await expect(shot).toHaveCSS('--split', '80');
  await shot.scrollIntoViewIfNeeded();
  const box = await shot.boundingBox();
  if (!box) throw new Error('There is no picture.');
  await page.mouse.click(box.x + box.width * 0.2, box.y + box.height * 0.5);
  expect(Number(await slider.inputValue())).toBeLessThan(35);
});

test('the bars say how many visits a month had', async ({ page }) => {
  await page.goto('/');
  const readout = page.locator('#clearplate [data-readout]');
  await expect(readout).toHaveText('January 2024: 707 inspection visits');
  const chart = page.locator('#clearplate svg');
  await chart.scrollIntoViewIfNeeded();
  const box = await chart.boundingBox();
  if (!box) throw new Error('There is no chart.');
  await page.mouse.move(box.x + box.width * (15.5 / 24), box.y + box.height - 4);
  await expect(readout).toHaveText('April 2025: 385 inspection visits');
  await page.mouse.move(1, 1);
  await expect(readout).toHaveText('January 2024: 707 inspection visits');
});

test('the back of the watch turns to the principle that somebody points at', async ({ page }) => {
  await page.goto('/');
  const back = page.locator('.case-back');
  const rows = page.locator('#how .nine > li');
  await expect(rows).toHaveCount(principles.length);
  /** Whether the name of this principle stands under the bead: in the middle, and at the top. */
  const onTop = (i: number) => back.evaluate((watch, n) => {
    const { left, top, width } = watch.getBoundingClientRect();
    const name = watch.querySelectorAll('.name')[n]?.getBoundingClientRect();
    if (!name) return false;
    return Math.abs(name.left + name.width / 2 - left - width / 2) < width / 100 && name.top - top < width / 4;
  }, i);
  expect(await onTop(0)).toBe(true);
  for (const i of [3, 8, 1]) {
    await rows.nth(i).hover();
    await expect.poll(() => onTop(i)).toBe(true);
    expect(await onTop(0)).toBe(false);
  }
  // The keyboard goes from proof to proof.
  await rows.nth(4).getByRole('link').focus();
  await expect.poll(() => onTop(4)).toBe(true);

  // No name runs into its neighbour: nine of them share a circle with a radius of 304.
  const longest = await back.locator('.name').evaluateAll((names) => Math.max(...names.map((name) => (name as unknown as SVGTextElement).getComputedTextLength())));
  expect(longest).toBeLessThan((2 * Math.PI * 304) / principles.length - 12);
});

test('the working rules unfold', async ({ page }) => {
  await page.goto('/');
  const all = page.locator('#how .rules li');
  await expect(all).toHaveCount(rules.length);
  await expect(all.first()).toBeHidden();
  await page.getByText('And twelve working rules').click();
  await expect(all.first()).toBeVisible();
  await expect(all.last()).toBeVisible();
});

test('a mistake opens with the four steps of the loop, and closes the one before', async ({ page }) => {
  await page.goto('/');
  const log = page.locator('#how .log details');
  await expect(log).toHaveCount(mistakes.length);
  await expect(log.nth(1).getByText('Push through')).toBeVisible();
  await log.nth(3).locator('summary').click();
  for (const step of loop) await expect(log.nth(3).getByText(step, { exact: true })).toBeVisible();
  await expect(log.nth(1).getByText('Push through')).toBeHidden();
});

test('a project has a button for its code only when its code is public', async ({ page }) => {
  for (const id of ids) {
    const { code, name } = projects[id];
    for (const address of ['/', pageOf(id)]) {
      await page.goto(address);
      const button = page.getByRole('link', { name: `Code on GitHub: ${name}` });
      if (code) await expect(button).toHaveAttribute('href', code);
      else await expect(button).toHaveCount(0);
    }
  }
});

test('a name in Arabic letters is a shape that says what it is', async ({ page }) => {
  for (const id of ids) {
    const { arabic } = projects[id];
    await page.goto(pageOf(id));
    const name = page.locator('.names .arabic');
    if (arabic) await expect(name).toHaveAttribute('aria-label', arabic);
    else await expect(name).toHaveCount(0);
  }
});

test('one can write to the owner from every page', async ({ page }) => {
  for (const address of ['/', ...ids.map(pageOf)]) {
    await page.goto(address);
    await expect(page.getByRole('link', { name: me.email })).toHaveAttribute('href', `mailto:${me.email}`);
  }
});

test('from project to project, all the way round', async ({ page }) => {
  await page.goto(pageOf('runner'));
  for (const id of [...ids.slice(1), 'runner'] as const) {
    await page.locator('footer a.next').click();
    await expect(page).toHaveURL(pageOf(id));
    await expect(page.locator('h1')).toHaveText(projects[id].name);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('everything can still be read, and the verse still answers', async ({ page }) => {
    await page.goto('/');
    for (const id of ids) await expect(page.locator(`#${id} .links a[href="${pageOf(id)}"]`)).toBeVisible();
    await page.locator('#word-moon').check({ force: true });
    await expect(page.locator('#khalil .choices').getByText('Here the line breaks')).toBeVisible();
    await expect(page.locator('.small-watch')).toBeHidden();
  });
});
