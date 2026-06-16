import { test, expect } from '../../framework/fixtures/fixtures.js';
import { loadTestData } from '../../framework/utils/testDataLoader.js';

interface Credentials {
  valid: { username: string; password: string };
}

const creds = loadTestData<Credentials>('ui-credentials.json');

test.describe('OrangeHRM Search', () => {
  test('filters the side menu when searching', async ({ loginPage, dashboardPage }) => {
    await loginPage.open();
    await loginPage.login(creds.valid.username, creds.valid.password);
    await dashboardPage.expectLoaded();

    const before = await dashboardPage.visibleMenuCount();
    await dashboardPage.search('Admin');

    await expect
      .poll(async () => dashboardPage.visibleMenuCount(), {
        message: 'menu should narrow down to the matching item',
      })
      .toBeLessThan(before);
  });
});
