// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// Import the file upload command
import 'cypress-file-upload'

Cypress.Commands.add('hold', (time) => {
	if (time > 0) {
		time = time * 1000
		cy.wait(time)
	} else {
		cy.wait(1000)
	}
})

Cypress.Commands.add('assertElementContainsText', (selector, partialText) => {
	cy.getBySel(selector).should('contain.text', partialText)
})

Cypress.Commands.add('assertElementNotContainsText', (selector, partialText) => {
	cy.get(selector).should('not.contain', partialText)
})
