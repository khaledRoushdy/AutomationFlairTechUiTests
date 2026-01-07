import { Page, Locator } from '@playwright/test';
import { NewUserRegistration,LoggedinUser } from '../data/data';

export class SignupLoginPage {
    readonly page: Page
    readonly name: Locator
    readonly email: Locator
    readonly signupButton: Locator
    readonly loggedinEmail: Locator
    readonly loggedinPassword: Locator
    readonly loginButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.name = page.getByRole('textbox', { name: 'Name' })
        this.email = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.getByRole('button', { name: 'Signup' });
        this.loggedinEmail = page.locator('[data-qa="login-email"]');
        this.loggedinPassword = page.getByRole('textbox', { name: 'Password' });
        this .loginButton = page.getByRole('button', { name: 'Login' });
    }

    async registerNewUser(user: NewUserRegistration) {
        await this.name.fill(user.username);
        await this.email.fill(user.emailAddress);
        await this.signupButton.click();
    }

    async loginExistingUser(user: LoggedinUser) {
        await this.loggedinEmail.fill(user.username);
        await this.loggedinPassword.fill(user.password);
        await this.loginButton.click();
    }
}