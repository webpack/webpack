"use strict";

const path = require("path");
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
			compiler.hooks.afterCompile.tap("CheckQueryRebuild", (compilation) => {
				if (!compiler.watchMode) return;
				/** @type {Set<string>} */
				const resources = new Set();
				for (const module of compilation.modules) {
					const name = module.nameForCondition();
					if (name) resources.add(path.relative(compiler.context, name));
				}
				// both query variants of value.js rebuild; neither keeps old.js
				expect(resources.has("old.js")).toBe(currentWatchStep.step === "0");
				expect(resources.has("new.js")).toBe(currentWatchStep.step === "1");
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
};
