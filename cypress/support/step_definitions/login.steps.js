import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import LoginPage from "../pages/LoginPage";

Given("que estou na página de login", () => {
  LoginPage.acessar();
});

When("preencho o usuário {string} e a senha {string}", (usuario, senha) => {
  LoginPage.preencherUsuario(usuario);
  LoginPage.preencherSenha(senha);
});

When("clico no botão entrar", () => {
  LoginPage.clicarEntrar();
});

Then("devo ser redirecionado para a página de produtos", () => {
  LoginPage.validarLoginComSucesso();
});

Then("devo ver a mensagem de erro {string}", (mensagem) => {
  LoginPage.validarMensagemErro(mensagem);
});
