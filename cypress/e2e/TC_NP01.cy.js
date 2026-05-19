describe('Gestion des comptes', () => {
  beforeEach(() => {
    cy.visit('https://shop-in.ovh/mon-compte/')
  })

  it('creation d un compte cas non passant compte deja existant', () => {

    cy.get('.u-column2 > .woocommerce-form > :nth-child(1) > [name="username"]').type("test-user");
    cy.get('[name="email"]').type("ibraflorian@test.fr")
    cy.get(':nth-child(3) > .password-input > [name="password"]').type("test123user!");

    cy.get('[name="register"]').click();

    cy.contains(" An account is already registered with your email address. ").should('be.visible');
    
  })
})