console.log("Hooks file loaded!");

import { Before, BeforeStep } from "@badeball/cypress-cucumber-preprocessor";
const url = 'https://www.amazon.com/';


Before( {order : 0}, () => {
//  cy.clearCookies();
    cy.log("test");
});
