

import { Page, expect } from '@playwright/test';

export class TrainResultsPage {

    constructor(private page: Page) {}

    async verifyTrainResults() {
        await expect(this.page).toHaveURL(/railways|train/i);
    }

    async selectTrain() {
        console.log('Selecting train');
    }
}
