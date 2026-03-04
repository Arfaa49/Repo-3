import { Page, Locator } from '@playwright/test';

export class AlertsPage {
  page: Page;
  alertsHeading: Locator;
  alertButton: Locator;
  timerAlertButton: Locator;
  confirmButton: Locator;
  promptButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.alertsHeading = page.getByRole('heading', { name: 'Alerts, Frame & Windows' });
    this.alertButton = page.locator('#alertButton');
    this.timerAlertButton = page.locator('#timerAlertButton');
    this.confirmButton = page.locator('#confirmButton');
    this.promptButton = page.locator('#promtButton');
  }

  async navigateToAlerts() {
    await this.alertsHeading.click();
    await this.page.getByRole('link', { name: 'Alerts' }).click();
  }

  async triggerAlerts() {
    await this.alertButton.click();
    await this.timerAlertButton.click();
    await this.confirmButton.click();
    await this.promptButton.click();
  }
}
