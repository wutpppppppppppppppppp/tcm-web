import { expect, test } from '@playwright/test';

// From the narrowest phone still in use to one held on its side.
const SCREENS = [
  { name: 'small phone', width: 320, height: 568 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'phone on its side', width: 740, height: 360 },
] as const;

const LOCALES = [
  { prefix: '', browserLocale: 'th-TH' },
  { prefix: '/en', browserLocale: 'en-US' },
] as const;

const PAGES = ['', '/about', '/contact', '/catalog', '/catalog/Talcum', '/catalog/Swimming_pool'] as const;

for (const { name, width, height } of SCREENS) {
  for (const { prefix, browserLocale } of LOCALES) {
    test.describe(`${name}, ${browserLocale}`, () => {
      test.use({ viewport: { width, height }, locale: browserLocale, hasTouch: true, isMobile: true });

      for (const path of PAGES) {
        const route = `${prefix}${path}` || '/';

        test(`${route} fits the screen and keeps Call and LINE in reach`, async ({ page }) => {
          await page.goto(route);

          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

          expect(overflow).toBeLessThanOrEqual(0);

          const bar = page.getByRole('complementary');

          await expect(bar.locator('a[href^="tel:+66"]')).toBeInViewport({ ratio: 1 });
          await expect(bar.locator('a[href^="https://line.me/"]')).toBeInViewport({ ratio: 1 });
        });
      }
    });
  }
}

test.describe('tablets', () => {
  test.use({ locale: 'th-TH' });

  for (const width of [768, 1024]) {
    test(`the header fits at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 768 });
      await page.goto('/');

      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('phone interactions', () => {
  test.use({ viewport: { width: 390, height: 844 }, locale: 'en-US', hasTouch: true, isMobile: true });

  test('the menu stays on screen while scrolling', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('contentinfo').scrollIntoViewIfNeeded();

    await expect(page.getByRole('navigation').getByRole('link', { name: 'Catalog' })).toBeInViewport({ ratio: 1 });
  });

  test('the contact bar does not cover the end of the page', async ({ page }) => {
    await page.goto('/en');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));

    await expect(page.getByText(/^© \d{4}/)).toBeInViewport({ ratio: 1 });

    const footer = await page.getByRole('contentinfo').boundingBox();
    const bar = await page.getByRole('complementary').boundingBox();

    expect(bar!.y).toBeGreaterThanOrEqual(Math.floor(footer!.y + footer!.height));
  });

  test('a product page names its product in the contact bar', async ({ page }) => {
    await page.goto('/en/catalog/Graphite');

    await expect(page.getByRole('complementary')).toContainText('Ask about Graphite Powder');
  });

  test('swiping the gallery moves the selected thumbnail', async ({ page }) => {
    await page.goto('/en/catalog/Talcum');

    const gallery = page.getByRole('group', { name: 'Product photos' });

    await expect(gallery.getByRole('button', { name: 'Photo 1' })).toHaveAttribute('aria-pressed', 'true');

    await gallery.getByRole('img', { name: 'Photo 2' }).scrollIntoViewIfNeeded();

    await expect(gallery.getByRole('button', { name: 'Photo 2' })).toHaveAttribute('aria-pressed', 'true');

    await gallery.getByRole('button', { name: 'Photo 3' }).tap();

    await expect(gallery.getByRole('img', { name: 'Photo 3' })).toBeInViewport({ ratio: 0.9 });
  });
});

test.describe('catalog search', () => {
  test.use({ viewport: { width: 390, height: 844 }, locale: 'th-TH' });

  test('narrows the list, whichever way a Thai loanword is spelled', async ({ page }) => {
    await page.goto('/catalog');

    const products = page.locator('main li h2');

    await expect(products).toHaveCount(8);

    await page.getByRole('textbox').fill('กราไฟต์');

    await expect(products).toHaveCount(1);
  });

  test('offers a call when nothing matches, and says so when it is sold anyway', async ({ page }) => {
    await page.goto('/catalog');
    await page.getByRole('textbox').fill('gypsum');

    await expect(page.locator('main')).toContainText('อยู่ในรายการสินค้าอื่นที่เราจำหน่าย');

    await page.getByRole('textbox').fill('zzz');

    await expect(page.locator('main')).toContainText('ไม่พบสินค้าที่ตรงกับ “zzz”');
    await expect(page.locator('main a[href^="tel:"]')).toBeVisible();
  });
});
