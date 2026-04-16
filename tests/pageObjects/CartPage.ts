import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator = this.page.locator('[data-test="cart-item"]');
  readonly removeFromCartButtons: Locator = this.page.locator('button[data-test^="remove"]'); // More specific selector
  readonly checkoutButton: Locator = this.page.locator('[data-test="checkout"]');
  readonly itemNameInCart: Locator = this.page.locator('[data-test="inventory-item-name"]');

  constructor(page: Page) {
    super(page);
  }

  async isCartPageLoaded() {
    // Based on the debug test, the correct selector for the cart page container is .shopping_cart_container
    return await this.isElementVisible(this.page.locator('.shopping_cart_container'));
  }

  async getCartItemName(index: number = 0) {
    const itemName = this.itemNameInCart.nth(index);
    await this.waitForElement(itemName);
    const text = await itemName.textContent();
    return text?.trim();
  }

  async clickCheckout() {
    await this.waitForElement(this.checkoutButton);
    await this.checkoutButton.click();
  }
}