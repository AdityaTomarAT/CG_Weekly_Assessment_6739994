
import { Page, expect } from '@playwright/test';

export class BusResultsPage {

  constructor(private page: Page) {}

  async verifyResults() {
    await expect(this.page).toHaveTitle(/MakeMyTrip/i);
  }

}
