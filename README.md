# Plural Origin

Plural Origin’s wholesale website is built with Astro and TypeScript. Buyers can browse eleven product catalogs in English or Spanish and request a quote from the contact section. Both languages share the same URLs. [View the live site](https://padronjosef.github.io/plural-origin/)

## Local development

Use Node.js 22.23.4 or later and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to generate the homepage, catalog pages, sitemap and legacy redirects in `dist/`. Run `pnpm preview` to browse the built site locally.

## Deployment

### GitHub Pages

Each push to `main` builds and publishes the site. To redeploy the current version of `main`, open **Actions → Deploy to GitHub Pages → Run workflow**. The workflow reads the origin and base path from GitHub Pages so that links, assets, redirects and sharing previews use the published address.

To build locally for the same address, run the following command.

```sh
SITE_URL=https://padronjosef.github.io SITE_BASE_PATH=/plural-origin pnpm build
```

### Bluehost

The default build targets the root of `https://pluralorigin.com/`. To deploy the packaged build, find the domain’s **Document Root** in **Websites → Manage Site → Files and Access**. Upload `plural-origin-bluehost.zip` with File Manager and extract it there. The domain’s document root should contain `index.html` directly. To create a new archive, run `pnpm build` with the default settings and zip the contents of `dist/`. [Bluehost document root guide](https://www.bluehost.com/blog/document-root-directory-structure-shared-hosting/)

## Content and branding

- Edit email, WhatsApp, phone and address details in `src/data/contact.ts`. Empty contact fields hide their links. Use international digits for the WhatsApp number.
- Edit category descriptions, catalog URLs and assortment ideas in `src/data/catalogs.ts`. Each catalog identifies distributed brands or reference brands that buyers can ask about. Logo paths and dimensions live in `src/data/brands.ts`.
- Edit homepage copy in `src/data/home.ts` and shared labels in `src/data/copy.ts`. The language switcher preserves the current URL. The FAQ supports keyboard navigation and opens one answer at a time.
- The editable Plural Origin™ logo is in `public/brand/plural-origin.svg`. The favicon uses its three colored strokes and is in `public/brand/symbol.svg`. The site uses text, icons and brand logos. Link previews show the Plural Origin logo.
- The palette uses deep blue `#10274B`, burgundy `#790D2D`, orange `#F36B21`, golden yellow `#FFB500`, cream `#F8F5EF` and white `#FFFFFF`. Fonts are served locally. Font licenses and logo credits are in `public/licenses/`.

## Verification

Playwright uses the stable Chrome channel. If Chrome is missing, install it with `pnpm exec playwright install chrome`.

```sh
pnpm check
pnpm test
pnpm audit:lighthouse
```

Set the same `SITE_URL` and `SITE_BASE_PATH` as the deployment to run `pnpm test` against its URL structure. The end-to-end tests cover desktop and mobile navigation, both languages, browser errors, HTTP responses, contact links, keyboard access and browsing without JavaScript. The Lighthouse audit runs its own local server and saves HTML reports, JSON reports and `summary.json` in `reports/lighthouse/`. The command fails if any category scores below 100. Scores depend on the browser, machine load and hosting environment.
