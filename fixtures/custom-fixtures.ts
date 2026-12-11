import { test as base, expect as baseExpect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type FixtureOptions = {
  loginPage: LoginPage;
};

export const test = base.extend<FixtureOptions>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { baseExpect as expect };
export type { Page };
