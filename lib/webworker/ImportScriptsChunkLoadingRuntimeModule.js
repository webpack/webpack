/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const {
	generateJavascriptHMR
} = require("../hmr/JavascriptHotModuleReplacementHelper");
const { chunkHasJs } = require("../javascript/JavascriptModulesPlugin");
const { getInitialChunkIds } = require("../javascript/StartupHelpers");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const { renderBaseUri } = require("../runtime/baseUri");
const Template = require("../template/Template");
const compileBooleanMatcher = require("../util/compileBooleanMatcher");
const { toJsStringLiteral } = require("../util/identifier");

/** @import Chunk from "../graph/Chunk.js" */
/** @import { ReadOnlyRuntimeRequirements } from "../module/Module.js" */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

class ImportScriptsChunkLoadingRuntimeModule extends RuntimeModule {
	/**
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements runtime requirements
	 * @param {boolean} withCreateScriptUrl with createScriptUrl support
	 */
	constructor(runtimeRequirements, withCreateScriptUrl) {
		super("importScripts chunk loading", RuntimeModule.STAGE_ATTACH);
		/** @type {ReadOnlyRuntimeRequirements} */
		this.runtimeRequirements = runtimeRequirements;
		/** @type {boolean} */
		this._withCreateScriptUrl = withCreateScriptUrl;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		const runtimeRequirements = this.runtimeRequirements;
		/** @type {[string, string][]} */
		const handlers = [];
		if (runtimeRequirements.has(RuntimeGlobals.ensureChunkHandlers)) {
			handlers.push([RuntimeGlobals.ensureChunkHandlers, "i"]);
		}
		// The hot update flow installs this one onto the same map while it runs.
		if (runtimeRequirements.has(RuntimeGlobals.hmrDownloadUpdateHandlers)) {
			handlers.push([RuntimeGlobals.ensureChunkHandlers, "importScriptsHmr"]);
		}
		return handlers;
	}

