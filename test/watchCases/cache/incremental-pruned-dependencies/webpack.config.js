"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @type {import("webpack").Configuration} */
module.exports = {
	mode: "development",
	experiments: { incremental: true },
	optimization: { sideEffects: false, concatenateModules: false },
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
						expect(graphId(compilation.moduleGraph) === previousGraphId).toBe(
							compiler.options.experiments.incremental === true && step !== "2"
						);
					}
					previousGraphId = graphId(compilation.moduleGraph);
					previousStep = currentWatchStep.step;
				}
			);
		}
	]
};
