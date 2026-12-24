/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { SyncWaterfallHook } = require("tapable");
const WebAssemblyImportDependency = require("../dependencies/wasm/WebAssemblyImportDependency");
const { tryRunOrWebpackError } = require("../errors/HookWebpackError");
const Generator = require("../module/Generator");
const {
	WEBASSEMBLY_MODULE_TYPE_ASYNC
} = require("../module/ModuleTypeConstants");
const { compareModulesByFullName } = require("../util/comparators");
const createHooksRegistry = require("../util/createHooksRegistry");
const implicitTypeLoaderFallback = require("../util/implicitTypeLoaderFallback");
const lazyModule = require("../util/lazyModule");
const preloadModuleType = require("../util/preloadModuleType");
const AsyncWasmModule = require("./AsyncWasmModule");

/** @import { Source } from "webpack-sources" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import CodeGenerationResults from "../module/CodeGenerationResults.js" */
/** @import Compiler from "../Compiler.js" */
/** @import DependencyTemplates from "../template/DependencyTemplates.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import WebpackError from "../errors/WebpackError.js" */

const getAsyncWebAssemblyGenerator = lazyModule(() =>
	require("./AsyncWebAssemblyGenerator")
);
const getAsyncWebAssemblyJavascriptGenerator = lazyModule(() =>
	require("./AsyncWebAssemblyJavascriptGenerator")
);
const getAsyncWebAssemblyParser = lazyModule(() =>
	require("./AsyncWebAssemblyParser")
);

/**
 * Defines the web assembly render context type used by this module.
 * @typedef {object} WebAssemblyRenderContext
 * @property {Chunk} chunk the chunk
 * @property {DependencyTemplates} dependencyTemplates the dependency templates
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 */

/**
 * Defines the compilation hooks type used by this module.
 * @typedef {object} CompilationHooks
 * @property {SyncWaterfallHook<[Source, Module, WebAssemblyRenderContext]>} renderModuleContent
 */

/**
 * Defines the async web assembly modules plugin options type used by this module.
 * @typedef {object} AsyncWebAssemblyModulesPluginOptions
 * @property {boolean=} mangleImports mangle imports
 */

const PLUGIN_NAME = "AsyncWebAssemblyModulesPlugin";

