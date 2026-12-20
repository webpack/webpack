"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Built, Configuration, Module } from "../../../../" */

/**
 * Makes the module's second code generation in the first build throw. Declared
 * here, so the wrapper keeps no compilation alive.
 * @param {Built<Module>} module the module
 * @returns {void}
 */
const breakCodeGeneration = (module) => {
	const original = module.codeGeneration;
	let calls = 0;
	module.codeGeneration = (context) => {
		calls++;
		if (currentWatchStep.step === "0" && calls === 2) {
			throw new Error("broken regeneration");
		}
		return original.call(module, context);
	};
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	output: { publicPath: "/assets/" },
	experiments: { css: true },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	plugins: [
		// The stylesheet's renderer sends the module referencing it through a second
		// code generation, which fails in the first build only; the rebuild must
		// collect the runtime requirements of its recovered result.
		(compiler) => {
			compiler.hooks.compilation.tap("BrokenRegeneration", (compilation) => {
				compilation.hooks.renderEmbeddedSource.tap(
					"BrokenRegeneration",
					(source) =>
						new compiler.webpack.sources.RawSource(
							`/*!rendered*/${/** @type {string} */ (source.source())}`
						)
				);
				compilation.hooks.beforeCodeGeneration.tap("BrokenRegeneration", () => {
					for (const module of compilation.modules) {
						if (
							/public-path\.js$/.test(module.identifier()) &&
							!Object.prototype.hasOwnProperty.call(module, "codeGeneration")
						) {
							breakCodeGeneration(/** @type {Built<Module>} */ (module));
						}
					}
				});
			});
		}
	]
};
