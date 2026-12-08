describe('OrangeHRM-Demo Login Tests', () => {

  it('TC_LOGIN_01 - Verify login functionality with valid credentials', () => {

    // Open OrangeHRM login page
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    // wait for the network request
    cy.wait(2000);
    cy.get('input[name="username"]').type('Admin'); // Valid username
    cy.get('input[name="password"]').type('admin123'); // Valid password
    cy.get('button[type="submit"]').click();

    // Verify successful login, it may redirect to dashboard
    cy.url().should('include', '/dashboard');
    cy.get('.oxd-topbar-header').should('be.visible');
    cy.wait(3000);

  });

  it('TC_LOGIN_02 - Verify login with invalid username and password', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    cy.get('input[name="username"]').type('admin'); // Invalid username
    cy.get('input[name="password"]').type('Admin123'); // Invalid password
    cy.get('button[type="submit"]').click();

    // Verify error message
    cy.contains('Invalid credentials').should('be.visible');

    // Verify user is not redirected to dashboard
    cy.url().should('not.include', '/dashboard');

  });

});
