import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page, '/');
  }

  readonly homeLink = () => this.page.getByText('Home').first();
  readonly productsLink = () => this.page.getByText('Products').first();
  readonly cartLink = () => this.page.getByText('Cart').first();
  readonly signupLoginLink = () => this.page.getByText('Signup / Login').first();

  async verifyHomePageLoaded() {
    await expect(this.page).toHaveURL(/.*\/$/);
    await expect(this.productsLink()).toBeVisible();
    await expect(this.cartLink()).toBeVisible();
    await expect(this.signupLoginLink()).toBeVisible();
  }

  async goToProducts() {
    await this.productsLink().click();
    await this.page.waitForURL(/.*\/products/);
  }

  async goToCart() {
    await this.cartLink().click();
    await this.page.waitForURL(/.*\/view_cart/);
  }

  async goToSignupLogin() {
    await this.signupLoginLink().click();
    await this.page.waitForURL(/.*\/login/);
  }
}
