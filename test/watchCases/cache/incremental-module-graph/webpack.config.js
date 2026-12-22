"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration[]} */
module.exports = [
	"memory",
	"filesystem",
	"disabled",
	"loader",
	"dynamic",
	"optimized"
].map((cacheType, index) => ({
	mode: "development",
	entry: cacheType === "dynamic" ? () => "./index.js" : "./index.js",
	module:
		cacheType === "loader"
			? {
					rules: [
						{ test: /value\.js$/, use: path.join(__dirname, "loader.js") }
					]
				}
			: {},
	target: "node",
	devtool: false,
	optimization: {
		sideEffects: cacheType === "optimized",
		concatenateModules: false
	},
	cache:
		cacheType === "disabled"
			? false
			: { type: cacheType === "filesystem" ? "filesystem" : "memory" },
	output: { filename: `${index}.js`, clean: false },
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
			let factorizations = 0;
			compiler.hooks.compilation.tap(
				"IncrementalGraph",
				(compilation, { normalModuleFactory }) => {
					factorizations = 0;
					compilation.fileDependencies.add(
						path.join(compiler.context, "version.txt")
					);
					normalModuleFactory.hooks.factorize.tap("IncrementalGraph", () => {
						factorizations++;
					});
				}
			);
			compiler.hooks.finishMake.tap("IncrementalGraph", (compilation) => {
				if (!compiler.watchMode) return;
				const graph = compilation.moduleGraph;
				const stableReachable = [...compilation.modules].some(
					(module) =>
						module.nameForCondition() ===
						path.join(compiler.context, "stable.js")
				);
				if (!stableReachable) {
					throw new Error("The stable module must remain reachable");
				}
				// a watcher may rebuild within a step; only a new step is the edit
				if (
					previousGraphId !== undefined &&
					currentWatchStep.step !== previousStep
				) {
					// a watcher may report step 4's two edits in separate builds
					const { modifiedFiles } = compiler;
					const reusesGraph =
						cacheType !== "dynamic" &&
						cacheType !== "optimized" &&
						(currentWatchStep.step !== "4" ||
							(modifiedFiles !== undefined && modifiedFiles.size === 1));
					expect(graphId(compilation) === previousGraphId).toBe(reusesGraph);
					if (currentWatchStep.step === "1" && reusesGraph) {
						// only the changed module's one import is resolved again
						expect(factorizations).toBe(1);
					}
				}
				previousGraphId = graphId(compilation);
				previousStep = currentWatchStep.step;
				if (currentWatchStep.step === "3") {
					const added = [...compilation.modules].find(
						(module) =>
							module.nameForCondition() ===
							path.join(compiler.context, "added.js")
					);
					if (!added) {
						throw new Error(
							"The directly imported module must remain reachable"
						);
					}
					const issuer = graph.getIssuer(added);
					expect(issuer && issuer.nameForCondition()).toBe(
						path.join(compiler.context, "value.js")
					);
					expect(
						[...compilation.modules].some(
							(module) =>
								module.nameForCondition() ===
								path.join(compiler.context, "bridge.js")
						)
					).toBe(false);
				}
			});
		}
	]
}));
