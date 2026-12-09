describe('SauceDemo Inventory products page Tests', () => {

  it('TC_INV_001 - Verify user can login and access Inventory page', () => {

    // Open SauceDemo website
    cy.visit('https://www.saucedemo.com/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.wait(1000);
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
    // Verify six products are displayed
    cy.get('.inventory_item').should('have.length', 6);
    cy.wait(1000);

    // Verify product sorting by Name (Z to A)
    cy.get('[data-test="product-sort-container"]').select('za');
    cy.get('[data-test="active-option"]').should('have.text', 'Name (Z to A)');

    cy.wait(2000);
    // Verify user can add a single product to cart
    cy.contains('.inventory_item', 'Sauce Labs Fleece Jacket').find('button').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    cy.wait(2000);
    // Verify user can open product details by clicking product name
    cy.contains('.inventory_item_name', 'Sauce Labs Fleece Jacket').click();
    cy.url().should('include', '/inventory-item.html');
    cy.get('.inventory_details_name').should('have.text', 'Sauce Labs Fleece Jacket');


    cy.wait(2000);
    // Verify user can navigate back to the Products page from the Product Details page
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should('include', '/inventory.html');

    cy.wait(2000);
    // Verify user can remove a products from the Products page
    cy.contains('.inventory_item', 'Sauce Labs Fleece Jacket').find('button').click();
    cy.get('.shopping_cart_badge').should('not.exist');


  });

});