class AsyncWebAssemblyModulesPlugin {
	/**
	 * Creates an instance of AsyncWebAssemblyModulesPlugin.
	 * @param {AsyncWebAssemblyModulesPluginOptions} options options
	 */
	constructor(options) {
		/** @type {AsyncWebAssemblyModulesPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		// `"auto"` marks implicit enablement, the one case where loaders win over
		// the built-in type - see `applyExperimentsDefaults`.
		// TODO in the next major release: asyncWebAssembly defaults to `true`, drop this implicit-only fallback.
		const implicitlyEnabled =
			compiler.options.experiments.asyncWebAssembly === "auto";
		// A binary's name may carry the compilation hash, which the analyzable call site
		// leaves as a stand-in - so whatever the chunk loading is, the pass that fills it
		// in has to be there. Applying it twice is a no-op.
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				if (implicitlyEnabled) {
					implicitTypeLoaderFallback(
						normalModuleFactory,
						PLUGIN_NAME,
						/\.wasm$/i,
						WEBASSEMBLY_MODULE_TYPE_ASYNC
					);
				}
				const hooks =
					AsyncWebAssemblyModulesPlugin.getCompilationHooks(compilation);
				compilation.dependencyFactories.set(
					WebAssemblyImportDependency,
					normalModuleFactory
				);

				preloadModuleType(normalModuleFactory, PLUGIN_NAME, [
					[
						WEBASSEMBLY_MODULE_TYPE_ASYNC,
						[
							getAsyncWebAssemblyParser,
							getAsyncWebAssemblyJavascriptGenerator,
							getAsyncWebAssemblyGenerator
						]
					]
				]);

				normalModuleFactory.hooks.createModuleClass
					.for(WEBASSEMBLY_MODULE_TYPE_ASYNC)
					.tap(
						PLUGIN_NAME,
						(createData, resolveData) =>
							new AsyncWasmModule({
								...createData,
								phase: resolveData.phase
							})
					);

				normalModuleFactory.hooks.createParser
					.for(WEBASSEMBLY_MODULE_TYPE_ASYNC)
					.tap(PLUGIN_NAME, () => {
						const AsyncWebAssemblyParser = getAsyncWebAssemblyParser.loaded();

						return new AsyncWebAssemblyParser();
					});
				normalModuleFactory.hooks.createGenerator
					.for(WEBASSEMBLY_MODULE_TYPE_ASYNC)
					.tap(PLUGIN_NAME, () => {
						const AsyncWebAssemblyJavascriptGenerator =
							getAsyncWebAssemblyJavascriptGenerator.loaded();
						const AsyncWebAssemblyGenerator =
							getAsyncWebAssemblyGenerator.loaded();

						return Generator.byType({
							javascript: new AsyncWebAssemblyJavascriptGenerator(),
							webassembly: new AsyncWebAssemblyGenerator(this.options)
						});
					});

				compilation.hooks.renderManifest.tap(PLUGIN_NAME, (result, options) => {
					const { moduleGraph, chunkGraph, runtimeTemplate } = compilation;
					const {
						chunk,
						outputOptions,
						dependencyTemplates,
						codeGenerationResults
					} = options;

					// Ordering sorts every module of the chunk, so check first that
					// one is an async wasm module; most chunks hold none.
					let hasAsyncWasm = false;
					for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
						if (module.type === WEBASSEMBLY_MODULE_TYPE_ASYNC) {
							hasAsyncWasm = true;
							break;
						}
					}
					if (!hasAsyncWasm) return result;

					for (const module of chunkGraph.getOrderedChunkModulesIterable(
						chunk,
						compareModulesByFullName(compiler)
					)) {
						if (module.type === WEBASSEMBLY_MODULE_TYPE_ASYNC) {
							const filenameTemplate = outputOptions.webassemblyModuleFilename;
							const hash = chunkGraph.getModuleHash(module, chunk.runtime);

							result.push({
								render: () =>
									this.renderModule(
										module,
										{
											chunk,
											dependencyTemplates,
											runtimeTemplate,
											moduleGraph,
											chunkGraph,
											codeGenerationResults
										},
										hooks
									),
								filenameTemplate,
								pathOptions: {
									module,
									runtime: chunk.runtime,
									chunkGraph
								},
								auxiliary: true,
								// the hash may differ by runtime, and each is its own file
								identifier: `webassemblyAsyncModule${chunkGraph.getModuleId(
									module
								)}|${hash}`,
								hash
							});
						}
					}

					return result;
				});
			}
		);
	}

	/**
	 * Renders the newly generated source from rendering.
	 * @param {Module} module the rendered module
	 * @param {WebAssemblyRenderContext} renderContext options object
	 * @param {CompilationHooks} hooks hooks
	 * @returns {Source} the newly generated source from rendering
	 */
	renderModule(module, renderContext, hooks) {
		const { codeGenerationResults, chunk } = renderContext;
		try {
			const moduleSource = codeGenerationResults.getSource(
				module,
				chunk.runtime,
				"webassembly"
			);
			return tryRunOrWebpackError(
				() =>
					hooks.renderModuleContent.call(moduleSource, module, renderContext),
				"AsyncWebAssemblyModulesPlugin.getCompilationHooks().renderModuleContent"
			);
		} catch (err) {
			/** @type {WebpackError} */ (err).module = module;
			throw err;
		}
	}
}

AsyncWebAssemblyModulesPlugin.getCompilationHooks = createHooksRegistry(
	() =>
		/** @type {CompilationHooks} */ ({
			renderModuleContent: new SyncWaterfallHook([
				"source",
				"module",
				"renderContext"
			])
		})
);

module.exports = AsyncWebAssemblyModulesPlugin;
