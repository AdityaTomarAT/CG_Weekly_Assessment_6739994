
import { Page } from '@playwright/test';

export class CabsPage {

  constructor(private page: Page) {}

  async navigateToCabs() {
    console.log('Navigate to Cabs');
  }

}
