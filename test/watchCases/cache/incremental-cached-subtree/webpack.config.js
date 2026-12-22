"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "filesystem" },
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			let warmed = false;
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
			compiler.hooks.beforeCompile.tapAsync(
				"WarmIncrementalCache",
				(_params, done) => {
					if (warmed || !compiler.watchMode) return done();
					warmed = true;
					const warmCompiler = compiler.webpack({
						mode: "development",
						context: compiler.context,
						entry: "./cached.js",
						cache: false,
						target: compiler.options.target,
						optimization: { sideEffects: false, concatenateModules: false },
						output: { path: path.join(compiler.outputPath, "warm") }
					});
					if (!warmCompiler) return done(new Error("Expected a compiler"));
					warmCompiler.run((error, stats) => {
						warmCompiler.close((closeError) => {
							if (error || closeError) return done(error || closeError);
							if (!stats || stats.hasErrors()) {
								return done(new Error("Cache warmup failed"));
							}
							const cached = [...stats.compilation.modules].find(
								(module) =>
									module.nameForCondition() ===
									path.join(compiler.context, "cached.js")
							);
							if (!cached) return done(new Error("Expected the warm module"));
							compiler
								.getCache("Compilation/modules")
								.store(cached.identifier(), null, cached, done);
						});
					});
				}
			);
			compiler.hooks.finishMake.tap("CheckCachedSubtree", (compilation) => {
				if (!compiler.watchMode) return;
				if (currentWatchStep.step === "1") {
					expect(graphId(compilation)).toBe(previousGraphId);
					const cached = [...compilation.modules].find(
						(module) =>
							module.nameForCondition() ===
							path.join(compiler.context, "cached.js")
					);
					if (!cached) throw new Error("Expected the cached module");
					expect(compilation.builtModules.has(cached)).toBe(false);
					expect([
						...compilation.moduleGraph.getOutgoingConnections(cached)
					]).toHaveLength(1);
				}
				previousGraphId = graphId(compilation);
			});
		}
	]
};
