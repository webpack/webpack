/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const CssModulesPlugin = require("../css/CssModulesPlugin");
const RuntimeRequirementsDependency = require("../dependencies/core/RuntimeRequirementsDependency");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const {
	getPresentKinds,
	usesFullHashDigest
} = require("../template/TemplatedPathPlugin");
const StringXor = require("../util/StringXor");
const lazyModule = require("../util/lazyModule");
const RuntimeGlobals = require("./RuntimeGlobals");

/** @import { ChunkLoading } from "../../declarations/WebpackOptions.js" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import { RuntimeRequirements } from "../module/Module.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { ScriptLoader } from "./LoadScriptRuntimeModule.js" */
/** @import RuntimeModule from "./RuntimeModule.js" */

// Each runtime module below is loaded by `_attachPendingRuntimeModules`, so only
// the builds that emit one pay for it - most reach ~10 of these 30.
const getCssServerStylesRuntimeModule = lazyModule(() =>
	require("../css/CssServerStylesRuntimeModule")
);
const getAsyncModuleGeneratorRuntimeModule = lazyModule(() =>
	require("./AsyncModuleGeneratorRuntimeModule")
);
const getAsyncModuleRuntimeModule = lazyModule(() =>
	require("./AsyncModuleRuntimeModule")
);
const getAutoPublicPathRuntimeModule = lazyModule(() =>
	require("./AutoPublicPathRuntimeModule")
);
const getBaseUriRuntimeModule = lazyModule(() =>
	require("./BaseUriRuntimeModule")
);
const getCompatGetDefaultExportRuntimeModule = lazyModule(() =>
	require("./CompatGetDefaultExportRuntimeModule")
);
const getCompatRuntimeModule = lazyModule(() =>
	require("./CompatRuntimeModule")
);
const getConcatenationWrapRuntimeModule = lazyModule(() =>
	require("./ConcatenationWrapRuntimeModule")
);
const getConstructRequireRuntimeModule = lazyModule(() =>
	require("./ConstructRequireRuntimeModule")
);
const getCreateFakeNamespaceObjectRuntimeModule = lazyModule(() =>
	require("./CreateFakeNamespaceObjectRuntimeModule")
);
const getCreateScriptRuntimeModule = lazyModule(() =>
	require("./CreateScriptRuntimeModule")
);
const getCreateScriptUrlRuntimeModule = lazyModule(() =>
	require("./CreateScriptUrlRuntimeModule")
);
const getDefinePropertyGettersRuntimeModule = lazyModule(() =>
	require("./DefinePropertyGettersRuntimeModule")
);
const getEnsureChunkRuntimeModule = lazyModule(() =>
	require("./EnsureChunkRuntimeModule")
);
const getGetChunkFilenameRuntimeModule = lazyModule(() =>
	require("./GetChunkFilenameRuntimeModule")
);
const getGetMainFilenameRuntimeModule = lazyModule(() =>
	require("./GetMainFilenameRuntimeModule")
);
const getGetTrustedTypesPolicyRuntimeModule = lazyModule(() =>
	require("./GetTrustedTypesPolicyRuntimeModule")
);
const getGetWorkletBootstrapRuntimeModule = lazyModule(() =>
	require("./GetWorkletBootstrapRuntimeModule")
);
const getGlobalRuntimeModule = lazyModule(() =>
	require("./GlobalRuntimeModule")
);
const getSpecNamespaceObjectRuntimeModule = lazyModule(() =>
	require("./SpecNamespaceObjectRuntimeModule")
);
const getHasOwnPropertyRuntimeModule = lazyModule(() =>
	require("./HasOwnPropertyRuntimeModule")
);
const getLoadScriptRuntimeModule = lazyModule(() =>
	require("./LoadScriptRuntimeModule")
);
const getMakeDeferredNamespaceObjectRuntimeModule = lazyModule(
	() =>
		require("./MakeDeferredNamespaceObjectRuntime")
			.MakeDeferredNamespaceObjectRuntimeModule
);
const getMakeOptimizedDeferredNamespaceObjectRuntimeModule = lazyModule(
	() =>
		require("./MakeDeferredNamespaceObjectRuntime")
			.MakeOptimizedDeferredNamespaceObjectRuntimeModule
);
const getMakeNamespaceObjectRuntimeModule = lazyModule(() =>
	require("./MakeNamespaceObjectRuntimeModule")
);
const getNonceRuntimeModule = lazyModule(() => require("./NonceRuntimeModule"));
const getOnChunksLoadedRuntimeModule = lazyModule(() =>
	require("./OnChunksLoadedRuntimeModule")
);
const getPublicPathRuntimeModule = lazyModule(() =>
	require("./PublicPathRuntimeModule")
);
const getRelativeUrlRuntimeModule = lazyModule(() =>
	require("./RelativeUrlRuntimeModule")
);
const getRuntimeIdRuntimeModule = lazyModule(() =>
	require("./RuntimeIdRuntimeModule")
);
const getSetAnonymousDefaultNameRuntimeModule = lazyModule(() =>
	require("./SetAnonymousDefaultNameRuntimeModule")
);
const getSystemContextRuntimeModule = lazyModule(() =>
	require("./SystemContextRuntimeModule")
);
const getToBinaryRuntimeModule = lazyModule(() =>
	require("./ToBinaryRuntimeModule")
);
const getWorkerRuntimeModule = lazyModule(() =>
	require("./WorkerRuntimeModule")
);
const getShareRuntimeModule = lazyModule(() =>
	require("../sharing/ShareRuntimeModule")
);

