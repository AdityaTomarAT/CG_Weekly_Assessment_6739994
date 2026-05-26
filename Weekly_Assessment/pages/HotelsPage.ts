
import { Page } from '@playwright/test';

export class HotelsPage {
  constructor(private page: Page) {}

  async searchHotel(city:string) {
    console.log(city);
  }
}
