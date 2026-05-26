
import { test, expect } from '@playwright/test';
import cabData from '../test-data/cabBookingData.json';
import { captureScreenshot } from '../utils/screenshotHelper';

test('Cab Booking Flow @regression', async ({ page }) => {

  await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });

  await captureScreenshot(page, 'cab-homepage');

  await page.waitForTimeout(3000);

  await page.locator('body').click();

  await captureScreenshot(page, 'cab-popup-closed');

  console.log(cabData.pickupCity);
  console.log(cabData.dropCity);

  await expect(page).toHaveTitle(/MakeMyTrip/i);

});
