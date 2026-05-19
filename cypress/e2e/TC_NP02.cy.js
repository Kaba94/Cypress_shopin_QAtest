describe('Gestion des comptes', () => {
  beforeEach(() => {
    cy.visit('https://shop-in.ovh/mon-compte/')
  })

  it('connexion avec un compte existant cas non passant identifiant eronné', () => {

    cy.get('.u-column1 > .woocommerce-form > :nth-child(1) > [name="username"]').type("test454545");
    cy.get(':nth-child(2) > .password-input > [name="password"]').type("test123user!");

    cy.get('[name="login"]').click();

    cy.contains("pas inscrit sur ce site. Si vous doutez de votre identifiant, essayez plutôt votre adresse e-mail.").should("be.visible");
    
  })
})