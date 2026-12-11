import { test, expect } from '../../fixtures/pomFixtures';
import testData from '../../test-data/users.json';

test.describe('Product Search & Category Filtering (SRH)', () => {
  // SRH-01: Search for a product by keyword
  test('SRH-01: should search for a product by keyword', async ({
    page,
    homePage,
    productsPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.searchForProduct(testData.searchKeywords.valid);

    await expect(page.getByText(/All Products/i)).toBeVisible();
    const productCount = await page.locator('.productinfo').count();
    expect(productCount).toBeGreaterThan(0);
  });

  // SRH-01b: Search with no results
  test('SRH-01b: should show no results for invalid keyword', async ({
    page,
    homePage,
    productsPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.searchForProduct(testData.searchKeywords.noResults);

    // Verify no products are shown (empty results or no products found message)
    const productCount = await page.locator('.productinfo').count();
    expect(productCount).toBe(0);
  });

  // SRH-02: Filter products by category
  test('SRH-02: should filter products by category', async ({
    page,
    homePage,
    productsPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.filterBySubcategory(productsPage.subcategoryDress);

    const productCount = await page.locator('.productinfo').count();
    expect(productCount).toBeGreaterThan(0);
  });

  // SRH-03: Filter products by brand
  test('SRH-03: should filter products by brand', async ({
    page,
    homePage,
    productsPage,
  }) => {
    await homePage.goto();
    await homePage.goToProducts();
    await productsPage.verifyProductsPageLoaded();

    await productsPage.filterByBrand(productsPage.brandPolo);

    const productCount = await page.locator('.productinfo').count();
    expect(productCount).toBeGreaterThan(0);
  });
});
