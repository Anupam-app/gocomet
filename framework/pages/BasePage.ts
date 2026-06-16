import { Page, Locator, expect } from '@playwright/test';
import { createLogger, Logger } from '../utils/logger.js';

/**
 * BasePage centralises common interactions so every page object inherits
 * consistent waiting, logging and error handling instead of re-implementing it.
 */
export abstract class BasePage {
  protected readonly log: Logger;

  constructor(
    protected readonly page: Page,
    scope: string,
  ) {
    this.log = createLogger(scope);
  }

  /** Navigate to a path relative to the configured baseURL. */
  async goto(path = '/'): Promise<void> {
    this.log.info(`Navigating to ${path}`);
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  protected async click(locator: Locator, label: string): Promise<void> {
    this.log.debug(`Clicking ${label}`);
    await locator.click();
  }

  protected async type(locator: Locator, value: string, label: string): Promise<void> {
    this.log.debug(`Filling ${label}`);
    await locator.fill(value);
  }

  async expectVisible(locator: Locator, label: string): Promise<void> {
    this.log.debug(`Asserting ${label} is visible`);
    await expect(locator, `${label} should be visible`).toBeVisible();
  }
}
