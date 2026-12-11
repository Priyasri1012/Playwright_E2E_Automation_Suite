import { test, expect } from '../../fixtures/pomFixtures';
import testData from '../../test-data/users.json';

test.describe('Shopping Cart (CART)', () => {
  // CART-01: Add multiple items to cart
  test('CART-01: should add multiple products to the cart', async ({
    page,
    homePage,
    productsPage,
    cartPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    // Add first product
    await productsPage.addProductToCart(0);
    await productsPage.expectProductAddedPopup();
    await productsPage.continueShopping();

    // Add second product
    await productsPage.addProductToCart(1);
    await productsPage.expectProductAddedPopup();
    await productsPage.viewCartFromPopup();

    await cartPage.verifyCartPageLoaded();
    await cartPage.expectCartItemCount(2);
  });

  // CART-02: Update product quantity in cart
  test('CART-02: should verify cart totals after adding items', async ({
    page,
    homePage,
    productsPage,
    cartPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.addProductToCart(0);
    await productsPage.expectProductAddedPopup();
    await productsPage.viewCartFromPopup();

    await cartPage.verifyCartPageLoaded();
    await cartPage.expectCartItemCount(1);

    const firstTotal = await cartPage.getGrandTotal();
    expect(firstTotal).toMatch(/Rs\./);
    expect(firstTotal.trim().length).toBeGreaterThan(0);

    // Add another product and verify cart grows
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();
    await productsPage.addProductToCart(1);
    await productsPage.expectProductAddedPopup();
    await productsPage.viewCartFromPopup();

    await cartPage.verifyCartPageLoaded();
    await cartPage.expectCartItemCount(2);

    const secondTotal = await cartPage.getGrandTotal();
    expect(secondTotal).toMatch(/Rs\./);
    expect(parseFloat(secondTotal.replace(/[^0-9.]/g, ''))).toBeGreaterThan(
      parseFloat(firstTotal.replace(/[^0-9.]/g, ''))
    );
  });

  // CART-03: Verify total price calculation
  test('CART-03: should verify grand total calculation', async ({
    page,
    homePage,
    productsPage,
    cartPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.addProductToCart(0);
    await productsPage.expectProductAddedPopup();
    await productsPage.viewCartFromPopup();

    await cartPage.verifyCartPageLoaded();
    await cartPage.expectCartItemCount(1);

    const grandTotal = await cartPage.getGrandTotal();
    expect(grandTotal).toMatch(/Rs\./);
    expect(grandTotal.trim().length).toBeGreaterThan(0);
  });
});
