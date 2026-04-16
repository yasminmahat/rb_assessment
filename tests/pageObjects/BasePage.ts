import { Page, Locator } from '@playwright/test';

export class BasePage {
  constructor(public page: Page) {}

  async navigateTo(url: string) {
    await this.page.goto(url);
  }

  async waitForTimeout(timeout: number = 5000) {
    await this.page.waitForTimeout(timeout);
  }
  
  async waitForElement(locator: Locator, timeout: number = 10000) {
    await locator.waitFor({ state: 'visible', timeout });
  }
  
  async isElementVisible(locator: Locator): Promise<boolean> {
    try {
      return await locator.isVisible();
    } catch (error) {
      console.warn(`Error checking visibility: ${error}`);
      return false;
    }
  }
}