const GLOBALS_ON_REQUIRE = [
	RuntimeGlobals.chunkName,
	RuntimeGlobals.runtimeId,
	RuntimeGlobals.compatGetDefaultExport,
	RuntimeGlobals.createFakeNamespaceObject,
	RuntimeGlobals.createScript,
	RuntimeGlobals.createScriptUrl,
	RuntimeGlobals.getTrustedTypesPolicy,
	RuntimeGlobals.definePropertyGetters,
	RuntimeGlobals.ensureChunk,
	RuntimeGlobals.entryModuleId,
	RuntimeGlobals.cssInjectStyle,
	RuntimeGlobals.getCssServerStyles,
	RuntimeGlobals.getFullHash,
	RuntimeGlobals.global,
	RuntimeGlobals.makeNamespaceObject,
	RuntimeGlobals.moduleCache,
	RuntimeGlobals.moduleFactories,
	RuntimeGlobals.moduleFactoriesAddOnly,
	RuntimeGlobals.interceptModuleExecution,
	RuntimeGlobals.publicPath,
	RuntimeGlobals.baseURI,
	RuntimeGlobals.prefetchAsset,
	RuntimeGlobals.preloadAsset,
	RuntimeGlobals.relativeUrl,
	// TODO in the next major release: rename to nonce, because we use it for CSS too
	RuntimeGlobals.scriptNonce,
	RuntimeGlobals.uncaughtErrorHandler,
	RuntimeGlobals.asyncModule,
	RuntimeGlobals.asyncModuleGenerator,
	RuntimeGlobals.wasmInstances,
	RuntimeGlobals.instantiateWasm,
	RuntimeGlobals.shareScopeMap,
	RuntimeGlobals.initializeSharing,
	RuntimeGlobals.loadScript,
	RuntimeGlobals.setAnonymousDefaultName,
	RuntimeGlobals.systemContext,
	RuntimeGlobals.onChunksLoaded,
	RuntimeGlobals.makeOptimizedDeferredNamespaceObject,
	RuntimeGlobals.makeDeferredNamespaceObject,
	RuntimeGlobals.concatenationWrap,
	RuntimeGlobals.constructRequire
];

const MODULE_DEPENDENCIES = {
	[RuntimeGlobals.moduleLoaded]: [RuntimeGlobals.module],
	[RuntimeGlobals.moduleId]: [RuntimeGlobals.module]
};

