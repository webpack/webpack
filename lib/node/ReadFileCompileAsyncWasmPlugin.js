/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	WEBASSEMBLY_MODULE_TYPE_ASYNC
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { usesFullHashDigest } = require("../template/TemplatedPathPlugin");
const AsyncWasmCompileRuntimeModule = require("../wasm/AsyncWasmCompileRuntimeModule");
const AsyncWasmLoadingRuntimeModule = require("../wasm/AsyncWasmLoadingRuntimeModule");
const { needsRuntimeFullHash } = require("../wasm/wasmModuleFilename");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

/**
 * Defines the read file compile async wasm plugin options type used by this module.
 * @typedef {object} ReadFileCompileAsyncWasmPluginOptions
 * @property {boolean=} import use import?
 */

const PLUGIN_NAME = "ReadFileCompileAsyncWasmPlugin";

class ReadFileCompileAsyncWasmPlugin {
	/**
	 * Creates an instance of ReadFileCompileAsyncWasmPlugin.
	 * @param {ReadFileCompileAsyncWasmPluginOptions=} options options object
	 */
	constructor({ import: useImport = false } = {}) {
		/** @type {boolean} */
		this._import = useImport;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const globalWasmLoading = compilation.options.output.wasmLoading;
			/**
			 * Checks whether this read file compile async wasm plugin is enabled for chunk.
			 * @param {Chunk} chunk chunk
			 * @returns {boolean} true, if wasm loading is enabled for the chunk
			 */
			const isEnabledForChunk = (chunk) => {
				const options = chunk.getEntryOptions();
				const wasmLoading =
					options && options.wasmLoading !== undefined
						? options.wasmLoading
						: globalWasmLoading;
				return wasmLoading === "async-node";
			};

			// The call site already passes a complete `URL` when it bakes one, and `readFile`
			// takes one as-is. Read that per call: it depends on parse results, so it is not
			// settled while the plugin is being applied.
			/**
			 * @param {string} path rendered path to the wasm file
			 * @param {boolean} analyzable whether the call site bakes a complete URL
			 * @returns {string} the argument to hand the reader
			 */
			const wasmUrlArg = (path, analyzable) =>
				analyzable ? path : compilation.runtimeTemplate.importMetaUrl(path);
			const readFilePromise = compilation.runtimeTemplate.nodeReadFilePromise();
			/**
			 * @type {(path: string, runtime: RuntimeSpec, analyzable: boolean) => string} callback to generate code to load the wasm file
			 */
			const generateLoadBinaryCode = this._import
				? (path, runtime, analyzable) =>
						Template.asString([
							readFilePromise.open,
							Template.indent([
								`${readFilePromise.readFile}(${wasmUrlArg(path, analyzable)}, (err, buffer) => {`,
								Template.indent([
									"if (err) return reject(err);",
									"",
									"// Fake fetch response",
									"resolve({",
									Template.indent([
										// Return a real ArrayBuffer: some runtimes (e.g. Deno)
										// reject a Node Buffer view here as "not a buffer source".
										"arrayBuffer() { return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength); }"
									]),
									"});"
								]),
								"});"
							]),
							readFilePromise.close
						])
				: (path) =>
						Template.asString([
							"new Promise(function (resolve, reject) {",
							Template.indent([
								"try {",
								Template.indent([
									compilation.runtimeTemplate.destructureObject(
										["readFile"],
										`require(${compilation.runtimeTemplate.renderNodePrefixForCoreModule("fs")})`
									),
									compilation.runtimeTemplate.destructureObject(
										["join"],
										`require(${compilation.runtimeTemplate.renderNodePrefixForCoreModule("path")})`
									),
									"",
									`readFile(join(__dirname, ${path}), function(err, buffer){`,
									Template.indent([
										"if (err) return reject(err);",
										"",
										"// Fake fetch response",
										"resolve({",
										Template.indent([
											// Return a real ArrayBuffer: some runtimes (e.g. Deno)
											// reject a Node Buffer view here as "not a buffer source".
											compilation.runtimeTemplate.method(
												"arrayBuffer",
												"",
												"return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);"
											)
										]),
										"});"
									]),
									"});"
								]),
								"} catch (err) { reject(err); }"
							]),
							"})"
						]);

			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.instantiateWasm)
				.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
					if (!isEnabledForChunk(chunk)) return;
					if (
						!chunkGraph.hasModuleInGraph(
							chunk,
							(m) => m.type === WEBASSEMBLY_MODULE_TYPE_ASYNC
						)
					) {
						return;
					}
					// A baked URL is already a literal, so nothing interpolates the name.
					if (
						!compilation.runtimeTemplate.supportsAnalyzable(
							"wasm",
							chunkGraph,
							undefined,
							chunk.runtime
						) &&
						needsRuntimeFullHash(
							compilation.options.output.webassemblyModuleFilename
						)
					) {
						set.add(RuntimeGlobals.getFullHash);
					}
					compilation.addRuntimeModule(
						chunk,
						new AsyncWasmLoadingRuntimeModule({
							fullHashDigest: usesFullHashDigest(
								compilation.options.output.webassemblyModuleFilename
							),
							generateLoadBinaryCode,
							supportsStreaming: false,
							useRelativePath: true
						})
					);
				});

			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.compileWasm)
				.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
					if (!isEnabledForChunk(chunk)) return;
					if (
						!chunkGraph.hasModuleInGraph(
							chunk,
							(m) => m.type === WEBASSEMBLY_MODULE_TYPE_ASYNC
						)
					) {
						return;
					}
					// A baked URL is already a literal, so nothing interpolates the name.
					if (
						!compilation.runtimeTemplate.supportsAnalyzable(
							"wasm",
							chunkGraph,
							undefined,
							chunk.runtime
						) &&
						needsRuntimeFullHash(
							compilation.options.output.webassemblyModuleFilename
						)
					) {
						set.add(RuntimeGlobals.getFullHash);
					}
					compilation.addRuntimeModule(
						chunk,
						new AsyncWasmCompileRuntimeModule({
							fullHashDigest: usesFullHashDigest(
								compilation.options.output.webassemblyModuleFilename
							),
							generateLoadBinaryCode,
							supportsStreaming: false,
							useRelativePath: true
						})
					);
				});
		});
	}
}

module.exports = ReadFileCompileAsyncWasmPlugin;
