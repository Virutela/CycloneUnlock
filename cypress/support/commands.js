// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/// <reference types="cypress" />

// Custom command to select service and scroll to contact
Cypress.Commands.add('selectService', (serviceValue) => {
  cy.get(`[data-service="${serviceValue}"]`).click();
  cy.get('.contact').should('be.visible');
});

// Custom command to fill contact form
Cypress.Commands.add('fillContactForm', (service, serialNumber = '', ecid = '') => {
  cy.get('#service').select(service);

  if (serialNumber) {
    cy.get('#serial-number').should('be.visible').type(serialNumber);
  }

  if (ecid) {
    cy.get('#ecid').should('be.visible').type(ecid);
  }
});

// Custom command to check WhatsApp link generation
Cypress.Commands.add('checkWhatsAppLink', (expectedMessage) => {
  cy.window().then((win) => {
    cy.stub(win, 'open').as('windowOpen');
  });

  cy.get('#whatsapp-btn').click();

  cy.get('@windowOpen').should('be.calledWithMatch', /wa\.me/, 'WhatsApp link should be opened');
});

// Custom command to check theme toggle
Cypress.Commands.add('toggleTheme', () => {
  cy.get('#theme-toggle').click();
  cy.get('body').should('have.class', 'dark-mode');
});

// Custom command to check language toggle
Cypress.Commands.add('toggleLanguage', () => {
  cy.get('#lang-toggle').click();
  cy.get('#current-lang').should('contain', 'EN');
});