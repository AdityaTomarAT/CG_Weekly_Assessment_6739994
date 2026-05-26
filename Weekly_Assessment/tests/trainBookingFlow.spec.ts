
import { test, expect } from '@playwright/test';
import trainData from '../test-data/trainBookingData.json';
import { captureScreenshot } from '../utils/screenshotHelper';

test('Train Booking Flow @smoke', async ({ page }) => {

    // await page.goto('https://www.makemytrip.com', {
    //     waitUntil: 'domcontentloaded'
    // });
    await page.goto('https://www.makemytrip.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
});
    // Screenshot after homepage loads
    await captureScreenshot(page, 'train-homepage');

    await page.waitForTimeout(3000);


    await page.locator('body').click();

    // Screenshot after popup closes
    await captureScreenshot(page, 'train-popup-closed');


    console.log(trainData.fromStation);
    console.log(trainData.toStation);

    await expect(page).toHaveTitle(/MakeMyTrip/i);

});
