describe('SauceDemo Checkout page Tests',() =>{

    it('Verify complete checkout workflow',() =>{
    // Open SauceDemo website
    cy.visit('https://www.saucedemo.com/');
    // Login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.wait(1000);
    cy.get('[data-test="login-button"]').click();

    // Verify Inventory page
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
    cy.get('.inventory_item').should('have.length', 6);
    cy.wait(1000);

    //  Add product to cart
    cy.contains('.inventory_item', 'Sauce Labs Fleece Jacket').find('button').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    // Open Shopping Cart
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
    
    // Proceed to Checkout
    cy.get('[data-test="checkout"]').click(); // before cancel checkout

    // Proceed to Cancel
    cy.get('[data-test="cancel"]').click();

    // Proceed to Checkout
    cy.get('[data-test="checkout"]').click(); // after cancel checkout
    cy.url().should('include', '/checkout-step-one.html');

    //Verify checkout with empty information field
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'First Name is required');
    cy.wait(1000);

    // Enter valid checkout information
    cy.get('[data-test="firstName"]').type('Ram');
    cy.get('[data-test="lastName"]').type('Kc');
    cy.get('[data-test="postalCode"]').type('44600');
    cy.get('[data-test="continue"]').click();

    //Verify user can complete the order
    cy.get('[data-test="finish"]').click();

    // Verify successful order confirmation
    cy.url().should('include', '/checkout-complete.html');

    // Verify user can navigate Back Home after successful checkout
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
    cy.wait(1000); // User can visualize flow

    // Verify user can logout successfully
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="logout-sidebar-link"]').click();
    cy.wait(1000);
    cy.url().should('eq', 'https://www.saucedemo.com/');
    cy.get('[data-test="login-button"]').should('be.visible');

    });
});