	/**
	 * @private
	 * @param {Chunk} chunk chunk
	 * @this {Attached<ImportScriptsChunkLoadingRuntimeModule>}
	 * @returns {string} generated code
	 */
	_generateBaseUri(chunk) {
		const options = chunk.getEntryOptions();
		const compilation = this.compilation;
		const rootOutputDir = compilation.runtimeTemplate.chunkRootOutputDir(
			chunk,
			false
		);
		return renderBaseUri(
			options ? options.baseUri : undefined,
			`self.location + ${JSON.stringify(rootOutputDir ? `/../${rootOutputDir}` : "")}`
		);
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<ImportScriptsChunkLoadingRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const fn = RuntimeGlobals.ensureChunkHandlers;
		const withBaseURI = this.runtimeRequirements.has(RuntimeGlobals.baseURI);
		const withLoading = this.runtimeRequirements.has(
			RuntimeGlobals.ensureChunkHandlers
		);
		const withCallback = this.runtimeRequirements.has(
			RuntimeGlobals.chunkCallback
		);
		const withHmr = this.runtimeRequirements.has(
			RuntimeGlobals.hmrDownloadUpdateHandlers
		);
		const withHmrManifest = this.runtimeRequirements.has(
			RuntimeGlobals.hmrDownloadManifest
		);
		const globalObject = compilation.runtimeTemplate.globalObject;
		const chunkLoadingGlobalExpr = `${globalObject}[${JSON.stringify(
			compilation.options.output.chunkLoadingGlobal
		)}]`;
		const chunkGraph = this.chunkGraph;
		const chunk = this.chunk;
		const hasJsMatcher = compileBooleanMatcher(
			chunkGraph.getChunkConditionMap(chunk, chunkHasJs)
		);
		const initialChunkIds = getInitialChunkIds(chunk, chunkGraph, chunkHasJs);

		const stateExpression = withHmr
			? `${RuntimeGlobals.hmrRuntimeStatePrefix}_importScripts`
			: undefined;
		const runtimeTemplate = compilation.runtimeTemplate;
		const { _withCreateScriptUrl: withCreateScriptUrl } = this;
		const installedChunksObject = `{\n${Template.indent(
			Array.from(initialChunkIds, (id) => `${toJsStringLiteral(id)}: 1`).join(
				",\n"
			)
		)}\n}`;

		// Only the install/loading pair below reads the table. A chunk asking only for
		// `.b` gets this module for the base uri alone, and then has nothing to look up.
		const withInstalledChunks = withCallback || withLoading || withHmr;

		return Template.asString([
			withBaseURI ? this._generateBaseUri(chunk) : "// no baseURI",
			"",
			withInstalledChunks
				? Template.asString([
						"// object to store loaded chunks",
						'// "1" means "already loaded"',
						`var installedChunks = ${
							stateExpression
								? runtimeTemplate.assignOr(
										stateExpression,
										installedChunksObject
									)
								: installedChunksObject
						};`
					])
				: "// no installed chunks",
			"",
			withCallback || withLoading
				? Template.asString([
						"// importScripts chunk loading",
						`var installChunk = ${runtimeTemplate.basicFunction("data", [
							runtimeTemplate.destructureArray(
								["chunkIds", "moreModules", "runtime"],
								"data"
							),
							...(runtimeTemplate.supportsObjectAssign()
								? [
										`Object.assign(${RuntimeGlobals.moduleFactories}, moreModules);`
									]
								: [
										"for(var moduleId in moreModules) {",
										Template.indent([
											`if(${RuntimeGlobals.hasOwnProperty}(moreModules, moduleId)) {`,
											Template.indent(
												`${RuntimeGlobals.moduleFactories}[moduleId] = moreModules[moduleId];`
											),
											"}"
										]),
										"}"
									]),
							`if(runtime) runtime(${RuntimeGlobals.require});`,
							"while(chunkIds.length)",
							Template.indent("installedChunks[chunkIds.pop()] = 1;"),
							"parentChunkLoadingFunction(data);"
						])};`
					])
				: "// no chunk install function needed",
			withCallback || withLoading
				? Template.asString([
						withLoading
							? `${fn}.i = ${runtimeTemplate.basicFunction(
									"chunkId",
									hasJsMatcher !== false
										? [
												'// "1" is the signal for "already loaded"',
												"if(!installedChunks[chunkId]) {",
												Template.indent([
													hasJsMatcher === true
														? "if(true) { // all chunks have JS"
														: `if(${hasJsMatcher("chunkId")}) {`,
													Template.indent(
														`importScripts(${
															withCreateScriptUrl
																? `${RuntimeGlobals.createScriptUrl}(${runtimeTemplate.generatePublicPath({ filename: { expr: `${RuntimeGlobals.getChunkScriptFilename}(chunkId)` } })})`
																: `${runtimeTemplate.generatePublicPath({ filename: { expr: `${RuntimeGlobals.getChunkScriptFilename}(chunkId)` } })}`
														});`
													),
													"}"
												]),
												"}"
											]
										: "installedChunks[chunkId] = 1;"
								)};`
							: "",
						"",
						`var chunkLoadingGlobal = ${runtimeTemplate.assignOr(chunkLoadingGlobalExpr, "[]")};`,
						"var parentChunkLoadingFunction = chunkLoadingGlobal.push.bind(chunkLoadingGlobal);",
						// Install chunks pushed before this runtime loaded (worklets
						// pre-load every chunk via `addModule` before the entry runs).
						"chunkLoadingGlobal.forEach(installChunk);",
						"chunkLoadingGlobal.push = installChunk;"
					])
				: "// no chunk loading",
			"",
			withHmr
				? Template.asString([
						"function loadUpdateChunk(chunkId, updatedModulesList) {",
						Template.indent([
							"var success = false;",
							`${globalObject}[${JSON.stringify(
								compilation.options.output.hotUpdateGlobal
							)}] = ${runtimeTemplate.basicFunction("_, moreModules, runtime", [
								"for(var moduleId in moreModules) {",
								Template.indent([
									`if(${RuntimeGlobals.hasOwnProperty}(moreModules, moduleId)) {`,
									Template.indent([
										"currentUpdate[moduleId] = moreModules[moduleId];",
										`${runtimeTemplate.optionalChaining("updatedModulesList", "push(moduleId)")};`
									]),
									"}"
								]),
								"}",
								"if(runtime) currentUpdateRuntime.push(runtime);",
								"success = true;"
							])};`,
							"// start update chunk loading",
							`importScripts(${
								withCreateScriptUrl
									? `${RuntimeGlobals.createScriptUrl}(${runtimeTemplate.generatePublicPath({ filename: { expr: `${RuntimeGlobals.getChunkUpdateScriptFilename}(chunkId)` } })})`
									: `${runtimeTemplate.generatePublicPath({ filename: { expr: `${RuntimeGlobals.getChunkUpdateScriptFilename}(chunkId)` } })}`
							});`,
							'if(!success) throw new Error("Loading update chunk failed for unknown reason");'
						]),
						"}",
						"",
						generateJavascriptHMR("importScripts", withLoading)
					])
				: "// no HMR",
			"",
			withHmrManifest
				? Template.asString([
						`${
							RuntimeGlobals.hmrDownloadManifest
						} = ${runtimeTemplate.basicFunction("", [
							'if (typeof fetch === "undefined") throw new Error("No browser support: need fetch API");',
							`return fetch(${runtimeTemplate.generatePublicPath({ filename: { expr: `${RuntimeGlobals.getUpdateManifestFilename}()` } })}).then(${runtimeTemplate.basicFunction("response", [
								"if(response.status === 404) return; // no update available",
								'if(!response.ok) throw new Error("Failed to fetch update manifest " + response.statusText);',
								"return response.json();"
							])});`
						])};`
					])
				: "// no HMR manifest"
		]);
	}
}

module.exports = ImportScriptsChunkLoadingRuntimeModule;