const TREE_DEPENDENCIES = {
	[RuntimeGlobals.asyncModuleExportSymbol]: [RuntimeGlobals.asyncModule],
	[RuntimeGlobals.definePropertyGetters]: [RuntimeGlobals.hasOwnProperty],
	[RuntimeGlobals.compatGetDefaultExport]: [
		RuntimeGlobals.definePropertyGetters
	],
	[RuntimeGlobals.createFakeNamespaceObject]: [
		RuntimeGlobals.definePropertyGetters,
		RuntimeGlobals.makeNamespaceObject,
		RuntimeGlobals.require
	],
	[RuntimeGlobals.deferredModuleAsyncTransitiveDependencies]: [
		RuntimeGlobals.asyncModule
	],
	[RuntimeGlobals.makeOptimizedDeferredNamespaceObject]: [
		RuntimeGlobals.require
	],
	[RuntimeGlobals.makeDeferredNamespaceObject]: [
		RuntimeGlobals.createFakeNamespaceObject,
		RuntimeGlobals.require
	],
	[RuntimeGlobals.initializeSharing]: [RuntimeGlobals.shareScopeMap],
	[RuntimeGlobals.shareScopeMap]: [RuntimeGlobals.hasOwnProperty],
	[RuntimeGlobals.constructRequire]: [RuntimeGlobals.require]
};

// Tree runtime requirements whose only effect is attaching a zero-arg runtime
// module to the chunk. Conditional / argument-taking ones stay as explicit taps.
/** @type {[string, () => Promise<new () => RuntimeModule>][]} */
const SIMPLE_TREE_RUNTIME_MODULES = [
	[RuntimeGlobals.makeNamespaceObject, getMakeNamespaceObjectRuntimeModule],
	[
		RuntimeGlobals.createFakeNamespaceObject,
		getCreateFakeNamespaceObjectRuntimeModule
	],
	[RuntimeGlobals.hasOwnProperty, getHasOwnPropertyRuntimeModule],
	[RuntimeGlobals.specNamespaceObject, getSpecNamespaceObjectRuntimeModule],
	[
		RuntimeGlobals.compatGetDefaultExport,
		getCompatGetDefaultExportRuntimeModule
	],
	[RuntimeGlobals.concatenationWrap, getConcatenationWrapRuntimeModule],
	[RuntimeGlobals.constructRequire, getConstructRequireRuntimeModule],
	[
		RuntimeGlobals.setAnonymousDefaultName,
		getSetAnonymousDefaultNameRuntimeModule
	],
	[RuntimeGlobals.runtimeId, getRuntimeIdRuntimeModule],
	[RuntimeGlobals.global, getGlobalRuntimeModule],
	[RuntimeGlobals.shareScopeMap, getShareRuntimeModule],
	[RuntimeGlobals.relativeUrl, getRelativeUrlRuntimeModule],
	[RuntimeGlobals.worker, getWorkerRuntimeModule],
	[RuntimeGlobals.scriptNonce, getNonceRuntimeModule],
	[RuntimeGlobals.toBinary, getToBinaryRuntimeModule]
];

/**
 * @param {string} template path template
 * @returns {boolean} true when it references the compilation `[fullhash]`/`[hash]`
 */
const usesFullHash = (template) => {
	const kinds = getPresentKinds(template);
	return kinds.has("fullhash") || kinds.has("hash");
};

/**
 * Whether a chunk belongs to a worker entry, which names it with `output.workerChunkFilename`.
 * @param {Chunk} chunk the chunk
 * @returns {boolean} true when the chunk is a worker entry's
 */
const isWorkerEntryChunk = (chunk) => {
	const entryOptions = chunk.getEntryOptions();
	return entryOptions !== undefined && Boolean(entryOptions.worker);
};

/**
 * Whether the chunk filename helper of a runtime chunk names a worker entry's chunk:
 * an async worker entrypoint, or a chunk of a worker entry it loads on demand or at startup.
 * @param {Chunk} chunk the runtime chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {boolean} true when a chunk it names is a worker entry's
 */
const namesWorkerChunk = (chunk, chunkGraph) => {
	for (const entrypoint of chunk.getAllReferencedAsyncEntrypoints()) {
		if (entrypoint.options.worker) return true;
	}
	for (const asyncChunk of chunk.getAllAsyncChunks()) {
		if (isWorkerEntryChunk(asyncChunk)) return true;
	}
	for (const dependent of chunkGraph.getRuntimeChunkDependentChunksIterable(
		chunk
	)) {
		if (isWorkerEntryChunk(dependent)) return true;
	}
	return false;
};

