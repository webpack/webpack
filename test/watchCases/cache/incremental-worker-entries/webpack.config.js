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
			/** @type {ModuleGraph | undefined} */
			let previousGraph;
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
					expect(compilation.moduleGraph === previousGraph).toBe(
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
				previousGraph = compilation.moduleGraph;
			});
		}
	]
};
