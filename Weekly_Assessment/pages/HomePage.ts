
import { Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async navigateToFlights() {
    console.log('Navigate to Flights');
  }

  async navigateToHotels() {
    console.log('Navigate to Hotels');
  }
}
