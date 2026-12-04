import { defineConfig } from 'astro/config';

export default defineConfig({
  // SITE_URL lets a temporary preview link carry share metadata for its own host.
  site: process.env.SITE_URL || 'https://pluralorigin.com',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  trailingSlash: 'always',
  devToolbar: { enabled: false }
});
