import { authPage } from '../../support/locator/locator'
import { generateUser, phoneNumber } from '../../support/utils/generateUser'

describe('Demo App Authentication Flow', () => {
  const baseUrl = Cypress.env('baseUrl')
  const user = generateUser()
  const inputPhoneNumber = phoneNumber()

  beforeEach(() => {
    cy.clearCookies()
    cy.clearLocalStorage()
    cy.visit(baseUrl)
  })

  it('Registers a new account with static OTP', () => {
    // Phone number input
    cy.get(authPage.inputPhoneNumber)
      .type(inputPhoneNumber)
      .should('have.value', inputPhoneNumber)

    cy.contains('Continue').click()

    // Verify phone number with OTP
    cy.contains('Verify phone number').should('be.visible')
    cy.contains('Verify with SMS').click()
    cy.contains('You received an OTP code via SMS.').should('be.visible')

    cy.get('[data-testid="my-code-input"]').type('123456')
    cy.contains('Next').click()

    // Fill user details
    cy.contains('Enter your details').should('be.visible')
    cy.get('input[placeholder="Enter first name"]').type(user.firstName)
    cy.get('input[placeholder="Enter last name"]').type(user.lastName)
    cy.get('input[placeholder="DD"]').type('01')
    cy.get('input[placeholder="MM"]').type('04')
    cy.get('input[placeholder="YYYY"]').type('1995')

    // Country selection
    cy.contains('Please select country').click()
    cy.hold(1)
    cy.get('[data-testid="undefined input"]').type('Indonesia{enter}')
    cy.get('div').filter(':contains("Indonesia")').first().click()

    // Email confirmation
    cy.contains('Enter your email address').type(user.email)
    cy.contains('Confirm email address').type(user.email)

    // Checkbox / Agreement clicks
    cy.get('.css-146c3p1.r-lrvibr').click()
    cy.get('.css-146c3p1.r-lrvibr').click()

    cy.contains('Next').click()

    // Static verification codes
    cy.get('[data-testid="my-code-input"]').type('0104')
    cy.contains('Next').click()

    cy.get('[data-testid="my-code-input"]').type('0104')
    cy.contains('Next').click()
  })
})
