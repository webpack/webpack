"use strict";

const { RuntimeModule } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

class PromiseRuntimeModule extends RuntimeModule {
	constructor() {
		super("promise");
	}

	/**
	 * @returns {string} runtime code
	 */
	generate() {
		return "const later = () => Promise.resolve();";
	}
}

/** @type {Configuration} */
module.exports = {
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } },
		concatenated: {
			import: "./concatenated.js",
			library: { type: "module" }
		},
		concatenatedLive: {
			import: "./concatenated-live.js",
			library: { type: "module" }
		},
		helperless: { import: "./helperless.js", library: { type: "module" } }
	},
	output: { module: true, filename: "[name].mjs" },
	externalsType: "module",
	externals: {
		"./library.mjs": "./library.mjs",
		"./helperless.mjs": "./helperless.mjs",
		"./concatenated.mjs": "./concatenated.mjs",
		"./concatenatedLive.mjs": "./concatenatedLive.mjs"
	},
	optimization: { concatenateModules: true },
	plugins: [
		/**
		 * @this {Compiler} compiler
		 */
		function apply() {
			this.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.additionalTreeRuntimeRequirements.tap(
					"Test",
					(chunk) => {
						if (chunk.name !== "helperless") return;
						compilation.addRuntimeModule(chunk, new PromiseRuntimeModule());
					}
				);
			});
		}
	]
};
