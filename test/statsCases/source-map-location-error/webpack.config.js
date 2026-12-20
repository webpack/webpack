"use strict";

/** @import { Configuration, Compiler } from "../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: "./index",
	devtool: "source-map",
	stats: "errors-only",
	module: {
		rules: [
			{
				test: /index\.js$/,
				loader: "./drop-blank-lines-loader"
			}
		]
	},
	plugins: [
		/**
		 * Reports a diagnostic in the original file, as a type checker does.
		 * @param {Compiler} compiler the compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.finishModules.tap("Test", (modules) => {
					for (const module of modules) {
						const name = module.nameForCondition();
						if (!name || !name.endsWith("index.js")) continue;
						const error = new compiler.webpack.WebpackError(
							"Reported at line 2 of the original file"
						);
						error.module = module;
						error.loc = {
							start: { line: 2, column: 0 },
							end: { line: 2, column: 1 }
						};
						compilation.errors.push(error);
					}
				});
			});
		}
	]
};
