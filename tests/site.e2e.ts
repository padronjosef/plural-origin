import { test as base, expect } from '@playwright/test';
import { homeContent } from '../src/data/home';

const test = base.extend<{ browserErrors: void }>({
  browserErrors: [async ({ page }, use) => {
    const problems: string[] = [];
    page.on('pageerror', error => problems.push(error.message));
    page.on('console', msg => {
      if (['warning', 'error'].includes(msg.type())) problems.push(msg.type() + ' ' + msg.text());
    });
    page.on('response', res => {
      if (res.status() >= 400) problems.push(res.status() + ' ' + res.url());
    });
    await use();
    expect(problems).toEqual([]);
  }, { auto: true }]
});

const slugs = {
  es: ['hogar-y-cocina', 'herramientas-y-ferreteria', 'electronica-y-tecnologia', 'fragancias-y-cuidado-personal', 'bebe-y-crianza', 'juguetes-juegos-y-coleccionables', 'articulos-para-mascotas', 'deportes-y-aire-libre', 'cesped-y-jardin', 'electricidad-e-iluminacion', 'almacenamiento-y-organizacion'],
  en: ['home-and-kitchen', 'tools-and-hardware', 'electronics-and-technology', 'fragrances-and-personal-care', 'baby-and-nursery', 'toys-games-and-collectibles', 'pet-supplies', 'sports-and-outdoors', 'lawn-and-garden', 'electrical-and-lighting', 'storage-and-organization']
};
const catalogPaths = slugs.en.map(slug => '/catalogs/' + slug + '/');
const catalogStrips = [
  { example: 'KitchenAid', references: true }, { example: 'Klein Tools', references: true },
  { example: 'Sony', references: true }, { example: 'Dior', references: false },
  { example: 'Pampers', references: false }, { example: 'LEGO', references: false },
  { example: 'KONG', references: true }, { example: 'Coleman', references: true },
  { example: 'GARDENA', references: true }, { example: 'Leviton', references: true },
  { example: 'IRIS USA', references: true }
];

test('la portada enlaza los once catálogos y permite abrir preguntas con el teclado', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Explorar productos' }).click();
  await expect(page).toHaveURL(/\/#products$/);
  await expect(page.locator('.catalog-card')).toHaveCount(11);
  for (const [i, path] of catalogPaths.entries()) await expect(page.locator('.catalog-card').nth(i)).toHaveAttribute('href', path);
  const question = page.getByText('¿Puedo combinar distintas categorías de productos?', { exact: true });
  await question.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('Sí. Puedes incluir varias categorías', { exact: false })).toBeVisible();
  const first = page.locator('.answers details').first();
  await first.locator('summary').click();
  await expect(first.locator('p')).toBeVisible();
  await expect(page.locator('.answers details[open]')).toHaveCount(1);
  await expect(first).toHaveCSS('border-top-width', '0px');
});

test('todas las fichas conservan la misma ruta al cambiar el idioma', async ({ page }) => {
  for (const [i, path] of catalogPaths.entries()) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main dt')).toHaveCount(3);
    await expect(page.locator('.next-catalog')).toHaveAttribute('href', catalogPaths[(i + 1) % catalogPaths.length]);
    await page.getByRole('button', { name: 'EN · English' }).click();
    await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === path);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('link', { name: 'Quote this catalog' })).toHaveAttribute('href', '/#contact');
    await page.getByRole('button', { name: 'ES · Español' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === path);
  }
});

test('los enlaces anteriores al formulario redirigen al contacto', async ({ page }) => {
  for (const path of ['/cotizar/?catalog=bebe', '/en/quote/']) {
    await page.goto(path);
    await expect(page).toHaveURL(url => url.pathname + url.hash === '/#contact');
    await expect(page.locator('#contact')).toBeInViewport();
    await expect(page.locator('form')).toHaveCount(0);
  }
});

