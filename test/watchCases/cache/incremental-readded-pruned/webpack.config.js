"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			const { EntryPlugin } = compiler.webpack;
			compiler.hooks.thisCompilation.tap("ReAdd", (compilation) => {
				// a plugin watching the queue sends kept modules through it
				compilation.buildQueue.hooks.added.tap("ReAdd", () => {});
			});
			// once the import of b is gone, a plugin adds b again as an entry
			compiler.hooks.finishMake.tapAsync("ReAdd", (compilation, callback) => {
				if (currentWatchStep.step !== "1") return callback();
				compilation.addEntry(
					compiler.context,
					EntryPlugin.createDependency("./b.js", { name: "b" }),
					{ name: "b" },
					(error) => callback(error)
				);
			});
			compiler.hooks.done.tap("ReAdd", (stats) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				const { compilation } = stats;
				expect(reusesModuleGraph(compilation)).toBe(true);
				/** @type {Record<string, string[]>} */
				const reached = {};
				for (const module of compilation.modules) {
					const resource = module.nameForCondition();
					if (!resource) continue;
					/** @type {Set<string>} */
					const targets = new Set();
					for (const connection of compilation.moduleGraph.getOutgoingConnections(
						module
					)) {
						const target =
							connection.module && connection.module.nameForCondition();
						if (target) targets.add(path.basename(target));
					}
					reached[path.basename(resource)] = [...targets].sort();
				}
				expect(reached).toEqual({
					"index.js": [],
					"b.js": ["c.js"],
					"c.js": []
				});
			});
		}
	]
};
