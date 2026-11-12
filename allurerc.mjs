import { defineConfig } from "allure";

export default defineConfig({
  name: "Automação HelpHub",
  output: "./allure-report",
  historyPath: "./allure-history.jsonl",
  plugins: {
    awesome: {
      options: {
        reportName: "Automação HelpHub",
        reportLanguage: "pt-BR",
        singleFile: false,
        groupBy: ["parentSuite", "suite", "subSuite"],
      },
    },
  },
});
