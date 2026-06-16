import { defineConfig, devices } from '@playwright/test';

/**
 * Central Playwright configuration.
 * - Two "projects": UI tests run in Chromium, API tests run with no browser.
 * - HTML + JSON + list reporters for local and CI consumption.
 * - Base URLs are read from env vars so the same suite can target staging/prod.
 */
export default defineConfig({
  testDir: './tests',
  // Fail the build on CI if test.only is accidentally committed.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  use: {
    actionTimeout: 15_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.UI_BASE_URL || 'https://opensource-demo.orangehrmlive.com',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: process.env.API_BASE_URL || 'https://reqres.in',
      },
    },
  ],
});
