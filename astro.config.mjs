import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://pluralorigin.com',
  base: process.env.SITE_BASE_PATH || '/',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  devToolbar: { enabled: false }
});
