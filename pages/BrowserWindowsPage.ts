import { Page, Locator } from '@playwright/test';

export class BrowserWindowsPage {
  page: Page;
  browserWindowsHeading: Locator;
  tabButton: Locator;
  windowButton: Locator;
  messageWindowButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.browserWindowsHeading = page.getByRole('heading', { name: 'Alerts, Frame & Windows' });
    this.tabButton = page.locator('#tabButton');
    this.windowButton = page.locator('#windowButton');
    this.messageWindowButton = page.locator('#messageWindowButton');
  }

  async navigateToBrowserWindows() {
    await this.browserWindowsHeading.click();
    await this.page.getByText('Browser Windows').click();
  }

  async openNewTab() {
    await this.tabButton.click();
  }

  async openNewWindow() {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.windowButton.click()
    ]);
    return newPage;
  }

  async openMessageWindow() {
    const [windowPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.messageWindowButton.click()
    ]);
    return windowPage;
  }
}