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
			compiler.hooks.compilation.tap("TargetId", (compilation) => {
				compilation.hooks.optimizeModuleIds.tap("TargetId", (modules) => {
					for (const module of modules) {
						if (
							module.nameForCondition() ===
							path.join(compiler.context, "target.js")
						) {
							compilation.chunkGraph.setModuleId(
								module,
								`target-${currentWatchStep.step}`
							);
						}
					}
				});
			});
		}
	]
};
