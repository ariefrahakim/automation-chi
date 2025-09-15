const { faker } = require('@faker-js/faker')

export function generateUser() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    username: faker.internet.userName(),
    job: faker.person.jobTitle(),
    password: faker.internet.password({ length: 12 }),
    phone: faker.phone.number('8##########')
  }
}

export function phoneNumber() {
  // Always start with 8 (e.g., Indonesian mobile numbers)
  let number = "8";

  // Generate 10 more random digits (so total length = 11)
  for (let i = 0; i < 10; i++) {
    number += Math.floor(Math.random() * 10);
  }

  return number;
}