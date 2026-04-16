import { test, expect } from '@playwright/test';
import { LoginPage } from './pageObjects/LoginPage';
import { ProductsPage } from './pageObjects/ProductsPage';

test.describe('Swag Labs Login Test', () => {

  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'secret_sauce');
    
    // Verify products page loads
    expect(await productsPage.isProductsPageLoaded()).toBe(true);
  });

  test('should show error message with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigateToLogin();
    await loginPage.login('locked_out_user', 'secret_sauce');
    
    // Wait for error message to be visible
    await loginPage.waitForElement(loginPage.errorMessage);
    
    // Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).not.toBeNull();
    expect(errorMessage!).toContain('Epic sadface');
  });
  
  test('should show error message with standard user and invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', 'invalid_password');
    
    // Wait for error message to be visible
    await loginPage.waitForElement(loginPage.errorMessage);
    
    // Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).not.toBeNull();
    expect(errorMessage!).toContain('Epic sadface');
  });
  
  test('should show error message when username is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigateToLogin();
    await loginPage.login('', 'secret_sauce');
    
    // Wait for error message to be visible
    await loginPage.waitForElement(loginPage.errorMessage);
    
    // Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).not.toBeNull();
    expect(errorMessage!).toContain('Epic sadface');
  });
  
  test('should show error message when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.navigateToLogin();
    await loginPage.login('standard_user', '');
    
    // Wait for error message to be visible
    await loginPage.waitForElement(loginPage.errorMessage);
    
    // Verify error message is displayed
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).not.toBeNull();
    expect(errorMessage!).toContain('Epic sadface');
  });
});