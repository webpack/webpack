/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("../errors/WebpackError");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	WEBASSEMBLY_MODULE_TYPE_ASYNC
} = require("../module/ModuleTypeConstants");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const { usesFullHashDigest } = require("../template/TemplatedPathPlugin");
const AsyncWasmCompileRuntimeModule = require("./AsyncWasmCompileRuntimeModule");
const AsyncWasmLoadingRuntimeModule = require("./AsyncWasmLoadingRuntimeModule");
const { needsRuntimeFullHash } = require("./wasmModuleFilename");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

const PLUGIN_NAME = "UniversalCompileAsyncWasmPlugin";

/**
 * Enables async WebAssembly loading that works in both browser-like and Node.js
 * environments by selecting the appropriate binary-loading strategy at runtime.
 */
class UniversalCompileAsyncWasmPlugin {
	/**
	 * Registers compilation hooks that attach the universal async wasm runtime
	 * to chunks using `wasmLoading: "universal"`.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const globalWasmLoading = compilation.options.output.wasmLoading;
			const { importMetaName } = compilation.options.output;
			/**
			 * Determines whether the chunk should use the universal async wasm
			 * loading backend.
			 * @param {Chunk} chunk chunk
			 * @returns {boolean} true, if wasm loading is enabled for the chunk
			 */
			const isEnabledForChunk = (chunk) => {
				const options = chunk.getEntryOptions();
				const wasmLoading =
					options && options.wasmLoading !== undefined
						? options.wasmLoading
						: globalWasmLoading;
				return wasmLoading === "universal";
			};
			const classicWorkerMessage =
				'Universal wasm loading reads `import.meta.url`, which a worker with `type: "classic"` can\'t parse. Use another wasm loading type for that worker.';
			const scriptWarningMessage =
				"Universal wasm loading reads `import.meta.url`, which a plain script can't parse. Load the output as an ES module, set `output.importMetaName` to something the script defines, or use another wasm loading type.";
			let classicWorkerReported = false;
			let scriptWarned = false;
			/**
			 * Reports the universal runtime's `import.meta.url` base reaching a chunk
			 * its script cannot parse, and says whether the runtime may be emitted.
			 * @param {Chunk} chunk chunk the wasm runtime would be emitted into
			 * @returns {boolean} false when the runtime must not be emitted
			 */
			const reportImportMeta = (chunk) => {
				if (importMetaName !== "import.meta") return true;
				const runtimeTemplate = compilation.runtimeTemplate;
				if (runtimeTemplate.isClassicWorkerRuntime(chunk.runtime)) {
					if (!classicWorkerReported) {
						classicWorkerReported = true;
						compilation.errors.push(new WebpackError(classicWorkerMessage));
					}
					return false;
				}
				if (runtimeTemplate.isModule()) return true;
				const entryOptions = chunk.getEntryOptions();
				if (
					(entryOptions && entryOptions.worklet) ||
					compilation.options.output.scriptType === "module"
				) {
					return true;
				}
				// A `.mjs` file is a module however it is loaded, so `import.meta` parses.
				const filenameTemplate =
					JavascriptModulesPlugin.getChunkFilenameTemplate(
						chunk,
						compilation.options.output
					);
				if (
					typeof filenameTemplate === "string" &&
					/\.mjs(\?|$)/.test(filenameTemplate)
				) {
					return true;
				}
				if (!scriptWarned) {
					scriptWarned = true;
					compilation.warnings.push(new WebpackError(scriptWarningMessage));
				}
				return true;
			};
			const generateBeforeStreaming = () =>
				Template.asString([
					"if (!useFetch) {",
					Template.indent(["return fallback();"]),
					"}"
				]);
			/**
			 * Generates setup code that decides whether the current environment can
			 * use `fetch` and captures the wasm module URL.
			 * @param {string} path path
			 * @returns {string} code
			 */
			const generateBeforeLoadBinaryCode = (path) =>
				Template.asString([
					`var useFetch = ${compilation.runtimeTemplate.isWebLikePlatformExpression()};`,
					`var wasmUrl = ${path};`
				]);
			// `wasmUrl` already holds a complete `URL` when the call site bakes it. Read that
			// per call: it depends on parse results, so it is not settled while the plugin
			// is being applied.
			/**
			 * @param {boolean} analyzable whether the call site bakes a complete URL
			 * @returns {string} the argument to hand the reader
			 */
			const wasmUrlArg = (analyzable) =>
				analyzable
					? "wasmUrl"
					: compilation.runtimeTemplate.importMetaUrl("wasmUrl");
			const readFilePromise = compilation.runtimeTemplate.nodeReadFilePromise();
			/**
			 * Generates the runtime expression that fetches the binary in browsers
			 * or reads it from the filesystem in Node.js.
			 * @type {(path: string, runtime: RuntimeSpec, analyzable: boolean) => string}
			 */
			const generateLoadBinaryCode = (path, runtime, analyzable) =>
				Template.asString([
					"(useFetch",
					Template.indent([`? fetch(${wasmUrlArg(analyzable)})`]),
					Template.indent([
						`: ${readFilePromise.open}`,
						Template.indent([
							`${readFilePromise.readFile}(${wasmUrlArg(analyzable)}, (err, buffer) => {`,
							Template.indent([
								"if (err) return reject(err);",
								"",
								"// Fake fetch response",
								"resolve({",
								Template.indent(["arrayBuffer() { return buffer; }"]),
								"});"
							]),
							"});"
						]),
						`${readFilePromise.close})`
					])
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
					if (!reportImportMeta(chunk)) return;
					// A baked URL is already a literal, so nothing interpolates the name.
					if (
						needsRuntimeFullHash(
							compilation.options.output.webassemblyModuleFilename
						) &&
						!compilation.runtimeTemplate.supportsAnalyzable(
							"wasm",
							chunkGraph,
							undefined,
							chunk.runtime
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
							generateBeforeLoadBinaryCode,
							generateLoadBinaryCode,
							generateBeforeInstantiateStreaming: generateBeforeStreaming,
							supportsStreaming: true,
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
					if (!reportImportMeta(chunk)) return;
					// A baked URL is already a literal, so nothing interpolates the name.
					if (
						needsRuntimeFullHash(
							compilation.options.output.webassemblyModuleFilename
						) &&
						!compilation.runtimeTemplate.supportsAnalyzable(
							"wasm",
							chunkGraph,
							undefined,
							chunk.runtime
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
							generateBeforeLoadBinaryCode,
							generateLoadBinaryCode,
							generateBeforeCompileStreaming: generateBeforeStreaming,
							supportsStreaming: true,
							useRelativePath: true
						})
					);
				});
		});
	}
}

module.exports = UniversalCompileAsyncWasmPlugin;
