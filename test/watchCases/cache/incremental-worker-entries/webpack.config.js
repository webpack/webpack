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
					expect(graphId(compilation.moduleGraph) === previousGraphId).toBe(
						compiler.options.experiments.incremental === true
					);
					const spawn = [...compilation.modules].find(
						(module) =>
							module.nameForCondition() ===
							path.join(compiler.context, "spawn.js")
					);
					if (!spawn) throw new Error("Expected the worker module");
					expect(compilation.builtModules.has(spawn)).toBe(false);
				}
				previousGraphId = graphId(compilation.moduleGraph);
			});
		}
	]
};
