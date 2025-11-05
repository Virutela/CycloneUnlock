describe('Contact Form Functionality', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should load the homepage successfully', () => {
    cy.contains('CycloneUnlock').should('be.visible');
    cy.contains('Servicios de Desbloqueo Profesional').should('be.visible');
  });

  it('should display all service cards', () => {
    cy.get('.service-card').should('have.length.greaterThan', 3);
    cy.contains('Bypass iCloud').should('be.visible');
    cy.contains('Quitar Cuenta Google').should('be.visible');
    cy.contains('Remover MDM').should('be.visible');
  });

  it('should show contact form when service is selected', () => {
    cy.selectService('bypass-icloud');
    cy.get('#contact-form').should('be.visible');
    cy.get('#service').should('have.value', 'bypass-icloud');
  });

  it('should show serial number field for iRemoval Pro', () => {
    cy.selectService('iremovall-pro');
    cy.get('#serial-number-group').should('be.visible');
  });

  it('should show ECID field for Broque Ramdisk Pro', () => {
    cy.selectService('broque-ramdisk-pro');
    cy.get('#ecid-group').should('be.visible');
  });

  it('should validate serial number input', () => {
    cy.selectService('iremovall-pro');
    cy.get('#serial-number').type('INVALID@#$%');
    cy.get('#serial-number').should('have.class', 'invalid');

    cy.get('#serial-number').clear().type('F123456789ABCDEF');
    cy.get('#serial-number').should('have.class', 'valid');
  });

  it('should validate ECID input', () => {
    cy.selectService('broque-ramdisk-pro');
    cy.get('#ecid').type('INVALID');
    cy.get('#ecid').should('have.class', 'invalid');

    cy.get('#ecid').clear().type('0123456789ABCDEF');
    cy.get('#ecid').should('have.class', 'valid');
  });

  it('should toggle theme correctly', () => {
    cy.toggleTheme();
    cy.get('body').should('have.class', 'dark-mode');

    cy.toggleTheme();
    cy.get('body').should('not.have.class', 'dark-mode');
  });

  it('should toggle language correctly', () => {
    cy.contains('Servicios de Desbloqueo Profesional').should('be.visible');
    cy.toggleLanguage();
    cy.contains('Professional Unlocking Services').should('be.visible');
  });

  it('should have working search functionality', () => {
    cy.get('#service-search').type('iCloud');
    cy.get('.service-card').should('have.length', 1);
    cy.contains('Bypass iCloud').should('be.visible');

    cy.get('#clear-search').click();
    cy.get('.service-card').should('have.length.greaterThan', 3);
  });

  it('should navigate to iPhone models page', () => {
    cy.contains('Ver modelos compatibles →').first().click();
    cy.url().should('include', 'iphone-models.html');
    cy.contains('Modelos iPhone Compatibles').should('be.visible');
  });

  it('should navigate to Android brands page', () => {
    cy.contains('Ver marcas compatibles →').click();
    cy.url().should('include', 'android-brands.html');
    cy.contains('Marcas Android Compatibles').should('be.visible');
  });
});