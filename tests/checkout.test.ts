import { test, expect } from '@playwright/test';
import { LoginPage } from './pageObjects/LoginPage';
import { ProductsPage } from './pageObjects/ProductsPage';
import { CartPage } from './pageObjects/CartPage';
import { CheckoutPage } from './pageObjects/CheckoutPage';

test.describe('Swag Labs Checkout Process Test', () => {
  test('should successfully complete the full checkout process', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login to the application
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Verify we're on the products page after login
    expect(await productsPage.isProductsPageLoaded()).toBe(true);
    
    // Add first product to cart
    await productsPage.addProductToCart(0);
    
    // Open cart and verify
    await productsPage.openCart();
    expect(await cartPage.isCartPageLoaded()).toBe(true);
    
    // Proceed to checkout
    await cartPage.clickCheckout();
    
    // Fill in checkout information
    await checkoutPage.enterCheckoutInformation('John', 'Doe', '12345');
    
    // Continue to checkout overview
    await checkoutPage.clickContinue();
    
    // Finish checkout
    await checkoutPage.clickFinish();
    
    // Verify checkout success message appears
    expect(await checkoutPage.isConfirmationMessageVisible()).toBe(true);
  });
  
  test('should cancel checkout and return to cart page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Login to the application
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Add product to cart
    await productsPage.addProductToCart(0);
    
    // Open cart and verify
    await productsPage.openCart();
    expect(await cartPage.isCartPageLoaded()).toBe(true);
    
    // Proceed to checkout
    await cartPage.clickCheckout();
    
    // Fill in checkout information
    await checkoutPage.enterCheckoutInformation('John', 'Doe', '12345');
    
    // Navigate back twice to return to cart page
    await page.goBack(); // Go back to cart page from checkout overview
    await page.goBack(); // Go back to cart page from checkout information
    
    // Verify we're back on the cart page
    expect(await cartPage.isCartPageLoaded()).toBe(true);
  });
});