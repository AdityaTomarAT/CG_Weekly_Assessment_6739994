
import { test, expect, Page } from '@playwright/test';
import hotelData from '../test-data/hotelBookingData.json';
import { captureScreenshot } from '../utils/screenshotHelper';

test('Hotel Booking Flow @regression', async ({ page }: { page: Page }) => {
  // await page.goto('https://www.makemytrip.com');
  await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});

  // Screenshot after homepage loads
  await captureScreenshot(page, 'hotel-homepage');

  await page.waitForTimeout(3000);

  // Close popup
  await page.locator('body').click();

  // Screenshot after popup closes
  await captureScreenshot(page, 'hotel-popup-closed');


  await page.waitForLoadState('domcontentloaded');
  await expect(page).toHaveTitle(/MakeMyTrip/i);
  console.log(hotelData.city);
});
