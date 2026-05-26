
import { Page, expect } from '@playwright/test';

export class CabResultsPage {

  constructor(private page: Page) {}

  async verifyResults() {
    await expect(this.page).toHaveTitle(/MakeMyTrip/i);
  }

}
