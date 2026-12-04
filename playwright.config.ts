import { defineConfig, devices } from '@playwright/test';

const port = 4371;
const origin = 'http://127.0.0.1:' + port;
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.e2e.ts',
  workers: 2,
  reporter: 'list',
  use: { baseURL: origin, channel: 'chrome', locale: 'es-ES', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'pnpm exec astro preview --ignore-lock --host 127.0.0.1 --port ' + port,
    url: origin + (process.env.SITE_BASE_PATH || '').replace(/\/$/, '') + '/',
    env: { FORCE_COLOR: '0' },
    stdout: 'pipe',
    stderr: 'pipe'
  }
});
