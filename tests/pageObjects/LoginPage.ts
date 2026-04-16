import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator = this.page.locator('[data-test="username"]');
  readonly passwordInput: Locator = this.page.locator('[data-test="password"]');
  readonly loginButton: Locator = this.page.locator('[data-test="login-button"]');
  readonly errorMessage: Locator = this.page.locator('[data-test="error"]');

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin() {
    await this.page.goto('/');
    await this.waitForElement(this.usernameInput, 10000);
  }

  async enterUsername(username: string) {
    await this.waitForElement(this.usernameInput);
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.waitForElement(this.passwordInput);
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.click();
    
    // Wait for either successful navigation or error message
    let navigationSucceeded = false;
    try {
      await this.page.waitForURL(/\/inventory/, { timeout: 10000 });
      navigationSucceeded = true;
    } catch (error) {
      // Navigation didn't occur, check for error message
      try {
        await this.waitForElement(this.errorMessage, 5000);
      } catch (elementError) {
        // Neither navigation nor error message occurred
        throw new Error('Login failed: Neither successful navigation nor error message appeared');
      }
    }
  }

  async login(username: string, password: string) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  async getErrorMessage(): Promise<string | null> {
    if (await this.isElementVisible(this.errorMessage)) {
      return await this.errorMessage.textContent();
    }
    return null;
  }
}