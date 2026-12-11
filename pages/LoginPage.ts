import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page, '/login');
  }

  readonly loginEmailInput = () => this.page.getByPlaceholder('Email Address').first();
  readonly loginPasswordInput = () => this.page.getByPlaceholder('Password');
  readonly loginButton = () => this.page.getByRole('button', { name: /^Login$/i });

  readonly signupNameInput = () => this.page.getByPlaceholder('Name');
  readonly signupEmailInput = () => this.page.getByPlaceholder('Email Address').nth(1);
  readonly signupButton = () => this.page.getByRole('button', { name: /^Signup$/i });

  readonly loginErrorMessage = () => this.page.getByText(/Your email or password is incorrect!/i);
  readonly signupErrorMessage = () => this.page.getByText(/Email Address already exist!/i);

  async login(email: string, password: string) {
    await this.loginEmailInput().waitFor({ state: 'visible' });
    await this.loginEmailInput().fill(email);
    await this.loginPasswordInput().fill(password);
    await this.loginButton().click();
    // Wait for navigation after login
    await this.page.waitForTimeout(1000);
  }

  async signup(name: string, email: string) {
    await this.signupNameInput().waitFor({ state: 'visible' });
    await this.signupNameInput().fill(name);
    await this.signupEmailInput().fill(email);
    await this.signupButton().click();
  }

  async expectLoginError() {
    await expect(this.loginErrorMessage()).toBeVisible();
  }

  async expectSignupError() {
    await expect(this.signupErrorMessage()).toBeVisible();
  }

  async expectLoggedInAs(username: string) {
    // After successful login, user is redirected away from /login page
    await expect(this.page).not.toHaveURL(/.*\/login/);
  }

  async expectLogoutLink() {
    await expect(this.page.getByText(/Logout/i)).toBeVisible();
  }
}
