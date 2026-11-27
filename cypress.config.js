const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const { addCucumberPreprocessorPlugin } = require("@badeball/cypress-cucumber-preprocessor");
const { createEsbuildPlugin } = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const { allureCypress } = require("allure-cypress/reporter");
const cypressOnFix = require("cypress-on-fix");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://healphhub.com",
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1366,
    viewportHeight: 768,

    // ---------- Evidências ----------
    // Vídeo de cada feature (anexado a todos os cenários dela no Allure)
    video: true,
    videoCompression: 32,
    // Print automático quando um cenário falha
    screenshotOnRunFailure: true,
    // A limpeza das pastas é feita pelo scripts/executar.js (a lixeira do macOS falha no Cypress)
    trashAssetsBeforeRuns: false,

    // Variáveis públicas (Cypress 16: Cypress.expose). Na linha de comando: --expose evidencia=cenario
    expose: {
      // "step"    -> print ao final de cada step do Gherkin (padrão)
      // "cenario" -> print apenas ao final de cada cenário
      // "nenhuma" -> sem prints extras (apenas print de falha e vídeo)
      evidencia: "step",
    },

    async setupNodeEvents(cypressOn, config) {
      // cypress-on-fix permite que Cucumber e Allure registrem os mesmos eventos sem se sobrescreverem
      const on = cypressOnFix(cypressOn);

      await addCucumberPreprocessorPlugin(on, config);

      // Janela do tamanho do viewport e escala 1x: prints nítidos e leves. Em telas retina o padrão
      // é 2x (prints de ~1,3 MB cada no Electron). Por isso scripts/executar.js usa o Chrome.
      on("before:browser:launch", (browser, launchOptions) => {
        const { viewportWidth: largura, viewportHeight: altura } = config;
        if (browser.name === "electron") {
          launchOptions.preferences.width = largura;
          launchOptions.preferences.height = altura;
        } else if (browser.family === "chromium") {
          // +200px de altura para a barra do navegador não "comer" parte do viewport
          launchOptions.args.push(`--window-size=${largura},${altura + 200}`, "--force-device-scale-factor=1");
        }
        return launchOptions;
      });

      on(
        "file:preprocessor",
        createBundler({ plugins: [createEsbuildPlugin(config)] })
      );

      allureCypress(on, config, {
        resultsDir: "allure-results",
        videoOnFailOnly: false,
        environmentInfo: {
          os: process.platform,
          node: process.version,
          baseUrl: config.baseUrl,
          evidencia: config.expose?.evidencia,
        },
      });

      return config;
    },
  },
});
