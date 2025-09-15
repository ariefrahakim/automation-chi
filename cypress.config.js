const { defineConfig } = require('cypress')

module.exports = defineConfig({
	e2e: {
		setupNodeEvents(on, config) {
			// optional: implement node event listeners here
		},
		supportFile: 'cypress/support/e2e.js', // Fixed missing quote
		specPattern: 'cypress/e2e/**/*.cy.js',
		trashAssetsBeforeRuns: true,
		testIsolation: true,
		experimentalRunAllSpecs: true,
		experimentalMemoryManagement: true,
		viewportHeight: 1400,
		viewportWidth: 1600,
		video: true,
		videoCompression: false,
		defaultCommandTimeout: 60000,
	},
})
