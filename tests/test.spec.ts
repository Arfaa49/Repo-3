import { test, expect } from '@playwright/test';
import { BrowserWindowsPage } from '../pages/BrowserWindowsPage';
import { AlertsPage } from '../pages/AlertsPage';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/demosite/i);
});

test('Browser Windows', async ({ page }) => {
  const windowsPage = new BrowserWindowsPage(page);

  await windowsPage.navigateToBrowserWindows();

  const [newTab] = await Promise.all([
    page.context().waitForEvent('page'),
    windowsPage.openNewTab(),
  ]);

  await newTab.waitForLoadState();
  await expect(newTab.locator("text=This is a sample page")).toBeVisible();
  await newTab.close();

  
  const newWindow = await windowsPage.openNewWindow();
  await newWindow.waitForLoadState();
  await expect(newWindow.locator("text=This is a sample page")).toBeVisible();
  await newWindow.close();

  
  const messageWindow = await windowsPage.openMessageWindow();
  await messageWindow.waitForLoadState();
  await expect(
    messageWindow.locator("text=Knowledge increases by sharing but not by saving.")
  ).toBeVisible();
  await messageWindow.close();
});

test('Alerts', async ({ page }) => {
  const alertsPage = new AlertsPage(page);

  await alertsPage.navigateToAlerts();
  await alertsPage.triggerAlerts();
});