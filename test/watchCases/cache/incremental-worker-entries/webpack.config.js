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
			compiler.hooks.thisCompilation.tap("AddWorkerEntry", (compilation) => {
				compiler.webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("AddWorkerEntry", (requests) => [
					...requests,
					path.join(compiler.context, "injected.js")
				]);
			});
			compiler.hooks.finishMake.tap("CheckWorkerModule", (compilation) => {
				if (!compiler.watchMode) return;
				if (currentWatchStep.step === "1") {
					expect(graphId(compilation)).toBe(previousGraphId);
					const spawn = [...compilation.modules].find(
						(module) =>
							module.nameForCondition() ===
							path.join(compiler.context, "spawn.js")
					);
					if (!spawn) throw new Error("Expected the worker module");
					expect(compilation.builtModules.has(spawn)).toBe(false);
				}
				previousGraphId = graphId(compilation);
			});
		}
	]
};
