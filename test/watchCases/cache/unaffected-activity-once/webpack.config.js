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
			compiler.hooks.compilation.tap("ActivityOnce", (compilation) => {
				compilation.hooks.optimizeDependencies.tap("ActivityOnce", () => {
					// only this build deactivates the import, the next one leaves it as `make` made it
					if (currentWatchStep.step !== "1") return;
					for (const module of compilation.modules) {
						if (
							module.nameForCondition() !==
							path.join(compiler.context, "importer.js")
						) {
							continue;
						}
						for (const connection of compilation.moduleGraph.getOutgoingConnections(
							module
						)) {
							connection.setActive(false);
						}
					}
				});
			});
		}
	]
};
