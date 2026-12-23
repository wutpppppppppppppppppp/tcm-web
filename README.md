# tcm-web

The public website of Thai Chemical Marketing Co., Ltd. (เคมีแหลมทองมาร์เกตติ้ง),
<https://thaichemicalmarketing.com>. It is a Next.js App Router site with no login, no
database and no CMS: all content lives in this repository.

## Deployment

The site is hosted on **Vercel**, connected to this GitHub repository.

- Every merge to `main` deploys to production.
- Every pull request gets its own preview deployment; Vercel posts the link on the PR.
- Deployments are identified by commit SHA. There are no releases or version tags.
- Environment variables are set in the Vercel project settings, not in git.

## Run it locally

Use Node 24 (`.node-version`); Node 22 is the oldest supported.

```sh
npm ci
cp .env.example .env.local   # every variable is optional
npm run dev                  # http://localhost:3000
```

Thai is the default language and is served without a prefix (`/`, `/about`). English lives
under `/en` (`/en`, `/en/about`). A browser set to English is redirected from `/` to `/en`,
so switch languages with TH / EN in the header.

## Common edits

### Page text

All visible text is in two files with the same structure:

- `src/locales/th.json`: Thai (default)
- `src/locales/en.json`: English

Each top-level key is a section of the site: `Index` (home page), `About`, `Contact`,
`Catalog`, `Footer`, `CatalogCard`, `SocialBtn`, `RootLayout` (menu), `Interface` (buttons and
small labels) and `Sectors` (industry names). Phone, email, LINE ID and address are under
`Contact.contact_info` and shown on every page; the first phone number is the main one.

**Keep both files' keys identical.** A key missing from one file shows up on the page as the
raw key name. This prints nothing when the two match:

```sh
diff <(jq -r 'paths(scalars)|join(".")' src/locales/en.json | sort) \
     <(jq -r 'paths(scalars)|join(".")' src/locales/th.json | sort)
```

Site-wide SEO (title, description, keywords, Open Graph) is in
`src/app/[locale]/layout.tsx`. The pages themselves are in `src/app/[locale]/(marketing)/`:
`page.tsx` (home), `about/`, `contact/`, `catalog/` and `catalog/[slug]/`.

### Products (catalog)

A product is identified by a slug such as `Talcum` or `MgO`.

1. Add the slug to `CATALOG_LIST` in `src/constants/CatalogList.ts`. This drives the catalog
   page, the home page product grid, the product pages, the sitemap and the e2e tests.
   In the same file, list its industries in `PRODUCT_SECTORS`.
2. Add an entry under `Catalog.<slug>` in **both** locale files, with `name`, `meta_title`,
   `meta_description`, `keywords`, `h1`, optional `h2`, and `p`.
3. Add images to `public/assets/images/` (next section).

Removing a product is the reverse: take it out of `CATALOG_LIST` and both locale files.

### Images

Images live in `public/assets/images/`. Product images are found by file name:

| File | Used for |
|---|---|
| `<slug>_1.jpeg` … `<slug>_3.jpeg` (or `.png`) | the gallery on the product page; `_1` is also the share image, and the picture in product lists |

Four products also have a close-up (`Powder-*.jpg`), listed in `src/libs/CatalogImages.ts`,
which is shown first. A product with no photo gets a drawn sack label with its name until
one is added. Other images (warehouse photos `tcm-*.jpg`, `line_qr.png`) are imported directly by the page that shows them; replace the file under the same name to
change it. Favicons and the share image are in `public/` and `public/assets/og-image.jpg`.

After adding or replacing photos, shrink them in place before committing:

```sh
node scripts/optimize-images.mjs --dry-run   # preview
node scripts/optimize-images.mjs
```

## Checks before merging

GitHub Actions CI is switched off (`gh workflow enable CI` turns it back on). Vercel's
build is the only check on a pull request, so these run on your machine instead: lint and
types on every commit, unit and e2e tests on every `git push` (`git push --no-verify`
skips them).

```sh
npm run lint          # ESLint (npm run lint:fix fixes most issues)
npm run check-types   # TypeScript
npm run test          # unit tests (Vitest)
npm run test:e2e      # builds the site, then smoke-tests every page in both languages
```

`test:e2e` needs Playwright's browser once: `npx playwright install chromium`. It fails on any
broken image or browser console error, so it catches a missing product image or a page that
no longer loads.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org)
(`feat: …`, `fix: …`, `docs: …`), enforced by a git hook. `npm run commit` asks a few
questions and writes the message for you. The pre-commit hook also lints the staged files and
type-checks the project.

Work on a branch and open a pull request; do not commit straight to `main`.

## More

- `CLAUDE.md`: conventions and history that are not obvious from the code.
- `docs/adr/`: why past decisions were made (for example, removing auth and Crowdin).
