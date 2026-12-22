"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @type {import("webpack").Configuration[]} */
module.exports = [false, "memory", "filesystem"].map((cacheType, index) => ({
	mode: "development",
	cache:
		cacheType === false
			? false
			: { type: cacheType === "filesystem" ? "filesystem" : "memory" },
	optimization: { sideEffects: false, concatenateModules: false },
	output: { filename: `${index}.js`, clean: false },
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
			/** @type {string | undefined} */
			let previousStep;
			compiler.hooks.finishMake.tap("CheckAmbiguousGraph", (compilation) => {
				if (!compiler.watchMode) return;
				// a watcher may rebuild within a step; only a new step is the edit
				if (
					previousGraphId !== undefined &&
					currentWatchStep.step !== previousStep
				) {
					expect(graphId(compilation)).toBe(previousGraphId);
				}
				previousGraphId = graphId(compilation);
				previousStep = currentWatchStep.step;
			});
		}
	]
}));
