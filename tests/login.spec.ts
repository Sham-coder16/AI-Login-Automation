
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test('Successful OrangeHRM Login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();

  await loginPage.login(
    process.env.ORANGEHRM_USERNAME!,
    process.env.ORANGEHRM_PASSWORD!
  );

  await expect(page).toHaveURL(/.*\/dashboard\/index/);

  await expect(dashboardPage.dashboardHeader).toBeVisible();

  await page.screenshot({
    path: 'screenshots/dashboard-after-login.png',
    fullPage: true,
  });
});

