"use strict";

const ConcatenatedModule = require("../../../../lib/optimize/ConcatenatedModule");
const createHash = require("../../../../lib/util/createHash");

/** @import { ChunkGraph, Compilation, Configuration, Module, ModuleGraph } from "../../../../types.d.ts" */
/** @import { RuntimeSpec } from "../../../../lib/util/runtime.js" */

/** @typedef {{ type: "concatenated" | "external", module: Module, runtimeCondition: RuntimeSpec | boolean }} ConcatenationEntry */
/**
 * The internals of `ConcatenatedModule` the case reaches into.
 * @typedef {{
 * rootModule: Module,
 * _modules: Set<Module>,
 * _runtime: RuntimeSpec,
 * _concatenationLists: { chunkGraph: ChunkGraph, lists: Map<string, ConcatenationEntry[]> } | undefined,
 * _createConcatenationList: (rootModule: Module, modulesSet: Set<Module>, runtime: RuntimeSpec, moduleGraph: ModuleGraph) => ConcatenationEntry[],
 * }} ConcatenatedModuleInternals
 */

/**
 * @param {Module} candidate a module of the compilation
 * @returns {candidate is Module & ConcatenatedModuleInternals} true when it is a concatenated module
 */
const isConcatenated = (candidate) => candidate instanceof ConcatenatedModule;

/**
 * UMD externals can't be concatenated (see
 * `ExternalModule#getConcatenationBailoutReason`), so they appear as
 * "external" infos in the concat list — that's the code path
 * `ConcatenatedModule#updateHash` needs to incorporate `runtimeCondition`
 * for.
 * @type {Configuration}
 */
module.exports = {
	mode: "production",
	target: "node",
	output: { library: { type: "umd" } },
	externals: { "external-mod": "fs" },
	externalsType: "umd",
	optimization: {
		concatenateModules: true,
		minimize: false,
		usedExports: true,
		providedExports: true
	},
	plugins: [
		function apply() {
			/** @param {Compilation} compilation compilation */
			const handler = (compilation) => {
				compilation.hooks.afterSeal.tap("testcase", () => {
					const concatenated =
						/** @type {Module & ConcatenatedModuleInternals} */
						([...compilation.modules].find(isConcatenated));
					expect(concatenated).toBeDefined();

					const baseList = [
						...concatenated._createConcatenationList(
							concatenated.rootModule,
							concatenated._modules,
							concatenated._runtime,
							compilation.chunkGraph.moduleGraph
						)
					];
					const externalInfo = baseList.find(
						(info) => info.type === "external"
					);
					expect(externalInfo).toBeDefined();

					/**
					 * @param {string} overrideRuntimeCondition runtime condition
					 * @returns {string} digest
					 */
					const hashWith = (overrideRuntimeCondition) => {
						const original = concatenated._createConcatenationList;
						concatenated._createConcatenationList = () =>
							baseList.map((info) =>
								info === externalInfo
									? { ...info, runtimeCondition: overrideRuntimeCondition }
									: info
							);
						// the list is cached per seal, so drop it to build the patched one
						concatenated._concatenationLists = undefined;
						try {
							const hash = createHash("xxhash64");
							concatenated.updateHash(hash, {
								chunkGraph: compilation.chunkGraph,
								runtime: concatenated._runtime
							});
							return /** @type {string} */ (hash.digest("hex"));
						} finally {
							concatenated._createConcatenationList = original;
							concatenated._concatenationLists = undefined;
						}
					};

					const hashMain = hashWith("main");
					const hashOther = hashWith("other");
					const hashMainAgain = hashWith("main");

					expect(hashMain).not.toBe(hashOther);
					expect(hashMain).toBe(hashMainAgain);
				});
			};
			this.hooks.compilation.tap("testcase", handler);
		}
	]
};