test('la dirección compartida llega a Markets y se conserva al cambiar de idioma', async ({ page }) => {
  await page.goto('/en/?ref=partner#mercados');
  const target = (url: URL) => url.pathname + url.search + url.hash === '/?ref=partner#markets';
  await expect(page).toHaveURL(target);
  await expect(page.locator('#markets h2')).toBeInViewport();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  const switcher = page.getByRole('button', { name: 'ES · Español' });
  await switcher.click();
  await expect(page).toHaveURL(target);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('button', { name: 'EN · English' })).toBeFocused();
  await page.reload();
  await expect(page).toHaveURL(target);
  await expect(page.locator('#markets h2')).toBeInViewport();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.evaluate(() => { location.hash = 'preguntas'; });
  await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === '/?ref=partner#faq');
  await expect(page.locator('#faq h2')).toBeInViewport();
  await page.getByRole('button', { name: 'EN · English' }).click();
  await expect(page.locator('#faq h2')).toBeInViewport();
});

test('el sitemap y los canónicos publican una sola dirección por página', async ({ page, request }) => {
  const paths = ['/', ...catalogPaths];
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(paths.length);
  expect(await (await request.get('/robots.txt')).text()).toContain('https://pluralorigin.com/sitemap.xml');
  for (const path of paths) {
    const canonical = 'https://pluralorigin.com' + path;
    expect(sitemap).toContain('<loc>' + canonical + '</loc>');
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
    await expect(page.locator('a[href^="/en/"], a[href^="/es/"], a[href^="/catalogos/"]')).toHaveCount(0);
    expect(await page.title()).toContain('Plural Origin');
    expect(await page.locator('a[href=""], a[href="mailto:"], a[href="tel:"], a[href="https://wa.me/"]').count()).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});

test('el menú móvil conserva navegación por teclado y cierra después de usarlo', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  await page.getByRole('button', { name: 'EN · English' }).click();
  const menu = page.locator('.mobile-menu');
  await menu.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(menu.locator('summary')).toBeFocused();
  await menu.locator('summary').click();
  await menu.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(menu).not.toHaveAttribute('open', '');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test.describe('HTML sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('expone las once fichas y permite llegar al contacto', async ({ page }) => {
    await page.goto('/#products');
    await expect(page.locator('.catalog-card')).toHaveCount(11);
    await page.getByRole('link', { name: 'Baby & Nursery' }).click();
    await expect(page.locator('h1')).toHaveText('Baby & Nursery.');
    await page.getByRole('link', { name: 'Quote this catalog' }).click();
    await expect(page).toHaveURL(url => url.pathname + url.hash === '/#contact');
    await expect(page.locator('#contact')).toBeInViewport();
  });
});

test.describe('idioma del navegador en la portada', () => {
  for (const [locale, expected] of [['en-US', 'en'], ['pt-BR', 'en'], ['es-MX', 'es']] as const) {
    test.describe(locale, () => {
      test.use({ locale });
      test('abre la misma ruta en ' + expected, async ({ page }) => {
        await page.goto('/?ref=partner#contacto');
        await expect(page).toHaveURL(url => url.pathname + url.search + url.hash === '/?ref=partner#contact');
        await expect(page.locator('html')).toHaveAttribute('lang', expected);
        await expect(page.locator('#contact')).toBeInViewport();
      });
    });
  }

  test.describe('con el navegador en inglés', () => {
    test.use({ locale: 'en-US' });
    test('recuerda el idioma al navegar de una ficha a la portada', async ({ page }) => {
      await page.goto(catalogPaths[0]);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await page.getByRole('button', { name: 'ES · Español' }).click();
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
      await page.getByRole('link', { name: 'Cotizar este catálogo' }).click();
      await expect(page).toHaveURL(url => url.pathname + url.hash === '/#contact');
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    });
  });
});

for (const [locale, region, faq] of [
  ['es-ES', /Estados Unidos.*Latinoamérica/, '¿Exportan a Latinoamérica?'],
  ['en-US', /United States.*Latin America/, 'Do you export to Latin America?']
] as const) {
  test.describe('cobertura comercial ' + locale, () => {
    test.use({ locale });
    test('la portada dice que distribuye en EE. UU. y exporta a Latinoamérica', async ({ page }) => {
      await page.goto('/');
      await expect(page.locator('#markets .section-heading p')).toHaveText(region);
      await expect(page.locator('#markets article > svg')).toHaveCount(3);
      await expect(page.locator('.hero')).not.toHaveText(region);
      await expect(page.locator('meta[name=description]')).toHaveAttribute('content', region);
      await page.getByText(faq).click();
      await expect(page.locator('.answers details[open] p')).toContainText(/empresas latinoamericanas|Latin American businesses/);
    });
  });
}

