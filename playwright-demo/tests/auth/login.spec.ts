import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import TestData from '../../test-data/dev.json';

test('User can login successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(TestData.username, TestData.password);
  await expect(page).toHaveURL('/logged-in-successfully/');
});
