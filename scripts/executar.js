#!/usr/bin/env node
/**
 * Executa a suíte completa:
 *   1. limpa resultados/evidências da execução anterior
 *   2. roda o Cypress (argumentos extras são repassados, ex: --env tags=@smoke)
 *   3. gera o relatório Allure (relatório detalhado + dashboard)
 *   4. arquiva o relatório em historico/<data-hora>/
 * Sai com o mesmo código do Cypress (falha de teste = código diferente de 0).
 */
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const { arquivar } = require("./arquivar-relatorio");

const raiz = path.resolve(__dirname, "..");
const bin = (nome) => path.join(raiz, "node_modules", ".bin", nome);

// O VS Code/extensões podem exportar ELECTRON_RUN_AS_NODE=1, o que impede o Cypress de abrir.
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
// Escala 1x no Electron: prints menores (em telas retina o padrão é 2x)
env.ELECTRON_EXTRA_LAUNCH_ARGS = [env.ELECTRON_EXTRA_LAUNCH_ARGS, "--force-device-scale-factor=1"]
  .filter(Boolean)
  .join(" ");

function executar(comando, args) {
  const r = spawnSync(comando, args, { cwd: raiz, env, stdio: "inherit" });
  return r.status ?? 1;
}

for (const pasta of ["allure-results", "allure-report", "cypress/screenshots", "cypress/videos"]) {
  fs.rmSync(path.join(raiz, pasta), { recursive: true, force: true });
}

const inicio = new Date();
// Navegador padrão: Chrome (prints em escala 1x, ~250 KB cada). Para trocar: NAVEGADOR=electron npm run test:report
const navegador = process.env.NAVEGADOR || "chrome";
const codigoCypress = executar(bin("cypress"), ["run", "--e2e", "--browser", navegador, ...process.argv.slice(2)]);

if (!fs.existsSync(path.join(raiz, "allure-results"))) {
  console.error("\nNenhum resultado gerado em allure-results — relatório não criado.");
  process.exit(codigoCypress || 1);
}

const codigoAllure = executar(bin("allure"), ["generate", "./allure-results", "--clean"]);
if (codigoAllure === 0) {
  arquivar({ inicio, argumentos: process.argv.slice(2) });
} else {
  console.error("\nFalha ao gerar o relatório Allure.");
}

process.exit(codigoCypress || codigoAllure);
