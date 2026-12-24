"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, Module } from "../../../.." */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", trigger: "./tick.js" },
	cache: { type: "memory" },
	experiments: { cacheUnaffected: true },
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Retarget", (compilation) => {
				compilation.hooks.optimizeDependencies.tap("Retarget", () => {
					if (currentWatchStep.step !== "1") return;
					const { moduleGraph } = compilation;
					/** @type {Map<string, Module>} */
					const byName = new Map();
					for (const module of compilation.modules) {
						byName.set(
							path.basename(/** @type {string} */ (module.nameForCondition())),
							module
						);
					}
					const importer =
						/** @type {Module} */
						(byName.get("importer.js"));
					/** @type {Dependency[]} */
					const dependencies = [];
					for (const connection of moduleGraph.getOutgoingConnections(
						importer
					)) {
						if (connection.module === byName.get("a.js")) {
							dependencies.push(
								/** @type {Dependency} */ (connection.dependency)
							);
						}
					}
					for (const dependency of dependencies) {
						moduleGraph.updateModule(
							dependency,
							/** @type {Module} */ (byName.get("b.js"))
						);
					}
				});
			});
		}
	]
};
