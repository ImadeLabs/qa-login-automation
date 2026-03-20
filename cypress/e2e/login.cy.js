describe("SauceDemo Login Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("logs in successfully with valid credentials", () => {
    cy.fixture("users").then((users) => {
      cy.login(users.validUser.username, users.validUser.password);

      cy.url().should("include", "/inventory.html");
      cy.get(".title").should("contain.text", "Products");
    });
  });

  it("shows error for invalid credentials", () => {
    cy.fixture("users").then((users) => {
      cy.login(users.invalidUser.username, users.invalidUser.password);

      cy.get('[data-test="error"]').should(
        "contain.text",
        "Username and password do not match"
      );
    });
  });

  it("shows error when username and password are empty", () => {
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should(
      "contain.text",
      "Username is required"
    );
  });

  it("shows error when password is missing", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should(
      "contain.text",
      "Password is required"
    );
  });

  it("logs out successfully after login", () => {
    cy.fixture("users").then((users) => {
      cy.login(users.validUser.username, users.validUser.password);

      cy.url().should("include", "/inventory.html");
      cy.logout();

      cy.url().should("eq", "https://www.saucedemo.com/");
      cy.get('[data-test="login-button"]').should("be.visible");
    });
  });
});