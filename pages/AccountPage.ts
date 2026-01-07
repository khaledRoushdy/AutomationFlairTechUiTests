import { Page, Locator } from '@playwright/test';

export class AccountPage {
    readonly page: Page
    readonly accountCreation: Locator

    constructor(page: Page) {
        this.page = page;
        this.accountCreation = page.locator('[data-qa="account-created"]');
    }

    async checkAccountIsCreated() {
        return await this.accountCreation.textContent();
    }
}   