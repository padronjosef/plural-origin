import { defineConfig, devices } from '@playwright/test';

const port = 4371;
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.e2e.ts',
  workers: 2,
  reporter: 'list',
  use: { baseURL: 'http://127.0.0.1:' + port, channel: 'chrome', locale: 'es-ES', trace: 'retain-on-failure' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    { name: 'movil', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'pnpm exec astro preview --ignore-lock --host 127.0.0.1 --port ' + port,
    url: 'http://127.0.0.1:' + port,
    env: { FORCE_COLOR: '0' },
    stdout: 'pipe',
    stderr: 'pipe'
  }
});
