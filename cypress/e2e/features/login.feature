# language: pt

Funcionalidade: Login
  Como usuário do sistema
  Quero acessar minha conta
  Para utilizar as funcionalidades da aplicação

  Contexto:
    Dado que estou na página de login

  @smoke @login
  Cenário: Login com credenciais válidas
    Quando preencho o usuário "standard_user" e a senha "secret_sauce"
    E clico no botão entrar
    Então devo ser redirecionado para a página de produtos

  @login
  Esquema do Cenário: Login com credenciais inválidas
    Quando preencho o usuário "<usuario>" e a senha "<senha>"
    E clico no botão entrar
    Então devo ver a mensagem de erro "<mensagem>"

    Exemplos:
      | usuario         | senha        | mensagem                                   |
      | locked_out_user | secret_sauce | Sorry, this user has been locked out.      |
      | standard_user   | senha_errada | Username and password do not match         |
