
import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly dashboardHeader: Locator;

  constructor(page: Page) {
    this.dashboardHeader = page.getByRole('heading', { name: 'Dashboard' });
  }
}

