"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compiler, Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{ test: /[\\/](inner|outer|full)[\\/]/, sideEffects: false },
			{
				test: /[\\/]full[\\/]index\.js$/,
				use: require.resolve("./trigger-loader")
			},
			{ test: /[\\/]user\.js$/, use: require.resolve("./drop-loader") }
		]
	},
	optimization: { concatenateModules: false },
	plugins: [
		/**
		 * Forces the kept barrel to build again in step 5, after the rebuild
		 * picked its modules.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("ForceBuildPlugin", (compilation) => {
				compilation.buildQueue.hooks.beforeStart.tap(
					"ForceBuildPlugin",
					(module) => {
						if (
							currentWatchStep.step === "5" &&
							/[\\/]full[\\/]index\.js$/.test(module.identifier())
						) {
							module.invalidateBuild();
						}
					}
				);
			});
		}
	]
};
