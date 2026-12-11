import { Page, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly url: string;

  constructor(page: Page, url = '/') {
    this.page = page;
    this.url = url;
  }

  async goto() {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  async expectURLToContain(path: string) {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  async clickNavigationLink(linkText: string) {
    await this.page.getByRole('link', { name: new RegExp(linkText, 'i') }).click();
  }

  async expectPageHeading(text: string) {
    await expect(this.page.getByRole('heading', { name: new RegExp(text, 'i') })).toBeVisible();
  }
}
