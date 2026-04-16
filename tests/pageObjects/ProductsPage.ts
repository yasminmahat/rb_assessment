import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly productItems: Locator = this.page.locator('[data-test="inventory-item"]');
  readonly productNames: Locator = this.page.locator('[data-test="inventory-item-name"]');
  readonly addToCartButtons: Locator = this.page.locator('button[data-test^="add-to-cart"]'); // More specific selector
  readonly shoppingCartIcon: Locator = this.page.locator('[data-test="shopping-cart-link"]');
  readonly cartBadge: Locator = this.page.locator('[data-test="shopping-cart-badge"]');

  constructor(page: Page) {
    super(page);
  }

  async isProductsPageLoaded() {
    try {
      await this.waitForElement(this.page.locator('[data-test="inventory-container"]'), 10000);
      return await this.isElementVisible(this.page.locator('[data-test="inventory-container"]'));
    } catch (error) {
      return false;
    }
  }

  async addProductToCart(index: number = 0) {
    const addToCartButton = this.addToCartButtons.nth(index);
    await this.waitForElement(addToCartButton);
    
    // Check if the button text contains "Add to cart" (not "Remove from cart")
    const buttonText = await addToCartButton.textContent();
    if (buttonText && buttonText.includes('Remove')) {
      console.log("Item already in cart, skipping add to cart");
      return;
    }
    
    await addToCartButton.click();
    
    // Wait for cart badge to appear and stabilize with new count
    const badge = this.page.locator('[data-test="shopping-cart-badge"]');
    await this.waitForElement(badge, 10000);
    // Wait a small delay to ensure the count updates
    await this.page.waitForTimeout(500);
  }

  async getProductName(index: number = 0) {
    const productName = this.productNames.nth(index);
    await this.waitForElement(productName);
    const text = await productName.textContent();
    return text?.trim();
  }

  async openCart() {
    await this.waitForElement(this.shoppingCartIcon);
    await this.shoppingCartIcon.click();
  }

  async getCartItemCount() {
    try {
      await this.waitForElement(this.cartBadge);
      const badgeText = await this.cartBadge.textContent();
      return parseInt(badgeText || '0');
    } catch (error) {
      // If cart badge is not visible, return 0
      return 0;
    }
  }
}