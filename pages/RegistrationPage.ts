import { Page, Locator } from '@playwright/test'
import { NewUserRegistration } from '../data/data';

export class RegistrationPage {
    readonly page: Page
    readonly genderMale: Locator
    readonly genderFemale: Locator
    readonly password: Locator
    readonly daysDropdown: Locator
    readonly monthsDropdown: Locator
    readonly yearsDropdown: Locator
    readonly firstName: Locator
    readonly lastName: Locator
    readonly company: Locator
    readonly address: Locator
    readonly countryDropdown: Locator
    readonly state: Locator
    readonly city: Locator
    readonly zipcode: Locator
    readonly mobileNumber: Locator
    readonly createAccountButton: Locator

    constructor(page: Page) {
        this.page = page
        this.genderMale = page.locator('#id_gender1')
        this.genderFemale = page.locator('#id_gender2')
        this.password = page.getByRole('textbox', { name: 'Password' })
        this.daysDropdown = page.locator('#days')
        this.monthsDropdown = page.locator('#months')
        this.yearsDropdown = page.locator('#years')
        this.firstName = page.getByRole('textbox', { name: 'First name' })
        this.lastName = page.getByRole('textbox', { name: 'Last name' })
        this.company = page.locator('#company')
        this.address = page.locator('#address1')
        this.countryDropdown = page.locator('#country')
        this.state = page.getByRole('textbox', { name: 'State' })
        this.city = page.locator('#city')
        this.zipcode = page.locator('#zipcode')
        this.mobileNumber = page.getByRole('textbox', { name: 'Mobile Number' })
        this.createAccountButton = page.locator('[data-qa="create-account"]')
    }

    async fillRegistrationForm(user: NewUserRegistration, gender: string) {
        if (gender.toLowerCase() == 'female')
            await this.genderFemale.click();

        if (gender.toLowerCase() == 'male')
            await this.genderMale.click();

        await this.password.fill(user.password);
        await this.daysDropdown.selectOption(user.dateOfBirth.day);
        await this.monthsDropdown.selectOption(user.dateOfBirth.month);
        await this.yearsDropdown.selectOption(user.dateOfBirth.year);
        await this.firstName.fill(user.firstName);
        await this.lastName.fill(user.lastName);
        await this.company.fill(user.company);
        await this.address.fill(user.address);

        await this.countryDropdown.selectOption(user.country);
        await this.state.fill(user.state);
        await this.city.fill(user.city);
        await this.zipcode.fill(user.zipcode)
        await this.mobileNumber.fill(user.mobileNumber)
    }

    async submitForm() {
        await this.createAccountButton.click();
    }
}
