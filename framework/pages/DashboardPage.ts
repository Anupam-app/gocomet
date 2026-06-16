import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the OrangeHRM dashboard plus the left-nav search box,
 * which backs the optional "search" test case.
 */
export class DashboardPage extends BasePage {
  private readonly header: Locator;
  private readonly searchInput: Locator;
  private readonly menuItems: Locator;

  constructor(page: Page) {
    super(page, 'DashboardPage');
    this.header = page.locator('h6.oxd-text--h6', { hasText: 'Dashboard' });
    this.searchInput = page.locator('input[placeholder="Search"]');
    this.menuItems = page.locator('.oxd-main-menu-item');
  }

  async expectLoaded(): Promise<void> {
    await this.expectVisible(this.header, 'Dashboard header');
  }

  async search(term: string): Promise<void> {
    this.log.info(`Searching menu for "${term}"`);
    await this.type(this.searchInput, term, 'search box');
  }

  async visibleMenuCount(): Promise<number> {
    return this.menuItems.count();
  }
}
