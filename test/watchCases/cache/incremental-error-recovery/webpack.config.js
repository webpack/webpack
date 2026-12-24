"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const moduleGraphReuse = require("../../../helpers/moduleGraphReuse");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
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
			/** @type {string | undefined} */
			let previousStep;
			compiler.hooks.finishMake.tap("IncrementalRecovery", (compilation) => {
				if (!compiler.watchMode) return;
				// a watcher may rebuild within a step; only a new step is the edit
				if (
					previousGraphId !== undefined &&
					currentWatchStep.step !== previousStep
				) {
					// a watcher may report step 7's `index.js`, which only drops an
					// import, before `value.js`: that build keeps the graph
					const { modifiedFiles } = compiler;
					const withoutValue =
						modifiedFiles !== undefined &&
						!modifiedFiles.has(path.join(compiler.context, "value.js"));
					expect(graphId(compilation) === previousGraphId).toBe(
						currentWatchStep.step === "1" ||
							currentWatchStep.step === "2" ||
							currentWatchStep.step === "3" ||
							currentWatchStep.step === "4" ||
							currentWatchStep.step === "6" ||
							(currentWatchStep.step === "7" && withoutValue)
					);
					if (currentWatchStep.step === "7" && !withoutValue) {
						expect(moduleGraphReuse(compilation)).toBe(
							"a module this build built is no longer imported"
						);
					}
				}
				previousGraphId = graphId(compilation);
				previousStep = currentWatchStep.step;
			});
		}
	]
};
