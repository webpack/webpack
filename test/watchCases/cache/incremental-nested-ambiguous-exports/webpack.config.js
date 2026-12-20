"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @type {import("webpack").Configuration[]} */
module.exports = [false, "memory", "filesystem"].map((cacheType, index) => ({
	mode: "development",
	cache:
		cacheType === false
			? false
			: { type: cacheType === "filesystem" ? "filesystem" : "memory" },
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	output: { filename: `${index}.js`, clean: false },
	plugins: [
		(compiler) => {
			let nextId = 0;
			// ids, not the values, so no earlier build outlives the next one
			/** @type {WeakMap<import("webpack").ModuleGraph, number>} */
			const graphIds = new WeakMap();
			/**
			 * @param {import("webpack").ModuleGraph} value value of a build
			 * @returns {number} an id unique to the value
			 */
			const graphId = (value) => {
				let id = graphIds.get(value);
				if (id === undefined) {
					id = nextId++;
					graphIds.set(value, id);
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
					expect(graphId(compilation.moduleGraph) === previousGraphId).toBe(
						compiler.options.experiments.incremental === true
					);
				}
				previousGraphId = graphId(compilation.moduleGraph);
				previousStep = currentWatchStep.step;
			});
		}
	]
}));
