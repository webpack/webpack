"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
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
					expect(graphId(compilation)).toBe(previousGraphId);
				}
				previousGraphId = graphId(compilation);
				previousStep = currentWatchStep.step;
			});
		}
	]
};
