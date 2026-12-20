"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Compilation, Configuration, ModuleGraph } from "webpack" */
/** @typedef {NonNullable<ReturnType<Compilation["entries"]["get"]>>} EntryData */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			/** @type {ModuleGraph | undefined} */
			let previousGraph;
			/** @type {EntryData | undefined} */
			let previousEntry;
			compiler.hooks.finishMake.tap("CheckExternals", (compilation) => {
				if (!compiler.watchMode) return;
				const entry = compilation.entries.get("main");
				if (!entry) throw new Error("Expected the main entry");
				if (currentWatchStep.step === "1") {
					expect(compilation.moduleGraph === previousGraph).toBe(
						compiler.options.experiments.incremental === true
					);
					const external = [...compilation.modules].find((module) =>
						module.is("external")
					);
					if (!external) throw new Error("Expected the external module");
					expect(compilation.builtModules.has(external)).toBe(false);
					expect(entry).not.toBe(previousEntry);
					expect(entry.dependencies).toHaveLength(1);
					expect(
						/** @type {EntryData} */ (previousEntry).dependencies
					).toHaveLength(1);
				}
				previousGraph = compilation.moduleGraph;
				previousEntry = entry;
			});
		}
	]
};
