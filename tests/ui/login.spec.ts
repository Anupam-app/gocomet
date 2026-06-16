import { test, expect } from '../../framework/fixtures/fixtures.js';
import { loadTestData } from '../../framework/utils/testDataLoader.js';

interface Credentials {
  valid: { username: string; password: string };
  invalid: { username: string; password: string };
  expectedError: string;
}

const creds = loadTestData<Credentials>('ui-credentials.json');

test.describe('OrangeHRM Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('logs in with valid credentials and lands on the dashboard', async ({
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(creds.valid.username, creds.valid.password);
    await dashboardPage.expectLoaded();
    await expect(loginPage['page']).toHaveURL(/dashboard/);
  });

  test('shows an error message with invalid credentials', async ({ loginPage }) => {
    await loginPage.login(creds.invalid.username, creds.invalid.password);
    const message = await loginPage.getErrorMessage();
    expect(message).toContain(creds.expectedError);
  });
});
