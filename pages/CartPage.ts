import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page, '/view_cart');
  }

  readonly cartEmptyMessage = () => this.page.getByText(/Cart is empty!/i);
  readonly proceedToCheckoutButton = () => this.page.getByRole('link', { name: /Proceed To Checkout/i });

  readonly cartProductRows = () => this.page.getByRole('row').filter({
    has: this.page.getByRole('cell'),
    hasNot: this.page.getByRole('columnheader'),
  });
  readonly productNamesInCart = () => this.cartProductRows().locator('td').first();
  readonly productPricesInCart = () => this.cartProductRows().locator('td').nth(1);
  readonly productQuantitiesInCart = () => this.cartProductRows().locator('td').nth(2);
  readonly productTotalsInCart = () => this.cartProductRows().locator('td').nth(3);

  readonly grandTotal = () => this.page.getByText(/Rs\./i).last();

  async verifyCartPageLoaded() {
    await this.expectURLToContain('/view_cart');
    await this.page.waitForLoadState('networkidle');
  }

  async expectCartEmpty() {
    await expect(this.cartEmptyMessage()).toBeVisible();
  }

  async expectCartItemCount(minCount: number) {
    await expect.poll(
      async () => await this.cartProductRows().count(),
      { timeout: 10000, message: `Expected at least ${minCount} cart items` }
    ).toBeGreaterThanOrEqual(minCount);
  }

  async getProductNames(): Promise<string[]> {
    return await this.page.locator('tbody tr td:nth-child(2)').allTextContents();
  }

  async getGrandTotal(): Promise<string> {
    return await this.grandTotal().textContent() ?? '';
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutButton().click();
  }

  async updateProductQuantity(quantity: number) {
    const qtyInput = this.page.locator('input[type="number"]').first();
    await qtyInput.waitFor({ state: 'visible' });
    await qtyInput.fill(quantity.toString());
    await this.page.getByRole('button', { name: /Update Cart/i }).click();
  }
}
