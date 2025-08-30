const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ShopPage = require('../pages/ShopPage');
const CartPage = require('../pages/CartPage');

test.describe('E-commerce Test Suite', () => {
  let loginPage;
  let shopPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    shopPage = new ShopPage(page);
    cartPage = new CartPage(page);
  });

  test('Purchase iPhone X flow', async ({ page }) => {
    test.setTimeout(60000);

    try {
      // Login
      await loginPage.navigateToLoginPage();
      await loginPage.login('rahulshettyacademy', 'learning');

      // Add iPhone X to cart
      const productAdded = await shopPage.addProductToCart('iphone x');
      expect(productAdded, 'iPhone X product should be found').toBeTruthy();

      // Go to cart and verify
      await shopPage.goToCart();
      const isProductInCart = await cartPage.isProductInCart('iphone x');
      expect(isProductInCart, 'iPhone X should be present in cart').toBeTruthy();

      // Checkout
      await cartPage.proceedToCheckout();
      
      console.log('Test completed successfully: iPhone X was added to cart and checkout process completed');
    } catch (error) {
      console.error('Test failed:', error.message);
      throw error;
    }
  });
});
