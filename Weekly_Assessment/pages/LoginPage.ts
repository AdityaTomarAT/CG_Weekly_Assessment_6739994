
import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    console.log(`Logging in with ${email}`);
  }
}
