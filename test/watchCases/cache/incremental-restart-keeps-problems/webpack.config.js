"use strict";

/** @import { Configuration, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]barrel[\\/]/, sideEffects: false }]
	},
	optimization: {
		concatenateModules: false,
		innerGraph: true,
		sideEffects: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				/** @type {Set<Module>} */
				const built = new Set();
				compilation.hooks.succeedModule.tap("Test", (module) => {
					built.add(module);
				});
				compilation.hooks.finishModules.tap("Test", (modules) => {
					const { modifiedFiles } = compiler;
					if (modifiedFiles === undefined) return;
					for (const module of modules) {
						const file = module.nameForCondition();
						// a plugin sees each edited module in the build that is emitted
						if (file && modifiedFiles.has(file)) {
							expect(built.has(module)).toBe(true);
						}
					}
				});
			});
		}
	]
};
