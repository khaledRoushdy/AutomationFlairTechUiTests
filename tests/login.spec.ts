import { test, expect } from '@playwright/test'
import { NavigationPage } from '../pages/NavigationPage';
import { SignupLoginPage } from '../pages/SignUpLoginPage';
import { loggedinUser } from '../data/data';

let navigationPage: NavigationPage;

test.beforeEach(async ({ page }) => {
    await page.goto('/')
    navigationPage = new NavigationPage(page)
    await navigationPage.navigateToSignupLogin();
})

test('should user login successfully ', async ({ page }) => {
    const signupLoginPage = new SignupLoginPage(page)
    await signupLoginPage.loginExistingUser(loggedinUser)
    const loggedInText = await navigationPage.isUserLoggedIn();
    const expectedUsername = loggedinUser.username.replaceAll('@gmail.com', '')
    expect(loggedInText).toBe('Logged in as ' + expectedUsername);
})