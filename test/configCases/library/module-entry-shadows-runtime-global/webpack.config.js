"use strict";

const { RuntimeModule } = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

class LaterRuntimeModule extends RuntimeModule {
	constructor() {
		super("later");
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
		library: { import: "./library.js", library: { type: "module" } }
	},
	output: { module: true, filename: "[name].mjs" },
	externalsType: "module",
	externals: { "./library.mjs": "./library.mjs" },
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
						if (chunk.name !== "library") return;
						compilation.addRuntimeModule(chunk, new LaterRuntimeModule());
					}
				);
			});
		}
	]
};
