
import { test, expect, Page } from '@playwright/test';
import flightData from '../test-data/flightBookingData.json';
import { captureScreenshot } from '../utils/screenshotHelper';

test('Flight Booking Flow @smoke', async ({ page }: { page: Page }) => {
  // await page.goto('https://www.makemytrip.com');
  await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});
    await captureScreenshot(page, 'flight-homepage');

  await page.waitForTimeout(3000);

  // Close popup
  await page.locator('body').click();

  // Screenshot after popup closes
  await captureScreenshot(page, 'flight-popup-closed');

  await page.waitForLoadState('domcontentloaded');
  await expect(page).toHaveTitle(/MakeMyTrip/i);
  console.log(flightData.fromCity);
});
