import { test, expect } from '@playwright/test'
import { newUserRegistration, Gender } from '../data/data';
import { RegistrationPage } from '../pages/RegistrationPage';
import { NavigationPage } from '../pages/NavigationPage';
import {SignupLoginPage} from '../pages/SignUpLoginPage';  
import { AccountPage } from '../pages/AccountPage'; 


test.beforeEach(async ({ page }) => {
    await page.goto('/')
    const navigationPage = new NavigationPage(page)
    await navigationPage.navigateToSignupLogin();
})

test('should register with correct credentials', async ({ page }) => {
    const SignUpLoginPage = new SignupLoginPage(page)
    await SignUpLoginPage.registerNewUser(newUserRegistration);

    const registrationPage = new RegistrationPage(page)
    await registrationPage.fillRegistrationForm(newUserRegistration, Gender.Male.toString())
    await registrationPage.submitForm();

   const accountPage = new AccountPage(page);
    const accountCreatedText = await accountPage.checkAccountIsCreated();
    expect(accountCreatedText).toBe('Account Created!')
})
