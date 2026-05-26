
import { Page } from '@playwright/test';

export class TrainsPage {

    constructor(private page: Page) {}

    async navigateToTrains() {
        console.log('Navigating to trains module');
    }

    async enterFromStation(from: string) {
        console.log(from);
    }

    async enterToStation(to: string) {
        console.log(to);
    }

    async selectJourneyDate(date: string) {
        console.log(date);
    }

    async clickSearch() {
        console.log('Searching trains');
    }
}
