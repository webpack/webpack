"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Built, Configuration, Module } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	output: { publicPath: "/assets/" },
	plugins: [
		// The unchanged module fails to generate only in the first build, so the
		// rebuild must collect the runtime requirements of its recovered result.
		(compiler) => {
			compiler.hooks.compilation.tap("BrokenCodeGeneration", (compilation) => {
				compilation.hooks.beforeCodeGeneration.tap(
					"BrokenCodeGeneration",
					() => {
						for (const module of compilation.modules) {
							if (
								/public-path\.js$/.test(module.identifier()) &&
								!Object.prototype.hasOwnProperty.call(module, "codeGeneration")
							) {
								const built = /** @type {Built<Module>} */ (module);
								const original = module.codeGeneration;
								module.codeGeneration = (context) => {
									if (currentWatchStep.step === "0") {
										throw new Error("broken code generation");
									}
									return original.call(built, context);
								};
							}
						}
					}
				);
			});
		}
	]
};
