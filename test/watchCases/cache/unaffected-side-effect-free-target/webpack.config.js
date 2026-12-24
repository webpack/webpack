"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../.." */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", trigger: "./tick.js" },
	cache: { type: "memory" },
	experiments: { cacheUnaffected: true },
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("SideEffectFree", (compilation) => {
				compilation.hooks.optimizeDependencies.tap("SideEffectFree", () => {
					for (const module of compilation.modules) {
						if (
							module.nameForCondition() ===
							path.join(compiler.context, "target.js")
						) {
							module.factoryMeta = {
								sideEffectFree: currentWatchStep.step === "1"
							};
						}
					}
				});
			});
		}
	]
};
