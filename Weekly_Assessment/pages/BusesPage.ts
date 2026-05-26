
import { Page } from '@playwright/test';

export class BusesPage {

  constructor(private page: Page) {}

  async navigateToBuses() {
    console.log('Navigate to Buses');
  }

}
