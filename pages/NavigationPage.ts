import { Page, Locator } from '@playwright/test'
import { NewUserRegistration } from '../data/data';

export class NavigationPage {
    readonly page: Page
    readonly signupLoginLocator: Locator
    readonly loggedinUserLocator: Locator

    constructor(page: Page) {
        this.page = page;
        this.signupLoginLocator = page.getByText('Signup / Login')
        this.loggedinUserLocator = page.locator('li a:has(i.fa.fa-user)')
    }

    async navigateToSignupLogin() {
        await this.signupLoginLocator.click();
    }

    async isUserLoggedIn() {
        const loggedInText = await this.loggedinUserLocator.textContent();
        const loggedInTextCleaned = loggedInText?.trim().replaceAll('@gmail.com', '')
        return loggedInTextCleaned
    }
}