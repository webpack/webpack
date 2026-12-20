"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, ModuleGraph } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			let nextId = 0;
			// ids, not the values, so no earlier build outlives the next one
			/** @type {WeakMap<ModuleGraph, number>} */
			const graphIds = new WeakMap();
			/**
			 * @param {ModuleGraph} value value of a build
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
			compiler.hooks.finishMake.tap("IncrementalRecovery", (compilation) => {
				if (!compiler.watchMode) return;
				// a watcher may rebuild within a step; only a new step is the edit
				if (
					previousGraphId !== undefined &&
					currentWatchStep.step !== previousStep
				) {
					expect(graphId(compilation.moduleGraph) === previousGraphId).toBe(
						compiler.options.experiments.incremental === true &&
							(currentWatchStep.step === "1" ||
								currentWatchStep.step === "3" ||
								currentWatchStep.step === "6")
					);
				}
				previousGraphId = graphId(compilation.moduleGraph);
				previousStep = currentWatchStep.step;
			});
		}
	]
};
