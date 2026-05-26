
import { Page } from '@playwright/test';

export class FlightsPage {
  constructor(private page: Page) {}

  async searchFlight(from:string,to:string) {
    console.log(from,to);
  }
}
