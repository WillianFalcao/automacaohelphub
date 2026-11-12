import { LoginElements as el } from "../elements/LoginElements";

class LoginPage {
  acessar() {
    cy.visit("/");
  }

  preencherUsuario(usuario) {
    cy.get(el.campoUsuario).clear().type(usuario);
  }

  preencherSenha(senha) {
    cy.get(el.campoSenha).clear().type(senha, { log: false });
  }

  clicarEntrar() {
    cy.get(el.botaoEntrar).click();
  }

  validarLoginComSucesso() {
    cy.url().should("include", "/inventory.html");
    cy.get(el.tituloProdutos).should("have.text", "Products");
  }

  validarMensagemErro(mensagem) {
    cy.get(el.mensagemErro).should("be.visible").and("contain.text", mensagem);
  }
}

export default new LoginPage();
