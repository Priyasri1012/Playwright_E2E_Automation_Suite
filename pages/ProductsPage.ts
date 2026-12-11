import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  constructor(page: Page) {
    super(page, '/products');
  }

  readonly searchInput = () => this.page.getByPlaceholder('Search Product');
  readonly searchButton = () => this.page.getByRole('button', { name: '' }).first();
  readonly allProductsHeading = () => this.page.getByRole('heading', { name: /All Products/i });

  readonly subcategoryDress = () => this.page.getByRole('link', { name: /^Dress$/i }).first();
  readonly subcategoryTops = () => this.page.getByRole('link', { name: /^Tops$/i }).first();
  readonly subcategorySaree = () => this.page.getByRole('link', { name: /^Saree$/i }).first();

  readonly brandPolo = () => this.page.getByRole('link', { name: /Polo/i }).first();
  readonly brandHM = () => this.page.getByRole('link', { name: /H&M/i }).first();
  readonly brandMadame = () => this.page.getByRole('link', { name: /Madame/i }).first();

  readonly addToCartButtons = () => this.page.getByText('Add to cart');
  readonly viewProductLinks = () => this.page.getByRole('link', { name: /View Product/i });

  readonly addedToCartPopup = () => this.page.getByText(/Your product has been added to cart\./i);
  readonly viewCartLinkInPopup = () => this.page.getByRole('link', { name: /View Cart/i });
  readonly continueShoppingButton = () => this.page.getByRole('button', { name: /Continue Shopping/i });

  async verifyProductsPageLoaded() {
    await this.expectURLToContain('/products');
    await this.page.waitForLoadState('networkidle');
    await expect(this.allProductsHeading()).toBeVisible();
  }

  async searchForProduct(keyword: string) {
    await this.searchInput().waitFor({ state: 'visible' });
    await this.searchInput().fill(keyword);
    await this.searchButton().click();
  }

  async filterBySubcategory(subcategoryLink: () => ReturnType<typeof this.subcategoryDress>) {
    await subcategoryLink().click();
    await this.page.waitForLoadState('networkidle');
  }

  async filterByBrand(brandLink: () => ReturnType<typeof this.brandPolo>) {
    await brandLink().click();
    await this.page.waitForLoadState('networkidle');
  }

  async addProductToCart(index = 0) {
    // Wait for at least one add to cart button to be visible
    await this.addToCartButtons().first().waitFor({ state: 'visible', timeout: 15000 });
    const buttons = this.addToCartButtons();
    // Use force: true because "All Products" heading may intercept pointer events
    await buttons.nth(index).click({ force: true });
  }

  async expectProductAddedPopup() {
    await expect(this.addedToCartPopup()).toBeVisible({ timeout: 10000 });
  }

  async viewCartFromPopup() {
    await this.viewCartLinkInPopup().click({ force: true });
  }

  async continueShopping() {
    await this.continueShoppingButton().click({ force: true });
  }
}
