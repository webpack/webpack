/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const Template = require("../template/Template");
const {
	compareModulesByIdentifier,
	compareStrings
} = require("../util/comparators");

/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Compilation from "../Compilation.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */

class ShareRuntimeModule extends RuntimeModule {
	constructor() {
		super("sharing");
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = /** @type {Compilation} */ (this.compilation);
		const {
			runtimeTemplate,
			options: {
				output: { uniqueName, ignoreBrowserWarnings }
			}
		} = compilation;
		const codeGenerationResults =
			/** @type {CodeGenerationResults} */
			(compilation.codeGenerationResults);
		const chunkGraph = /** @type {ChunkGraph} */ (this.chunkGraph);
		/** @type {Map<string, Map<number, Set<string>>>} */
		const initCodePerScope = new Map();
		for (const chunk of /** @type {Chunk} */ (
			this.chunk
		).getAllReferencedChunks()) {
			const modules = chunkGraph.getOrderedChunkModulesIterableBySourceType(
				chunk,
				"share-init",
				compareModulesByIdentifier
			);
			if (!modules) continue;
			for (const m of modules) {
				const data = codeGenerationResults.getData(
					m,
					chunk.runtime,
					"share-init"
				);
				if (!data) continue;
				for (const item of data) {
					const { shareScope, initStage = 0, init } = item;
					let stages = initCodePerScope.get(shareScope);
					if (stages === undefined) {
						initCodePerScope.set(shareScope, (stages = new Map()));
					}
					let list = stages.get(initStage);
					if (list === undefined) {
						stages.set(initStage, (list = new Set()));
					}
					list.add(init);
				}
			}
		}
		const cst = runtimeTemplate.renderRuntimeDeclaration();
		return Template.asString([
			`${RuntimeGlobals.shareScopeMap} = {};`,
			`${cst} initPromises = {};`,
			`${cst} initTokens = {};`,
			`${RuntimeGlobals.initializeSharing} = ${runtimeTemplate.basicFunction(
				"name, initScope",
				[
					`${runtimeTemplate.assignOr("initScope", "[]")};`,
					"// handling circular init calls",
					`${cst} initToken = ${runtimeTemplate.assignOr("initTokens[name]", "{}")};`,
					"if(initScope.indexOf(initToken) >= 0) return;",
					"initScope.push(initToken);",
					"// only runs once",
					"if(initPromises[name]) return initPromises[name];",
					"// creates a new share scope if needed",
					`if(!${RuntimeGlobals.hasOwnProperty}(${RuntimeGlobals.shareScopeMap}, name)) ${RuntimeGlobals.shareScopeMap}[name] = {};`,
					"// runs all init snippets from all modules reachable",
					`${cst} scope = ${RuntimeGlobals.shareScopeMap}[name];`,
					`${cst} warn = ${
						ignoreBrowserWarnings
							? runtimeTemplate.basicFunction("", "")
							: runtimeTemplate.basicFunction("msg", [
									'if (typeof console !== "undefined" && console.warn) console.warn(msg);'
								])
					};`,
					`${cst} uniqueName = ${JSON.stringify(uniqueName || undefined)};`,
					`${cst} register = ${runtimeTemplate.basicFunction(
						"name, version, factory, eager",
						[
							`${cst} versions = ${runtimeTemplate.assignOr("scope[name]", "{}")};`,
							`${cst} activeVersion = versions[version];`,
							"if(!activeVersion || (!activeVersion.loaded && (!eager != !activeVersion.eager ? eager : uniqueName > activeVersion.from))) versions[version] = { get: factory, from: uniqueName, eager: !!eager };"
						]
					)};`,
					`${cst} initExternal = ${runtimeTemplate.basicFunction("id", [
						`${cst} handleError = ${runtimeTemplate.expressionFunction(
							'warn("Initialization of sharing external failed: " + err)',
							"err"
						)};`,
						"try {",
						Template.indent([
							`${cst} module = ${RuntimeGlobals.require}(id);`,
							"if(!module) return;",
							`${cst} initFn = ${runtimeTemplate.returningFunction(
								`${
									runtimeTemplate.supportsOptionalChaining()
										? "module?.init?.("
										: "module && module.init && module.init("
								}${RuntimeGlobals.shareScopeMap}[name], initScope)`,
								"module"
							)}`,
							"if(module.then) return promises.push(module.then(initFn, handleError));",
							`${cst} initResult = initFn(module);`,
							`if(${runtimeTemplate.optionalChaining("initResult", "then")}) return promises.push(initResult['catch'](handleError));`
						]),
						"} catch(err) { handleError(err); }"
					])}`,
					`${cst} promises = [];`,
					"switch(name) {",
					...[...initCodePerScope]
						.sort(([a], [b]) => compareStrings(a, b))
						.map(([name, stages]) =>
							Template.indent([
								`case ${JSON.stringify(name)}: {`,
								Template.indent(
									[...stages]
										.sort(([a], [b]) => a - b)
										.map(([, initCode]) => Template.asString([...initCode]))
								),
								"}",
								"break;"
							])
						),
					"}",
					"if(!promises.length) return initPromises[name] = 1;",
					`return initPromises[name] = Promise.all(promises).then(${runtimeTemplate.returningFunction(
						"initPromises[name] = 1"
					)});`
				]
			)};`
		]);
	}
}

module.exports = ShareRuntimeModule;
