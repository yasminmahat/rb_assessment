import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator = this.page.locator('[data-test="firstName"]');
  readonly lastNameInput: Locator = this.page.locator('[data-test="lastName"]');
  readonly postalCodeInput: Locator = this.page.locator('[data-test="postalCode"]');
  readonly continueButton: Locator = this.page.locator('[data-test="continue"]');
  readonly finishButton: Locator = this.page.locator('[data-test="finish"]');
  readonly confirmationMessage: Locator = this.page.locator('[data-test="complete-header"]');

  constructor(page: Page) {
    super(page);
  }

  async enterCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.waitForElement(this.firstNameInput, 10000);
    await this.waitForElement(this.lastNameInput, 10000);
    await this.waitForElement(this.postalCodeInput, 10000);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
    // Wait for the overview page to load
    await this.page.waitForURL(/\/checkout-step-two/, { timeout: 10000 }).catch(() => {
      // If URL doesn't change, just wait for finish button to be visible
      return this.waitForElement(this.finishButton, 10000);
    });
  }

  async clickFinish() {
    await this.finishButton.click();
    // Wait for confirmation page to load
    await this.waitForElement(this.confirmationMessage, 10000);
  }

  async isConfirmationMessageVisible() {
    try {
      return await this.isElementVisible(this.confirmationMessage);
    } catch (error) {
      console.warn(`Error checking confirmation message visibility: ${error}`);
      return false;
    }
  }
}