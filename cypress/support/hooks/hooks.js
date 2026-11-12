import { Before, After } from "@badeball/cypress-cucumber-preprocessor";

Before(() => {
  cy.clearCookies();
  cy.clearLocalStorage();
});

After(() => {
  // limpeza pós-cenário, se necessário
});
