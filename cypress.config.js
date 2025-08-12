const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const preprocessor = require("@badeball/cypress-cucumber-preprocessor");
const createEsbuildPlugin = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const allureWriter = require('@shelex/cypress-allure-plugin/writer');

async function setupNodeEvents(on, config) {
  await preprocessor.addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin.default(config)],
    })
  );
  allureWriter(on, config);
  return config;
}

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/features/**/*.feature",
    stepDefinitions: [ "cypress/e2e/features/step_definitions/**/*.{js,ts}",
                       "cypress/e2e/common-step-definitions/*.js"],
    supportFile: "cypress/support/e2e.js",
//    allure: true,
//        allureResultsPath: "allure-results", // Default is allure-results
//    allureReuseAfterSpec: true,
//    parseSpecialCharSequences: false,
    setupNodeEvents,
    env: {
        allure: true, // Enable Allure
        allureReuseAfterSpec: true,
    }
  },
});
