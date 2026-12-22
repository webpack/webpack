"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @type {import("webpack").Configuration} */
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
			compiler.hooks.afterCompile.tap(
				"CheckPrunedDependencies",
				(compilation) => {
					if (!compiler.watchMode) return;
					const step = currentWatchStep.step;
					if (step === "2" || step === "3") {
						const resources = ["a.js", "b.js", "c.js", "index.js"].filter(
							(file) =>
								compilation.fileDependencies.has(
									path.join(compiler.context, file)
								)
						);
						expect(resources).toEqual(["c.js", "index.js"]);
						for (const request of ["a", "b"]) {
							expect(
								compilation.missingDependencies.has(
									path.join(compiler.context, request)
								)
							).toBe(false);
						}
					}
					// a watcher may rebuild within a step; only a new step is the edit
					if (
						previousGraphId !== undefined &&
						currentWatchStep.step !== previousStep
					) {
						// dropped modules' probes leave with them, so the graph stays
						expect(graphId(compilation)).toBe(previousGraphId);
					}
					previousGraphId = graphId(compilation);
					previousStep = currentWatchStep.step;
				}
			);
		}
	]
};
