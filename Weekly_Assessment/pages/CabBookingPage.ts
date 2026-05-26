
import { Page } from '@playwright/test';

export class CabBookingPage {

  constructor(private page: Page) {}

  async verifyBookingSummary() {
    console.log('Cab booking summary');
  }

}
