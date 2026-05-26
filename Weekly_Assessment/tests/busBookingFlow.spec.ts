
import { test, expect } from '@playwright/test';
import busData from '../test-data/busBookingData.json';
import { captureScreenshot } from '../utils/screenshotHelper';

test('Bus Booking Flow @smoke', async ({ page }) => {

  await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await captureScreenshot(page, 'bus-homepage');

  await page.waitForTimeout(3000);

  await page.locator('body').click();

  await captureScreenshot(page, 'bus-popup-closed');

  console.log(busData.fromCity);
  console.log(busData.toCity);

  await expect(page).toHaveTitle(/MakeMyTrip/i);

});
