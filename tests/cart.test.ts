import { test, expect } from '@playwright/test';
import { LoginPage } from './pageObjects/LoginPage';
import { ProductsPage } from './pageObjects/ProductsPage';
import { CartPage } from './pageObjects/CartPage';

test.describe('Swag Labs Cart Test', () => {

  test('should add product to cart and verify item is listed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Wait for products page to load completely
    expect(await productsPage.isProductsPageLoaded()).toBe(true);
    
    // Add first product to cart
    const productName = await productsPage.getProductName(0);
    console.log(`Adding product to cart: ${productName}`);
    await productsPage.addProductToCart(0);
    
    // Verify item count in cart
    const itemCount = await productsPage.getCartItemCount();
    console.log(`Cart item count: ${itemCount}`);
    expect(itemCount).toBeGreaterThanOrEqual(1); // At least 1 item should be in cart
    
    // Open cart
    console.log('Opening cart...');
    await productsPage.openCart();
    
    // Debug: Check current URL and content
    console.log('Current URL:', page.url());
    const content = await page.content();
    console.log('Has shopping-cart-container:', content.includes('shopping-cart-container'));
    console.log('Has "Your Cart" text:', content.includes('Your Cart'));
    
    // Verify cart page loads
    const isCartLoaded = await cartPage.isCartPageLoaded();
    console.log('Is cart page loaded?', isCartLoaded);
    expect(isCartLoaded).toBe(true);
    
    // Verify correct item is listed
    const cartItemName = await cartPage.getCartItemName(0);
    console.log(`Cart item name: ${cartItemName}, Original name: ${productName}`);
    expect(cartItemName).not.toBeNull();
    expect(cartItemName?.trim()).toEqual(productName?.trim());
  });
  
  test('should remove product from cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Wait for products page to load completely
    expect(await productsPage.isProductsPageLoaded()).toBe(true);
    
    // Add first product to cart
    await productsPage.addProductToCart(0);
    
    // Verify item count in cart
    expect(await productsPage.getCartItemCount()).toBeGreaterThanOrEqual(1);
    
    // Open cart
    await productsPage.openCart();
    
    // Verify cart page loads
    expect(await cartPage.isCartPageLoaded()).toBe(true);
    
    // Wait for remove button to be visible
    const removeButton = cartPage.removeFromCartButtons.first();
    await cartPage.waitForElement(removeButton, 10000);
    
    // Remove item from cart
    console.log('Removing item from cart...');
    await removeButton.click();
    
    // Verify cart is empty
    const cartItemsCount = await cartPage.page.locator('[data-test="cart-item"]').count();
    console.log(`Remaining cart items: ${cartItemsCount}`);
    expect(cartItemsCount).toBe(0);
  });
});