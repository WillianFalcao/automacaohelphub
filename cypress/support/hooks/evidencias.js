import { AfterStep, After } from "@badeball/cypress-cucumber-preprocessor";

// Prints de evidência anexados ao Allure (o allure-cypress anexa todo cy.screenshot ao step atual).
// Modo controlado por Cypress.expose("evidencia"): "step" | "cenario" | "nenhuma".

function nomeArquivo(texto) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9 _-]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

function modo() {
  return Cypress.expose("evidencia") || "step";
}

AfterStep(function ({ pickle, pickleStep, result }) {
  if (modo() !== "step") return;
  if (result && result.status !== "PASSED") return; // falhas já geram print automático

  const indice = pickle.steps.findIndex((s) => s.id === pickleStep.id) + 1;
  const nome = `${String(indice).padStart(2, "0")} - ${nomeArquivo(pickleStep.text)}`;
  cy.screenshot(nome, { capture: "viewport", log: false });
});

After(function ({ pickle, result }) {
  if (modo() !== "cenario") return;
  if (result && result.status !== "PASSED") return;
  cy.screenshot(`Final - ${nomeArquivo(pickle.name)}`, { capture: "viewport", log: false });
});
