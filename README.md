# Plural Origin

Sitio mayorista bilingüe de Astro y TypeScript para `https://pluralorigin.com/`. Se genera de forma estática y se puede servir directamente desde `dist/`.

## Desarrollo

Requiere Node 22.23.4 o superior y pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` genera 12 páginas bilingües con URL en inglés, el sitemap y las redirecciones de los enlaces anteriores. `pnpm preview` sirve la compilación local.

## Bluehost

La entrega para hosting es `plural-origin-bluehost.zip`. En el portal de Bluehost, busca el **Document Root** de `pluralorigin.com` en *Websites → Manage Site → Files and Access*. Sube el ZIP con File Manager y extráelo allí. El archivo `index.html` debe quedar directamente en la raíz del dominio. Cada nueva compilación se puede empaquetar comprimiendo el contenido de `dist/`. [Guía de Bluehost](https://www.bluehost.com/blog/document-root-directory-structure-shared-hosting/)

## Contenido y marca

- `src/data/contact.ts` contiene el correo, WhatsApp, teléfono y dirección. Los campos vacíos ocultan sus enlaces. WhatsApp acepta el número internacional en dígitos.
- `src/data/catalogs.ts` contiene las once categorías, sus rutas y las ideas de surtido. Cada ficha reúne las marcas de distribución y las marcas de referencia que se pueden cotizar. Los logotipos se definen en `src/data/brands.ts`.
- `src/data/home.ts` contiene los textos comerciales de la portada en inglés y español. `src/data/copy.ts` contiene las etiquetas compartidas. Las preguntas frecuentes se abren con el teclado.
- El logotipo vectorial está en `public/marca/plural-origin.svg`. El símbolo independiente y favicon están en `public/marca/simbolo.svg`. El logotipo reproduce el SVG editable de Plural Origin™. El favicon usa sus tres trazos de color. La interfaz combina azul profundo `#10274B`, borgoña `#790D2D`, naranja `#F36B21`, amarillo dorado `#FFB500`, crema `#F8F5EF` y blanco `#FFFFFF`.
- El sitio utiliza texto, iconos y logotipos. La tarjeta para compartir muestra el logo de Plural Origin. Las tipografías se sirven localmente y sus licencias están en `public/licencias/`.

## Cotizaciones

Los botones para cotizar llevan a la sección de contacto de la portada en el idioma elegido. Desde allí el visitante puede comunicarse por correo, WhatsApp o teléfono.

## Verificación

Chrome debe estar instalado. Playwright usa el canal estable de Chrome. Si falta, puede instalarse con `pnpm exec playwright install chrome`.

```sh
pnpm check
pnpm test
pnpm audit:lighthouse
```

Las pruebas recorren el sitio compilado en escritorio y móvil, comprueban navegación, idiomas, consola, solicitudes HTTP, enlaces de contacto, teclado y comportamiento sin JavaScript. La auditoría inicia su propio servidor local, usa los perfiles oficiales de Lighthouse y guarda los informes HTML, JSON y el resumen en `reports/lighthouse/`. El comando falla si una categoría puntúa por debajo de 100. Los resultados dependen también del navegador, la carga de la máquina y el hosting.
