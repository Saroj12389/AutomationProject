describe('SauceDemo Login Tests', () => {

  it('TC_LOGIN_001 - Verify login functionality with valid credentials', () => {

    // Open SauceDemo login page
    cy.visit('https://www.saucedemo.com/');

    // wait for the network request
    cy.wait(1000);
    cy.get('[data-test="username"]').type('problem_user'); // Valid username
    cy.get('[data-test="password"]').type('secret_sauce'); // Valid password
    cy.get('[data-test="login-button"]').click();

    // Verify successful login, it may redirect to inventory
    cy.url().should('include', '/inventory.html');
    // Verify Products page is visible
    cy.get('.title').should('have.text', 'Products');

  });

   it('TC_LOGIN_002 - Verify login with invalid username and password', () => {

    cy.visit('https://www.saucedemo.com/');

    cy.get('[data-test="username"]').type('Problem_User'); // Invalid username
    cy.get('[data-test="password"]').type('Secret_Sauce'); // Invalid password
    cy.get('[data-test="login-button"]').click();

    // Verify error message
  cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username and password do not match any user');

    // Verify user remains on login page
    cy.url().should('not.include', '/inventory.html');

});


it('TC_LOGIN_003 - Verify login with empty credentials', () => {

  cy.visit('https://www.saucedemo.com/');

  // Click Login without entering credentials
  cy.get('[data-test="login-button"]').click();

  cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username is required');

  // Verify user remains on login page
  cy.url().should('not.include', '/inventory.html');

});


it('TC_LOGIN_004 - Verify login with locked-out user', () => {

  cy.visit('https://www.saucedemo.com/');

  cy.get('[data-test="username"]').type('locked_out_user');
  cy.get('[data-test="password"]').type('secret_sauce');
  cy.get('[data-test="login-button"]').click();

  cy.get('[data-test="error"]').should('be.visible').and('contain', 'Sorry, this user has been locked out');

  // Verify user cannot access inventory
  cy.url().should('not.include', '/inventory.html');

});

});
