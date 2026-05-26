
import { Page } from '@playwright/test';

export class BusBookingPage {

  constructor(private page: Page) {}

  async verifyBookingSummary() {
    console.log('Bus booking summary');
  }

}