test.describe('vista previa al compartir', () => {
  test.use({ locale: 'es-ES' });
  for (const path of ['/', catalogPaths[3], catalogPaths[2]]) {
    test('la página ' + path + ' trae título, descripción e imagen JPG para WhatsApp', async ({ page, request }) => {
      await page.goto(path);
      const meta = (key: string) => page.locator(`meta[property="${key}"], meta[name="${key}"]`).getAttribute('content');
      expect(await meta('og:title')).toBeTruthy();
      expect(await meta('og:description')).toBeTruthy();
      expect(await meta('og:site_name')).toBe('Plural Origin');
      expect(await meta('twitter:card')).toBe('summary_large_image');
      const image = new URL((await meta('og:image'))!);
      expect(image.pathname).toMatch(/\.jpg$/);
      expect(Number(await meta('og:image:width'))).toBeGreaterThan(0);
      const res = await request.get(image.pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/jpeg');
      expect((await res.body()).length).toBeLessThan(300_000);
    });
  }
});

for (const [locale, distributed, requested] of [
  ['es-ES', 'Marcas que distribuimos', 'Marcas que puedes cotizar'],
  ['en-US', 'Brands we distribute', 'Brands you can request']
] as const) {
  test.describe('carruseles por categoría ' + locale, () => {
    test.use({ locale, reducedMotion: 'reduce' });
    const strips = [
      { path: '/', heading: distributed, example: 'KitchenAid' },
      ...catalogPaths.map((path, index) => ({
        path, heading: catalogStrips[index].references ? requested : distributed, example: catalogStrips[index].example
      }))
    ];
    for (const { path, heading, example } of strips) {
      test('la página ' + path + ' muestra los logotipos de sus marcas', async ({ page }) => {
        await page.goto(path);
        const strip = page.locator('.brand-strip');
        await expect(strip).toHaveCount(1);
        await expect(strip.getByRole('heading', { name: heading })).toBeVisible();
        const logos = strip.locator('img:visible');
        const names = await logos.evaluateAll(images => images.map(image => image.getAttribute('alt')));
        expect(names).toContain(example);
        expect(new Set(names).size).toBe(names.length);
        if (path === '/') {
          expect(names).toHaveLength(10);
          expect(names).not.toContain('Sony');
        } else {
          expect(names.length).toBeGreaterThanOrEqual(path === catalogPaths[5] ? 11 : 6);
        }
        expect(await strip.locator('a').count()).toBe(0);
        for (const logo of await logos.all()) {
          expect((await logo.getAttribute('alt'))?.trim()).toBeTruthy();
          await expect(logo).toHaveAttribute('loading', 'lazy');
          await expect(logo).toHaveAttribute('decoding', 'async');
          expect(Number(await logo.getAttribute('width'))).toBeGreaterThan(0);
          expect(Number(await logo.getAttribute('height'))).toBeGreaterThan(0);
          await logo.scrollIntoViewIfNeeded();
          await expect.poll(() => logo.evaluate((img: HTMLImageElement) => img.complete ? img.naturalWidth : 0)).toBeGreaterThan(0);
        }
      });
    }
  });
}

test.describe('marcas en el móvil', () => {
  test.use({ reducedMotion: 'reduce' });
  for (const width of [320, 360]) {
    test('las tiras de marcas no desbordan en un teléfono de ' + width + ' px', async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      for (const path of ['/', ...catalogPaths]) {
        await page.goto(path);
        const strip = page.locator('.brand-strip');
        await strip.scrollIntoViewIfNeeded();
        const box = (await strip.boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      }
    });
  }
});

test('las fichas con marcas de distribución las conservan en las ideas de surtido', async ({ page }) => {
  for (const index of [0, 1, 3, 4, 5]) {
    const path = catalogPaths[index];
    await page.goto(path);
    const order = await page.evaluate(() => {
      const strip = document.querySelector('.brand-strip'), lines = document.querySelector('.line-section');
      return !!strip && !!lines && !!(strip.compareDocumentPosition(lines) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    expect(order).toBe(true);
    const brands = await page.locator('.brand-logos img').evaluateAll(imgs => imgs.map(img => (img as HTMLImageElement).alt));
    const text = await page.locator('.lines').innerText();
    expect(brands.filter(brand => brand && text.includes(brand)).length).toBeGreaterThanOrEqual(3);
  }
});

test.describe('carrusel de marcas', () => {
  test.use({ locale: 'es-ES' });
  for (const path of ['/', catalogPaths[0], catalogPaths[2], catalogPaths[3], catalogPaths[6]]) {
    test('la página ' + path + ' muestra las marcas en una sola fila que se desplaza', async ({ page }) => {
      await page.goto(path);
      const marquee = page.locator('.brand-marquee');
      await marquee.scrollIntoViewIfNeeded();
      expect(await page.locator('.brand-track').evaluate(el => getComputedStyle(el).animationName)).toBe('brand-scroll');
      const rows = await marquee.locator('img').evaluateAll(imgs => new Set(imgs.map(img => Math.round(img.getBoundingClientRect().top + img.getBoundingClientRect().height / 2))).size);
      expect(rows).toBe(1);
      const named = await marquee.locator('img:not([alt=""])').count();
      const unique = await marquee.locator('img:not([alt=""])').evaluateAll(imgs => new Set(imgs.map(img => img.getAttribute('alt'))).size);
      expect(named).toBe(unique);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    });
  }

  test.describe('sin movimiento', () => {
    test.use({ reducedMotion: 'reduce' });
    test('muestra cada marca una sola vez y sin animación', async ({ page }) => {
      await page.goto('/');
      expect(await page.locator('.brand-track').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
      const alts = await page.locator('.brand-marquee img:visible').evaluateAll(imgs => imgs.map(img => img.getAttribute('alt')));
      expect(alts.every(Boolean)).toBe(true);
      expect(new Set(alts).size).toBe(alts.length);
    });
  });
});

test('la portada inglesa conserva el contenido comercial, los contactos y el logotipo entregados', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'EN · English' }).click();
  const text = (await page.locator('main').textContent())!.replace(/\s+/g, ' ');
  for (const phrase of Object.values(homeContent.en).flat(2)) expect(text).toContain(phrase);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('One origin. Many routes.');
  await expect(page.locator('.answers details')).toHaveCount(8);
  await expect(page.locator('.steps li')).toHaveCount(4);
  await expect(page.locator('.masthead .logo img')).toHaveAttribute('alt', 'PLURAL ORIGIN™');
  await expect(page.locator('.foot .logo img')).toHaveAttribute('src', await page.locator('.masthead .logo img').getAttribute('src') as string);
  const details = page.locator('#contact-details');
  const title = details.getByRole('heading', { name: 'Become a Wholesale Partner' });
  await expect(title).toBeVisible();
  await expect(title.locator('*')).toHaveCount(0);
  await expect(details.getByRole('link')).toHaveCount(4);
  await expect(details.locator('address a')).toHaveAttribute('href', /google\.com\/maps\/.+OKEMOS/);
  await expect(details.locator('address img')).toHaveAttribute('src', '/contact-icons/google-maps.png');
  await expect(details.locator('address svg')).toHaveCount(0);
  await expect(details.locator('a[href="mailto:support@pluralorigin.com"] img')).toHaveAttribute('src', '/contact-icons/gmail.png');
  await expect(details.locator('a[href^="https://wa.me/"] img')).toHaveAttribute('src', '/contact-icons/whatsapp.svg');
  await expect(details.locator('a[href^="tel:"] svg')).toBeVisible();
  await page.getByRole('link', { name: 'Request a Product Quote' }).click();
  await expect(page).toHaveURL(url => url.pathname + url.hash === '/#contact');
  await expect(page.locator('#contact')).toBeInViewport();
});

test('los enlaces de catálogos anteriores conservan su destino', async ({ page }) => {
  for (const [i, path] of catalogPaths.entries()) {
    for (const previous of ['/en' + path, '/catalogos/' + slugs.es[i] + '/']) {
      await page.goto(previous);
      await expect(page).toHaveURL(url => url.pathname === path);
      await expect(page.locator('h1')).toBeVisible();
    }
  }
  await page.goto('/en/catalogs/collectible-toys/');
  await expect(page).toHaveURL(url => url.pathname === catalogPaths[5]);
  await page.goto('/en/catalogs/home-and-tools/');
  await expect(page).toHaveURL(url => url.pathname + url.hash === '/#products');
});
