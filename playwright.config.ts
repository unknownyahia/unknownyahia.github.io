import { defineConfig, devices } from '@playwright/test';

/** Everything is tested on the finished site, as a visitor gets it: `npm run build` comes first. */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['github'], ['list']] : 'list',
  use: { baseURL: 'http://localhost:4321', trace: 'retain-on-failure' },
  webServer: { command: 'node tools/serve.mjs 4321', url: 'http://localhost:4321', reuseExistingServer: !process.env['CI'] },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { ...devices['Pixel 7'] }, testMatch: /pages/ },
    // The other two engines: every part that moves or answers, and that each page loads.
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, grep: /parts\.spec|loads without a fault/ },
    { name: 'safari', use: { ...devices['Desktop Safari'] }, grep: /parts\.spec|loads without a fault/ },
  ],
});
