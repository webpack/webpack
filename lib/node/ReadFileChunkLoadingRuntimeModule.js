/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const {
	generateJavascriptHMR
} = require("../hmr/JavascriptHotModuleReplacementHelper");
const { chunkHasJs } = require("../javascript/JavascriptModulesPlugin");
const { hasLibrary } = require("../javascript/MergedEntryExports");
const { getInitialChunkIds } = require("../javascript/StartupHelpers");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const { renderBaseUri } = require("../runtime/baseUri");
const Template = require("../template/Template");
const compileBooleanMatcher = require("../util/compileBooleanMatcher");
const { toJsStringLiteral } = require("../util/identifier");

/** @import Chunk from "../graph/Chunk.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import { ReadOnlyRuntimeRequirements } from "../module/Module.js" */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

class ReadFileChunkLoadingRuntimeModule extends RuntimeModule {
	/**
	 * Creates an instance of ReadFileChunkLoadingRuntimeModule.
	 * @param {ReadOnlyRuntimeRequirements} runtimeRequirements runtime requirements
	 */
	constructor(runtimeRequirements) {
		super("readFile chunk loading", RuntimeModule.STAGE_ATTACH);
		/** @type {ReadOnlyRuntimeRequirements} */
		this.runtimeRequirements = runtimeRequirements;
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
			handlers.push([RuntimeGlobals.ensureChunkHandlers, "readFileVm"]);
		}
		// The hot update flow installs this one onto the same map while it runs.
		if (runtimeRequirements.has(RuntimeGlobals.hmrDownloadUpdateHandlers)) {
			handlers.push([RuntimeGlobals.ensureChunkHandlers, "readFileVmHmr"]);
		}
		if (runtimeRequirements.has(RuntimeGlobals.onChunksLoaded)) {
			handlers.push([RuntimeGlobals.onChunksLoaded, "readFileVm"]);
		}
		return handlers;
	}

	/**
	 * Returns generated code.
	 * @private
	 * @param {Chunk} chunk chunk
	 * @param {string} rootOutputDir root output directory
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @returns {string} generated code
	 */
	_generateBaseUri(chunk, rootOutputDir, runtimeTemplate) {
		const options = chunk.getEntryOptions();
		return renderBaseUri(
			options ? options.baseUri : undefined,
			`require(${runtimeTemplate.renderNodePrefixForCoreModule("url")}).pathToFileURL(${
				rootOutputDir
					? `__dirname + ${JSON.stringify(`/${rootOutputDir}`)}`
					: "__filename"
			})`
		);
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<ReadFileChunkLoadingRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		const chunkGraph = this.chunkGraph;
		const chunk = this.chunk;
		const { runtimeTemplate } = compilation;
		const fn = RuntimeGlobals.ensureChunkHandlers;
		const withBaseURI = this.runtimeRequirements.has(RuntimeGlobals.baseURI);
		const withExternalInstallChunk = this.runtimeRequirements.has(
			RuntimeGlobals.externalInstallChunk
		);
		const withOnChunkLoad = this.runtimeRequirements.has(
			RuntimeGlobals.onChunksLoaded
		);
		const withLoading = this.runtimeRequirements.has(
			RuntimeGlobals.ensureChunkHandlers
		);
		const withHmr = this.runtimeRequirements.has(
			RuntimeGlobals.hmrDownloadUpdateHandlers
		);
		const withHmrManifest = this.runtimeRequirements.has(
			RuntimeGlobals.hmrDownloadManifest
		);
		const conditionMap = chunkGraph.getChunkConditionMap(chunk, chunkHasJs);
		const hasJsMatcher = compileBooleanMatcher(conditionMap);
		const initialChunkIds = getInitialChunkIds(chunk, chunkGraph, chunkHasJs);

		const rootOutputDir = runtimeTemplate.chunkRootOutputDir(chunk, false);

		const stateExpression = withHmr
			? `${RuntimeGlobals.hmrRuntimeStatePrefix}_readFileVm`
			: undefined;
		const installedChunksObject = `{\n${Template.indent(
			Array.from(initialChunkIds, (id) => `${toJsStringLiteral(id)}: 0`).join(
				",\n"
			)
		)}\n}`;

		// Every part below that reads the table. A chunk asking only for `.b` gets this
		// module for the base uri alone, and then has nothing to look up.
		const withInstalledChunks =
			withOnChunkLoad || withLoading || withExternalInstallChunk || withHmr;

		return Template.asString([
			withBaseURI
				? this._generateBaseUri(chunk, rootOutputDir, runtimeTemplate)
				: "// no baseURI",
			"",
			withInstalledChunks
				? Template.asString([
						"// object to store loaded chunks",
						'// "0" means "already loaded", Promise means loading',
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
			withOnChunkLoad
				? `${
						RuntimeGlobals.onChunksLoaded
					}.readFileVm = ${runtimeTemplate.returningFunction(
						"installedChunks[chunkId] === 0",
						"chunkId"
					)};`
				: "// no on chunks loaded",
			"",
			withLoading || withExternalInstallChunk
				? `var installChunk = ${runtimeTemplate.basicFunction("chunk", [
						"var moreModules = chunk.modules, chunkIds = chunk.ids, runtime = chunk.runtime;",
						...(runtimeTemplate.supportsObjectAssign()
							? [
									`Object.assign(${RuntimeGlobals.moduleFactories}, moreModules);`
								]
							: [
									"for(var moduleId in moreModules) {",
									Template.indent([
										`if(${RuntimeGlobals.hasOwnProperty}(moreModules, moduleId)) {`,
										Template.indent([
											`${RuntimeGlobals.moduleFactories}[moduleId] = moreModules[moduleId];`
										]),
										"}"
									]),
									"}"
								]),
						`if(runtime) runtime(${RuntimeGlobals.require});`,
						"for(var i = 0; i < chunkIds.length; i++) {",
						Template.indent([
							"if(installedChunks[chunkIds[i]]) {",
							Template.indent(["installedChunks[chunkIds[i]][0]();"]),
							"}",
							"installedChunks[chunkIds[i]] = 0;"
						]),
						"}",
						withOnChunkLoad ? `${RuntimeGlobals.onChunksLoaded}();` : ""
					])};`
				: "// no chunk install function needed",
			"",
			withLoading
				? Template.asString([
						"// ReadFile + VM.run chunk loading for javascript",
						`${fn}.readFileVm = ${runtimeTemplate.basicFunction(
							"chunkId, promises",
							hasJsMatcher !== false
								? [
										"",
										"var installedChunkData = installedChunks[chunkId];",
										'if(installedChunkData !== 0) { // 0 means "already installed".',
										Template.indent([
											'// array of [resolve, reject, promise] means "currently loading"',
											"if(installedChunkData) {",
											Template.indent([
												"promises.push(installedChunkData[2]);"
											]),
											"} else {",
											Template.indent([
												hasJsMatcher === true
													? "if(true) { // all chunks have JS"
													: `if(${hasJsMatcher("chunkId")}) {`,
												Template.indent([
													"// load the chunk and return promise to it",
													`var promise = new Promise(${runtimeTemplate.basicFunction(
														"resolve, reject",
														[
															"installedChunkData = installedChunks[chunkId] = [resolve, reject];",
															`var path = require(${runtimeTemplate.renderNodePrefixForCoreModule("path")});`,
															`var filename = path.join(__dirname, ${JSON.stringify(
																rootOutputDir
															)} + ${RuntimeGlobals.getChunkScriptFilename}(chunkId));`,
															`require(${runtimeTemplate.renderNodePrefixForCoreModule("fs")}).readFile(filename, 'utf-8', ${runtimeTemplate.basicFunction(
																"err, content",
																[
																	// A failed load is forgotten, so a later import() reads the file again.
																	"if(err) { installedChunks[chunkId] = undefined; return reject(err); }",
																	"var chunk = {};",
																	// A chunk that fails to evaluate rejects its import() instead of
																	// throwing out of the fs callback.
																	"try {",
																	Template.indent([
																		`require(${runtimeTemplate.renderNodePrefixForCoreModule("vm")}).runInThisContext('(function(exports, require, __dirname, __filename) {' + content + '\\n})', filename)` +
																			"(chunk, require, path.dirname(filename), filename);",
																		"installChunk(chunk);"
																	]),
																	"} catch(e) { installedChunks[chunkId] = undefined; reject(e); }"
																]
															)});`
														]
													)});`,
													"promises.push(installedChunkData[2] = promise);"
												]),
												hasJsMatcher === true
													? "}"
													: "} else installedChunks[chunkId] = 0;"
											]),
											"}"
										]),
										"}"
									]
								: ["installedChunks[chunkId] = 0;"]
						)};`
					])
				: "// no chunk loading",
			"",
			withExternalInstallChunk
				? Template.asString([
						// `module.exports` belongs to the library where there is one.
						`module.${
							hasLibrary(chunk, chunkGraph, compilation.outputOptions)
								? RuntimeGlobals.require
								: "exports"
						} = ${RuntimeGlobals.require};`,
						`${RuntimeGlobals.externalInstallChunk} = installChunk;`
					])
				: "// no external install chunk",
			"",
			withHmr
				? Template.asString([
						"function loadUpdateChunk(chunkId, updatedModulesList) {",
						Template.indent([
							"return new Promise(function(resolve, reject) {",
							Template.indent([
								`var filename = require(${runtimeTemplate.renderNodePrefixForCoreModule("path")}).join(__dirname, ${JSON.stringify(
									rootOutputDir
								)} + ${RuntimeGlobals.getChunkUpdateScriptFilename}(chunkId));`,
								`require(${runtimeTemplate.renderNodePrefixForCoreModule("fs")}).readFile(filename, 'utf-8', function(err, content) {`,
								Template.indent([
									"if(err) return reject(err);",
									"var update = {};",
									"try {",
									Template.indent(
										`require(${runtimeTemplate.renderNodePrefixForCoreModule("vm")}).runInThisContext('(function(exports, require, __dirname, __filename) {' + content + '\\n})', filename)` +
											`(update, require, require(${runtimeTemplate.renderNodePrefixForCoreModule("path")}).dirname(filename), filename);`
									),
									"} catch(e) { return reject(e); }",
									"var updatedModules = update.modules;",
									"var runtime = update.runtime;",
									"for(var moduleId in updatedModules) {",
									Template.indent([
										`if(${RuntimeGlobals.hasOwnProperty}(updatedModules, moduleId)) {`,
										Template.indent([
											"currentUpdate[moduleId] = updatedModules[moduleId];",
											`${runtimeTemplate.optionalChaining("updatedModulesList", "push(moduleId)")};`
										]),
										"}"
									]),
									"}",
									"if(runtime) currentUpdateRuntime.push(runtime);",
									"resolve();"
								]),
								"});"
							]),
							"});"
						]),
						"}",
						"",
						generateJavascriptHMR("readFileVm", withLoading)
					])
				: "// no HMR",
			"",
			withHmrManifest
				? Template.asString([
						`${RuntimeGlobals.hmrDownloadManifest} = function() {`,
						Template.indent([
							"return new Promise(function(resolve, reject) {",
							Template.indent([
								`var filename = require(${runtimeTemplate.renderNodePrefixForCoreModule("path")}).join(__dirname, ${JSON.stringify(
									rootOutputDir
								)} + ${RuntimeGlobals.getUpdateManifestFilename}());`,
								`require(${runtimeTemplate.renderNodePrefixForCoreModule("fs")}).readFile(filename, 'utf-8', function(err, content) {`,
								Template.indent([
									"if(err) {",
									Template.indent([
										'if(["MODULE_NOT_FOUND", "ENOENT"].includes(err.code)) return resolve();',
										"return reject(err);"
									]),
									"}",
									"try { resolve(JSON.parse(content)); }",
									"catch(e) { reject(e); }"
								]),
								"});"
							]),
							"});"
						]),
						"}"
					])
				: "// no HMR manifest"
		]);
	}
}

module.exports = ReadFileChunkLoadingRuntimeModule;
