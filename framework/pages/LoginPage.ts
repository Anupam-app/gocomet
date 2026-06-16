import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the OrangeHRM login screen.
 * Selectors are kept here so a UI change only requires one file to update.
 */
export class LoginPage extends BasePage {
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly submit: Locator;
  private readonly errorAlert: Locator;

  constructor(page: Page) {
    super(page, 'LoginPage');
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.submit = page.locator('button[type="submit"]');
    this.errorAlert = page.locator('.oxd-alert-content-text');
  }

  async open(): Promise<void> {
    await this.goto('/web/index.php/auth/login');
    await this.expectVisible(this.username, 'Username field');
  }

  async login(user: string, pass: string): Promise<void> {
    this.log.info(`Logging in as "${user}"`);
    await this.type(this.username, user, 'username');
    await this.type(this.password, pass, 'password');
    await this.click(this.submit, 'login button');
  }

  async getErrorMessage(): Promise<string> {
    await this.expectVisible(this.errorAlert, 'Error alert');
    return (await this.errorAlert.textContent())?.trim() ?? '';
  }
}