const PLUGIN_NAME = "RuntimePlugin";

class RuntimePlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the Compiler
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const globalChunkLoading = compilation.options.output.chunkLoading;
			/**
			 * Resolves the chunk loading of the chunk's entry, falling back to the global one.
			 * @param {Chunk} chunk chunk
			 * @returns {ChunkLoading} chunk loading of the chunk
			 */
			const getChunkLoadingForChunk = (chunk) => {
				const options = chunk.getEntryOptions();
				return options && options.chunkLoading !== undefined
					? options.chunkLoading
					: globalChunkLoading;
			};
			/**
			 * Checks whether this runtime plugin is chunk loading disabled for chunk.
			 * @param {Chunk} chunk chunk
			 * @returns {boolean} true, when chunk loading is disabled for the chunk
			 */
			const isChunkLoadingDisabledForChunk = (chunk) =>
				getChunkLoadingForChunk(chunk) === false;
			compilation.dependencyTemplates.set(
				RuntimeRequirementsDependency,
				new RuntimeRequirementsDependency.Template()
			);
			for (const req of GLOBALS_ON_REQUIRE) {
				compilation.hooks.runtimeRequirementInModule
					.for(req)
					.tap(PLUGIN_NAME, (module, set) => {
						set.add(RuntimeGlobals.requireScope);
					});
				compilation.hooks.runtimeRequirementInTree
					.for(req)
					.tap(PLUGIN_NAME, (module, set) => {
						set.add(RuntimeGlobals.requireScope);
					});
			}
			for (const req of Object.keys(TREE_DEPENDENCIES)) {
				const deps =
					TREE_DEPENDENCIES[
						/** @type {keyof typeof TREE_DEPENDENCIES} */ (req)
					];
				compilation.hooks.runtimeRequirementInTree
					.for(req)
					.tap(PLUGIN_NAME, (chunk, set) => {
						for (const dep of deps) set.add(dep);
					});
			}
			for (const req of Object.keys(MODULE_DEPENDENCIES)) {
				const deps =
					MODULE_DEPENDENCIES[
						/** @type {keyof typeof MODULE_DEPENDENCIES} */ (req)
					];
				compilation.hooks.runtimeRequirementInModule
					.for(req)
					.tap(PLUGIN_NAME, (chunk, set) => {
						for (const dep of deps) set.add(dep);
					});
			}
			for (const [
				runtimeGlobal,
				getRuntimeModule
			] of SIMPLE_TREE_RUNTIME_MODULES) {
				compilation.hooks.runtimeRequirementInTree
					.for(runtimeGlobal)
					.tap(PLUGIN_NAME, (chunk) => {
						compilation.addLazyRuntimeModule(
							chunk,
							getRuntimeModule,
							(Ctor) => new Ctor()
						);
						return true;
					});
			}
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.onChunksLoaded)
				.tap(PLUGIN_NAME, (chunk, runtimeRequirement) => {
					compilation.addLazyRuntimeModule(
						chunk,
						getOnChunksLoadedRuntimeModule,
						(Ctor) => new Ctor(runtimeRequirement)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.definePropertyGetters)
				.tap(PLUGIN_NAME, (chunk, runtimeRequirement) => {
					compilation.addLazyRuntimeModule(
						chunk,
						getDefinePropertyGettersRuntimeModule,
						(Ctor) => new Ctor(runtimeRequirement)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.makeOptimizedDeferredNamespaceObject)
				.tap(PLUGIN_NAME, (chunk, runtimeRequirement) => {
					const asyncModule = runtimeRequirement.has(
						RuntimeGlobals.asyncModule
					);
					compilation.addLazyRuntimeModule(
						chunk,
						getMakeOptimizedDeferredNamespaceObjectRuntimeModule,
						(Ctor) => new Ctor(asyncModule)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.makeDeferredNamespaceObject)
				.tap(PLUGIN_NAME, (chunk, runtimeRequirement) => {
					const asyncModule = runtimeRequirement.has(
						RuntimeGlobals.asyncModule
					);
					const sealed = runtimeRequirement.has(
						RuntimeGlobals.hasSealedDeferredNamespace
					);
					// An unmarked build keeps both shapes, so a call site that
					// predates the markers still gets the permissive runtime.
					const synthesized =
						!sealed ||
						runtimeRequirement.has(
							RuntimeGlobals.hasSynthesizedDeferredNamespace
						);
					compilation.addLazyRuntimeModule(
						chunk,
						getMakeDeferredNamespaceObjectRuntimeModule,
						(Ctor) => new Ctor(asyncModule, sealed, synthesized)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.publicPath)
				.tap(PLUGIN_NAME, (chunk, set) => {
					const outputOptions = compilation.options.output;
					const { publicPath: globalPublicPath } = outputOptions;
					const entryOptions = chunk.getEntryOptions();
					const publicPath =
						entryOptions && entryOptions.publicPath !== undefined
							? entryOptions.publicPath
							: globalPublicPath;

					if (publicPath === "auto") {
						compilation.addLazyRuntimeModule(
							chunk,
							getAutoPublicPathRuntimeModule,
							(Ctor) => new Ctor()
						);
					} else {
						const fullHash =
							typeof publicPath !== "string" || usesFullHash(publicPath);

						compilation.addLazyRuntimeModule(
							chunk,
							getPublicPathRuntimeModule,
							(Ctor) => {
								const module = new Ctor(publicPath);
								if (fullHash) module.fullHash = true;
								return module;
							}
						);
					}
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.asyncModule)
				.tap(PLUGIN_NAME, (chunk) => {
					const experiments = compilation.options.experiments;
					compilation.addLazyRuntimeModule(
						chunk,
						getAsyncModuleRuntimeModule,
						(Ctor) =>
							new Ctor(
								experiments.deferImport,
								compilation.options.output.strictModuleErrorHandling
							)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.asyncModuleGenerator)
				.tap(PLUGIN_NAME, (chunk, set) => {
					set.add(RuntimeGlobals.asyncModule);
					compilation.addLazyRuntimeModule(
						chunk,
						getAsyncModuleGeneratorRuntimeModule,
						(Ctor) => new Ctor()
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.systemContext)
				.tap(PLUGIN_NAME, (chunk) => {
					const entryOptions = chunk.getEntryOptions();
					const library =
						entryOptions && entryOptions.library !== undefined
							? entryOptions.library
							: compilation.options.output.library;

					if (library && library.type === "system") {
						compilation.addLazyRuntimeModule(
							chunk,
							getSystemContextRuntimeModule,
							(Ctor) => new Ctor()
						);
					}
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getChunkScriptFilename)
				.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
					// A worker entry's chunk is named by `workerChunkFilename`, which the
					// template below reads, so a hash only that one spells is needed here
					// too, but only when this runtime names a worker entry's chunk.
					const { chunkFilename, workerChunkFilename } =
						compilation.options.output;
					const workerTemplate =
						typeof workerChunkFilename === "string" &&
						usesFullHash(workerChunkFilename) &&
						namesWorkerChunk(chunk, chunkGraph)
							? workerChunkFilename
							: undefined;
					if (
						(typeof chunkFilename === "string" &&
							usesFullHash(chunkFilename)) ||
						workerTemplate !== undefined
					) {
						set.add(RuntimeGlobals.getFullHash);
					}
					const hmr = set.has(RuntimeGlobals.hmrDownloadUpdateHandlers);
					const fullHashDigest =
						(typeof chunkFilename === "string" &&
							usesFullHashDigest(chunkFilename)) ||
						(workerTemplate !== undefined &&
							usesFullHashDigest(workerTemplate));
					compilation.addLazyRuntimeModule(
						chunk,
						getGetChunkFilenameRuntimeModule,
						(Ctor) =>
							new Ctor(
								"javascript",
								"javascript",
								RuntimeGlobals.getChunkScriptFilename,
								(/** @type {Chunk} */ chunk) =>
									JavascriptModulesPlugin.chunkHasJs(chunk, chunkGraph) &&
									JavascriptModulesPlugin.getChunkFilenameTemplate(
										chunk,
										compilation.options.output
									),
								hmr,
								fullHashDigest
							)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getWorkletBootstrap)
				.tap(PLUGIN_NAME, (chunk, set) => {
					set.add(RuntimeGlobals.baseURI);
					compilation.addLazyRuntimeModule(
						chunk,
						getGetWorkletBootstrapRuntimeModule,
						(Ctor) => new Ctor()
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getChunkCssFilename)
				.tap(PLUGIN_NAME, (chunk, set, { chunkGraph }) => {
					if (
						typeof compilation.options.output.cssChunkFilename === "string" &&
						usesFullHash(compilation.options.output.cssChunkFilename)
					) {
						set.add(RuntimeGlobals.getFullHash);
					}
					const hmr = set.has(RuntimeGlobals.hmrDownloadUpdateHandlers);
					const fullHashDigest =
						typeof compilation.options.output.cssChunkFilename === "string" &&
						usesFullHashDigest(compilation.options.output.cssChunkFilename);
					compilation.addLazyRuntimeModule(
						chunk,
						getGetChunkFilenameRuntimeModule,
						(Ctor) =>
							new Ctor(
								"css",
								"css",
								RuntimeGlobals.getChunkCssFilename,
								(/** @type {Chunk} */ chunk) => {
									const cssModulePlugin = CssModulesPlugin;

									return (
										cssModulePlugin.chunkHasCss(chunk, chunkGraph) &&
										cssModulePlugin.getChunkFilenameTemplate(
											chunk,
											compilation.options.output
										)
									);
								},
								hmr,
								fullHashDigest
							)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getChunkUpdateScriptFilename)
				.tap(PLUGIN_NAME, (chunk, set) => {
					if (usesFullHash(compilation.options.output.hotUpdateChunkFilename)) {
						set.add(RuntimeGlobals.getFullHash);
					}
					const fullHashDigest =
						typeof compilation.options.output.hotUpdateChunkFilename ===
							"string" &&
						usesFullHashDigest(
							compilation.options.output.hotUpdateChunkFilename
						);
					compilation.addLazyRuntimeModule(
						chunk,
						getGetChunkFilenameRuntimeModule,
						(Ctor) =>
							new Ctor(
								"javascript",
								"javascript update",
								RuntimeGlobals.getChunkUpdateScriptFilename,
								(/** @type {Chunk} */ _chunk) =>
									compilation.options.output.hotUpdateChunkFilename,
								true,
								fullHashDigest
							)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getCssServerStyles)
				.tap(PLUGIN_NAME, (chunk, set) => {
					// The registry lives on the global, reached via the polyfill when
					// the target has no `globalThis`.
					if (!compilation.options.output.environment.globalThis) {
						set.add(RuntimeGlobals.global);
					}
					compilation.addLazyRuntimeModule(
						chunk,
						getCssServerStylesRuntimeModule,
						(Ctor) => new Ctor()
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getUpdateManifestFilename)
				.tap(PLUGIN_NAME, (chunk, set) => {
					if (usesFullHash(compilation.options.output.hotUpdateMainFilename)) {
						set.add(RuntimeGlobals.getFullHash);
					}
					compilation.addLazyRuntimeModule(
						chunk,
						getGetMainFilenameRuntimeModule,
						(Ctor) =>
							new Ctor(
								"update manifest",
								RuntimeGlobals.getUpdateManifestFilename,
								compilation.options.output.hotUpdateMainFilename
							)
					);
					return true;
				});
			/** @type {WeakSet<Chunk>} */
			const ensureChunkModuleAdded = new WeakSet();
			/**
			 * The module carries the handler map as well as `ensureChunk`, and an
			 * analyzable `import()` needs the map without the function around it.
			 * @param {Chunk} chunk the chunk
			 * @param {RuntimeRequirements} set the tree's requirements, filled in place
			 */
			const addEnsureChunkRuntimeModule = (chunk, set) => {
				if (ensureChunkModuleAdded.has(chunk)) return;
				ensureChunkModuleAdded.add(chunk);
				compilation.addLazyRuntimeModule(
					chunk,
					getEnsureChunkRuntimeModule,
					(Ctor) => new Ctor(set)
				);
			};
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.ensureChunk)
				.tap(PLUGIN_NAME, (chunk, set) => {
					const hasAsyncChunks = chunk.hasAsyncChunks();
					if (hasAsyncChunks) {
						set.add(RuntimeGlobals.ensureChunkHandlers);
					}
					addEnsureChunkRuntimeModule(chunk, set);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.ensureChunkHandlers)
				.tap(PLUGIN_NAME, (chunk, set) => {
					// No bail: every other plugin attaching a handler taps this same key.
					addEnsureChunkRuntimeModule(chunk, set);
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.ensureChunkIncludeEntries)
				.tap(PLUGIN_NAME, (chunk, set) => {
					set.add(RuntimeGlobals.ensureChunkHandlers);
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.loadScript)
				.tap(PLUGIN_NAME, (chunk, set) => {
					const withCreateScriptUrl = Boolean(
						compilation.options.output.trustedTypes
					);
					if (withCreateScriptUrl) {
						set.add(RuntimeGlobals.createScriptUrl);
					}
					const withFetchPriority = set.has(RuntimeGlobals.hasFetchPriority);
					const entryOptions = chunk.getEntryOptions();
					const importScripts =
						getChunkLoadingForChunk(chunk) === "import-scripts" ||
						Boolean(entryOptions && entryOptions.classicWorker);
					// a worker has no `document`; one importing its chunks as modules
					// can't call `importScripts` either, so it gets a clear error
					/** @type {ScriptLoader} */
					const loader = importScripts
						? "import-scripts"
						: entryOptions && entryOptions.worker
							? "unavailable"
							: "script";
					compilation.addLazyRuntimeModule(
						chunk,
						getLoadScriptRuntimeModule,
						(Ctor) => new Ctor(withCreateScriptUrl, withFetchPriority, loader)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.createScript)
				.tap(PLUGIN_NAME, (chunk, set) => {
					if (compilation.options.output.trustedTypes) {
						set.add(RuntimeGlobals.getTrustedTypesPolicy);
					}
					compilation.addLazyRuntimeModule(
						chunk,
						getCreateScriptRuntimeModule,
						(Ctor) => new Ctor()
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.createScriptUrl)
				.tap(PLUGIN_NAME, (chunk, set) => {
					if (compilation.options.output.trustedTypes) {
						set.add(RuntimeGlobals.getTrustedTypesPolicy);
					}
					compilation.addLazyRuntimeModule(
						chunk,
						getCreateScriptUrlRuntimeModule,
						(Ctor) => new Ctor()
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.getTrustedTypesPolicy)
				.tap(PLUGIN_NAME, (chunk, set) => {
					compilation.addLazyRuntimeModule(
						chunk,
						getGetTrustedTypesPolicyRuntimeModule,
						(Ctor) => new Ctor(set)
					);
					return true;
				});
			compilation.hooks.runtimeRequirementInTree
				.for(RuntimeGlobals.baseURI)
				.tap(PLUGIN_NAME, (chunk) => {
					if (isChunkLoadingDisabledForChunk(chunk)) {
						compilation.addLazyRuntimeModule(
							chunk,
							getBaseUriRuntimeModule,
							(Ctor) => new Ctor()
						);
						return true;
					}
				});
			// TODO in the next major release: remove CompatRuntimeModule
			compilation.hooks.additionalTreeRuntimeRequirements.tap(
				PLUGIN_NAME,
				(chunk, _set) => {
					const { mainTemplate } = compilation;
					if (
						mainTemplate.hooks.bootstrap.isUsed() ||
						mainTemplate.hooks.localVars.isUsed() ||
						mainTemplate.hooks.requireEnsure.isUsed() ||
						mainTemplate.hooks.requireExtensions.isUsed()
					) {
						compilation.addLazyRuntimeModule(
							chunk,
							getCompatRuntimeModule,
							(Ctor) => new Ctor()
						);
					}
				}
			);
			JavascriptModulesPlugin.getCompilationHooks(compilation).chunkHash.tap(
				PLUGIN_NAME,
				(chunk, hash, { chunkGraph }) => {
					const xor = new StringXor();
					for (const m of chunkGraph.getChunkRuntimeModulesIterable(chunk)) {
						xor.add(chunkGraph.getModuleHash(m, chunk.runtime));
					}
					xor.updateHash(hash);
				}
			);
		});
	}
}

module.exports = RuntimePlugin;
