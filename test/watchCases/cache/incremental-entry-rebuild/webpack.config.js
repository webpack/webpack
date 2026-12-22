"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration, Module } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			// the previous build's modules, not its compilation, which would leak
			/** @type {Module[] | undefined} */
			let previous;
			let entries = 0;
			compiler.hooks.thisCompilation.tap("CheckEntryRebuild", (compilation) => {
				entries = 0;
				if (compiler.watchMode && currentWatchStep.step === "1" && previous) {
					// the previous build's stats still read every module size
					for (const module of previous) {
						for (const type of module.getSourceTypes()) {
							expect(module.size(type)).toBeGreaterThan(0);
						}
						expect(module.size()).toBeGreaterThan(0);
					}
				}
				compilation.hooks.succeedEntry.tap(
					"CheckEntryRebuild",
					(_, __, module) => {
						if (!compiler.watchMode || currentWatchStep.step !== "1") return;
						entries++;
						expect(module.nameForCondition()).toBe(
							path.join(compiler.context, "index.js")
						);
						expect(compilation.builtModules.has(module)).toBe(true);
					}
				);
			});
			compiler.hooks.done.tap("CheckEntryRebuild", (stats) => {
				if (!compiler.watchMode) return;
				if (currentWatchStep.step === "1") {
					expect(entries).toBe(1);
					expect(reusesModuleGraph(stats.compilation)).toBe(true);
				}
				previous = [...stats.compilation.modules];
			});
		}
	]
};
