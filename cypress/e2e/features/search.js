import { Given, When, Then, Step } from "@badeball/cypress-cucumber-preprocessor";
import { Before, BeforeStep } from "@badeball/cypress-cucumber-preprocessor";

const And = Then;
const url = 'https://www.amazon.com/';


Before({ tags: "@amazon" }, () => {
  cy.visit(url);
  cy.clickIfExists('[data-action-type="DISMISS"]');
});

BeforeStep(() => {

});

When("user is on home page", () => {
  cy.get('#nav-global-location-popover-link').should('exist');
});

Then("user search {string} on search bar", (searchtext) => {
  cy.get('#twotabsearchtextbox').type(searchtext);
  cy.get('#nav-search-submit-button').click();
});

And("user is able to search at least {int} result with {string}", (minResults,seachtext) => {
  cy.get('.s-main-slot').should('exist');
  cy.get('.s-main-slot > .s-result-item')
        .should('have.length.greaterThan', minResults-1);
});

Then("user search {string} and verify results", (searchtext) => {
  Step(this, `user search "${searchtext}" on search bar`);
  Step(this, `user is able to search at least 1 result with "${searchtext}"`);
});
