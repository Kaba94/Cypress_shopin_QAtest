describe('Gestion des comptes', () => {
  beforeEach(() => {
    cy.visit('https://shop-in.ovh/mon-compte/')
  })

  it('connexion avec un compte existant', () => {

    cy.get('.u-column1 > .woocommerce-form > :nth-child(1) > [name="username"]').type("test-user");
    cy.get(':nth-child(2) > .password-input > [name="password"]').type("test123user!");

    cy.get('[name="login"]').click();
    
  })
})