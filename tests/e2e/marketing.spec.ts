import type { ConsoleMessage, Page, Response } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { CATALOG_LIST } from '../../src/constants/CatalogList';

// `localePrefix` is 'as-needed' with 'th' as the default locale, so Thai routes
// are served unprefixed and English routes carry an `/en` prefix. next-intl
// also negotiates the locale from `Accept-Language`, so each block below sends
// the header matching the routes it asks for — otherwise the browser default
// (en-US) redirects the unprefixed Thai routes to `/en`.
const LOCALES = [
  { code: 'th', prefix: '', browserLocale: 'th-TH' },
  { code: 'en', prefix: '/en', browserLocale: 'en-US' },
] as const;

const PAGES = ['/', '/about', '/contact', '/catalog'] as const;

/**
 * Assets referenced by the app that do not exist, and so fail on every request.
 * Empty now that every previously baselined path has been fixed; it stays so a
 * future defect can be baselined deliberately rather than by loosening checks.
 */
const KNOWN_MISSING_ASSETS: string[] = [];

/**
 * `@vercel/analytics` and `@vercel/speed-insights` are injected by the Vercel
 * edge network at runtime. Their scripts do not exist in a local or CI build,
 * so they 404 everywhere except a real deployment.
 */
const isVercelRuntimeScript = (source: string) => source.startsWith('/_vercel/');

/**
 * `next/image` wraps the real source in a `url` query parameter, so a failing
 * optimiser request has to be judged on what it was trying to load.
 */
const failingSource = (rawUrl: string) => {
  const url = new URL(rawUrl);

  return url.searchParams.get('url') ?? url.pathname;
};

const routeFor = (prefix: string, page: string) =>
  page === '/' ? prefix || '/' : `${prefix}${page}`;

/**
 * Next.js renders a page perfectly well while a client component throws
 * underneath it, so asserting on the document status alone would let exactly
 * the regressions we care about through. This watches for uncaught exceptions
 * and for sub-resources that fail to load.
 */
const watchForFailures = (page: Page) => {
  const pageErrors: string[] = [];
  const badResponses: string[] = [];

  page.on('pageerror', error => pageErrors.push(error.message));

  page.on('response', (response: Response) => {
    const source = failingSource(response.url());

    const expected = KNOWN_MISSING_ASSETS.includes(source) || isVercelRuntimeScript(source);

    if (response.status() >= 400 && !expected) {
      badResponses.push(`${response.status()} ${source}`);
    }
  });

  page.on('console', (message: ConsoleMessage) => {
    // Resource-load failures are covered by the response listener above, with
    // the URL attached; the console message for them carries no detail.
    // The missing `/_vercel/` scripts above also log a refusal to run their
    // 404 body once `nosniff` is set.
    if (
      message.type() === 'error'
      && !message.text().includes('Failed to load resource')
      && !message.text().includes('/_vercel/')
    ) {
      pageErrors.push(message.text());
    }
  });

  return { pageErrors, badResponses };
};

for (const locale of LOCALES) {
  test.describe(`${locale.code} marketing routes`, () => {
    test.use({ locale: locale.browserLocale });

    for (const path of PAGES) {
      const route = routeFor(locale.prefix, path);

      test(`${route} renders without client-side errors`, async ({ page }) => {
        const { pageErrors, badResponses } = watchForFailures(page);

        const response = await page.goto(route);

        expect(response?.status()).toBe(200);

        await expect(page.locator('html')).toHaveAttribute('lang', locale.code);
        await expect(page.locator('body')).toBeVisible();

        expect(pageErrors).toEqual([]);
        expect(badResponses).toEqual([]);
      });

      test(`${route} declares itself canonical and links its other language`, async ({ page, baseURL }) => {
        await page.goto(route);

        // Compared as parsed URLs: Next writes the site root without its slash.
        const hrefOf = async (selector: string) => new URL((await page.locator(selector).getAttribute('href'))!).href;

        expect(await hrefOf('link[rel="canonical"]')).toBe(new URL(route, baseURL).href);

        for (const other of LOCALES) {
          expect(await hrefOf(`link[rel="alternate"][hreflang="${other.code}"]`))
            .toBe(new URL(routeFor(other.prefix, path), baseURL).href);
        }

        await expect(page.locator('h1')).not.toHaveCount(0);
      });
    }

    test('navigation links point straight at this locale, with no redirect', async ({ page }) => {
      await page.goto(routeFor(locale.prefix, '/'));

      const hrefs = await page.locator('nav a').evaluateAll(links => links.map(link => link.getAttribute('href')));

      expect(hrefs.toSorted()).toEqual(PAGES.map(path => routeFor(locale.prefix, path)).toSorted());
    });
  });
}

test.describe('search and security metadata', () => {
  test.use({ locale: 'th-TH' });

  test('the home page describes the business as structured data', async ({ page }) => {
    await page.goto('/');

    const jsonLd = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}');

    expect(jsonLd['@type']).toBe('LocalBusiness');
    expect(jsonLd.address.postalCode).toBe('10600');
  });

  test('pages are served with security headers', async ({ page }) => {
    const response = await page.goto('/contact');
    const headers = response!.headers();

    expect(headers['content-security-policy']).toContain(`frame-ancestors 'none'`);
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  });

  test('the translation catalogue is not shipped to the browser', async ({ page }) => {
    const response = await page.goto('/about');

    // A key from the home page that the about page never renders.
    expect(await response!.text()).not.toContain('section_six_one_description');
  });
});

test.describe('catalog detail pages', () => {
  test.use({ locale: 'th-TH' });

  for (const slug of CATALOG_LIST) {
    test(`/catalog/${slug} resolves`, async ({ page }) => {
      const { pageErrors, badResponses } = watchForFailures(page);

      const response = await page.goto(`/catalog/${slug}`);

      expect(response?.status()).toBe(200);

      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('h1')).toHaveCount(1);

      expect(pageErrors).toEqual([]);
      expect(badResponses).toEqual([]);
    });
  }
});

test.describe('routing edges', () => {
  test.use({ locale: 'en-US' });

  test('an unknown locale falls through to a 404', async ({ page }) => {
    const response = await page.goto('/xx/about');

    expect(response?.status()).toBe(404);
  });

  test('an English browser is redirected to the /en tree', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test.describe('crawler endpoints', () => {
  test('robots.txt is served', async ({ request }) => {
    const response = await request.get('/robots.txt');

    expect(response.status()).toBe(200);
    expect(await response.text()).toContain('Sitemap');
  });

  test('sitemap.xml is served and lists both locales', async ({ request }) => {
    const response = await request.get('/sitemap.xml');

    expect(response.status()).toBe(200);

    const body = await response.text();

    expect(body).toContain('<urlset');
    expect(body).toContain('/en');
    expect(body).toContain('hreflang="en"');
  });
});
