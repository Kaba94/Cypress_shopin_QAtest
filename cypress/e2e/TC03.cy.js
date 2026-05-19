describe('Gestion des articles', () => {
  beforeEach(() => {
    cy.visit('https://shop-in.ovh/mon-compte/')
    cy.get('.u-column1 > .woocommerce-form > :nth-child(1) > [name="username"]').type("test-user");
    cy.get(':nth-child(2) > .password-input > [name="password"]').type("test123user!");
    cy.get('[name="login"]').click();
  })

  it('ajout d un article au panier', () => {

    cy.get('#menu-item-689 > [href="https://shop-in.ovh/boutique/"]').click();
    cy.get('.post-1931 > .ct-woo-card-actions > .button').click();    
  })
})