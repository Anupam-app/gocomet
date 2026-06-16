import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { DashboardPage } from '../pages/DashboardPage.js';
import { ApiClient } from '../api/ApiClient.js';

/**
 * Extends the base Playwright `test` so specs receive ready-to-use page
 * objects and an API client via dependency injection, e.g.:
 *   test('...', async ({ loginPage, dashboardPage }) => { ... });
 */
type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  apiClient: ApiClient;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  apiClient: async ({ request }, use) => {
    // reqres.in now requires a free API key header; harmless for other APIs.
    const headers: Record<string, string> = process.env.API_KEY
      ? { 'x-api-key': process.env.API_KEY }
      : {};
    await use(new ApiClient(request, headers));
  },
});

export { expect } from '@playwright/test';
