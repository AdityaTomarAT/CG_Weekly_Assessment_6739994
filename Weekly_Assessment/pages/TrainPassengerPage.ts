
import { Page } from '@playwright/test';

export class TrainPassengerPage {

    constructor(private page: Page) {}

    async addPassengerDetails() {
        console.log('Adding passenger details');
    }

    async verifyBookingSummary() {
        console.log('Verifying booking summary');
    }
}
