"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Compilation, Configuration } from "webpack" */
/** @typedef {NonNullable<ReturnType<Compilation["entries"]["get"]>>} EntryData */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			let generation = 0;
			// one id per graph: a build that reuses it shares the previous id
			/** @type {WeakMap<import("webpack").Compilation, number>} */
			const graphIds = new WeakMap();
			/**
			 * @param {import("webpack").Compilation} compilation a build
			 * @returns {number} an id unique to its graph, which a reused graph keeps
			 */
			const graphId = (compilation) => {
				let id = graphIds.get(compilation);
				if (id === undefined) {
					if (!reusesModuleGraph(compilation)) generation++;
					id = generation;
					graphIds.set(compilation, id);
				}
				return id;
			};
			/** @type {number | undefined} */
			let previousGraphId;
			/** @type {EntryData | undefined} */
			let previousEntry;
			compiler.hooks.finishMake.tap("CheckExternals", (compilation) => {
				if (!compiler.watchMode) return;
				const entry = compilation.entries.get("main");
				if (!entry) throw new Error("Expected the main entry");
				if (currentWatchStep.step === "1") {
					expect(graphId(compilation)).toBe(previousGraphId);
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
				previousGraphId = graphId(compilation);
				previousEntry = entry;
			});
		}
	]
};
