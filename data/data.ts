
import { faker } from '@faker-js/faker';

export interface NewUserRegistration {
  username: string;
  emailAddress: string;
  gender: 'male' | 'female';
  name: string;
  password: string;
  dateOfBirth: {
    day: string;
    month: string;
    year: string;
  };
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export interface LoggedinUser {
  username: string;
  password: string;
}

export const newUserRegistration: NewUserRegistration =
{
    username: faker.internet.username(),
    emailAddress: faker.internet.email(),
    gender: 'male',
    name: faker.internet.username(),
    password: '1234',
    dateOfBirth: {
        day: '10',
        month: '10',
        year: '2002'
    },
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: 'Canada',
    state: 'Toronto',
    city: 'Toronto',
    zipcode: '12345',
    mobileNumber: '1234567890'
}

export const loggedinUser: LoggedinUser =
{
   username: 'khaled14@gmail.com',
   password: '1234'     
}

export enum Gender {
  Male = 'male',
  Female = 'female'
}





