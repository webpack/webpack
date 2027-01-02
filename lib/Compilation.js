/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	AsyncParallelHook,
	AsyncSeriesBailHook,
	AsyncSeriesHook,
	AsyncSeriesWaterfallHook,
	HookMap,
	SyncBailHook,
	SyncHook,
	SyncWaterfallHook
} = require("tapable");
const { CachedSource } = require("webpack-sources");
const { getAsyncCycleKey } = require("./async-modules/AsyncModuleHelpers");
const { MultiItemCache } = require("./cache/CacheFacade");
const ErrorHelpers = require("./errors/ErrorHelpers");
const {
	makeWebpackError,
	tryRunOrWebpackError
} = require("./errors/HookWebpackError");
const WebpackError = require("./errors/WebpackError");
const FileSystemInfo = require("./fs/FileSystemInfo");
const Chunk = require("./graph/Chunk");
const ChunkGraph = require("./graph/ChunkGraph");
const ChunkGroup = require("./graph/ChunkGroup");
const Dependency = require("./graph/Dependency");
const Entrypoint = require("./graph/Entrypoint");
const { UsageState } = require("./graph/ExportsInfo");
const ModuleGraph = require("./graph/ModuleGraph");
const buildChunkGraph = require("./graph/buildChunkGraph");
const connectionActivity = require("./graph/connectionActivity");
const isDependencyKind = require("./graph/isDependencyKind");
const { LogType, Logger } = require("./logging/Logger");
const CodeGenerationResults = require("./module/CodeGenerationResults");
const Module = require("./module/Module");
const ModuleProfile = require("./module/ModuleProfile");
const { JAVASCRIPT_TYPE } = require("./module/ModuleSourceTypeConstants");
const LazyMake = require("./optimize/LazyMake");
const RuntimeGlobals = require("./runtime/RuntimeGlobals");
const Stats = require("./stats/Stats");
const ChunkTemplate = require("./template/ChunkTemplate");
const DependencyTemplates = require("./template/DependencyTemplates");
const MainTemplate = require("./template/MainTemplate");
const ModuleTemplate = require("./template/ModuleTemplate");
const RuntimeTemplate = require("./template/RuntimeTemplate");
const getRenderManifestEntryPathWithInfo = require("./template/getRenderManifestEntryPathWithInfo");
const { equals: arrayEquals } = require("./util/ArrayHelpers");
const AsyncQueue = require("./util/AsyncQueue");
const LazySet = require("./util/LazySet");
const { getOrInsert } = require("./util/MapHelpers");
const WeakTupleMap = require("./util/WeakTupleMap");
const asyncLib = require("./util/async");
const { replayOptimizationBailouts } = require("./util/buildDiagnostics");
const { cachedCleverMerge } = require("./util/cleverMerge");
const {
	compareErrors,
	compareIds,
	compareModulesByIdentifier,
	compareSelect,
	concatComparators
} = require("./util/comparators");
const createHash = require("./util/createHash");
const {
	arrayToSetDeprecation,
	createFakeHook,
	deprecate,
	soonFrozenObjectDeprecation
} = require("./util/deprecation");
const { toFilenameSafeName } = require("./util/identifier");
const memoize = require("./util/memoize");
const processAsyncTree = require("./util/processAsyncTree");
const {
	compareRuntime,
	getReferencedRuntime,
	getRuntimeKey
} = require("./util/runtime");
const { isSourceEqual } = require("./util/source");
const { getWatchTimeInfo } = require("./watch/WatchTimeInfo");

const getApiPlugin = memoize(() => require("./javascript/APIPlugin"));
const getModuleStoreError = memoize(() => require("./errors/ModuleStoreError"));
const getIncremental = memoize(() => require("./watch/Incremental"));
const getRuntimeEntryPlugin = memoize(() =>
	require("./entry/RuntimeEntryPlugin")
);
const getRemovedApiError = memoize(() => require("./errors/RemovedApiError"));
const getQueueStoppedError = memoize(() =>
	require("./errors/QueueStoppedError")
);
const getInvalidDependencyError = memoize(() =>
	require("./errors/InvalidDependencyError")
);
const getMissingDependencyFactoryError = memoize(() =>
	require("./errors/MissingDependencyFactoryError")
);
const getStatsFactory = memoize(() => require("./stats/StatsFactory"));
const getStatsPrinter = memoize(() => require("./stats/StatsPrinter"));

const getModuleRestoreError = memoize(() =>
	require("./errors/ModuleRestoreError")
);

const getModuleNotFoundError = memoize(() =>
	require("./errors/ModuleNotFoundError")
);

/** The hash of a module whose hashing failed; its error is in the build's errors. */
const FAILED_MODULE_HASH = "XXXXXX";

/**
 * The chunk graphs holding a module hash that failed, which a rebuild must not copy.
 * A module with a memory cache may replay one there, but is never copied.
 * @type {WeakSet<ChunkGraph>}
 */
const chunkGraphsWithFailedModuleHash = new WeakSet();

const getGenerator = memoize(() => require("./module/Generator"));
const getNormalModule = memoize(() => require("./module/NormalModule"));
const getRequestKeepingTaps = memoize(() =>
	require("./watch/requestKeepingTaps")
);
const getObjectMiddleware = memoize(() =>
	require("./serialization/ObjectMiddleware")
);

/**
 * Whether each dependency class, keyed by its prototype, is webpack's own, by the request it is serialized under.
 * @type {WeakMap<Dependency, boolean>}
 */
const builtInDependencyClasses = new WeakMap();

/**
 * Whether a dependency's hash reads nothing beyond its own fields, its module's graph hash and the reused seal.
 * A plugin's dependency may read anything, so only webpack's own classes qualify.
 * @param {Dependency} dependency the dependency
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true, when it hashes as in the previous build
 */
const isRepeatableDependencyHash = (dependency, moduleGraph) => {
	/** @type {Dependency} */
	const prototype = Object.getPrototypeOf(dependency);
	let builtIn = builtInDependencyClasses.get(prototype);
	if (builtIn === undefined) {
		try {
			const { request } = getObjectMiddleware().getSerializerFor(dependency);
			builtIn = request !== undefined && request.startsWith("webpack/lib/");
		} catch (_err) {
			builtIn = false;
		}
		builtInDependencyClasses.set(prototype, builtIn);
	}
	return (
		builtIn &&
		!Object.prototype.hasOwnProperty.call(dependency, "updateHash") &&
		// a URL's hash reads the target asset's public path and asset hooks
		!isDependencyKind(dependency, "url") &&
		!LazyMake.isLazy(moduleGraph, dependency)
	);
};

/**
 * Whether the dependencies of a block and of its nested blocks hash as in the previous build.
 * @param {DependenciesBlock} block the block
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true, when every dependency does
 */
const hasRepeatableDependencyHashes = (block, moduleGraph) => {
	for (const dependency of block.dependencies) {
		if (!isRepeatableDependencyHash(dependency, moduleGraph)) return false;
	}
	for (const child of block.blocks) {
		if (!hasRepeatableDependencyHashes(child, moduleGraph)) return false;
	}
	return true;
};

/**
 * The build of each module found to hash as in the previous build, which a rebuild replaces.
 * Only a plugin's `stillValidModule` tap changes a kept module, and reuse is off with one; a rewired module is not asked.
 * @type {WeakMap<Module, BuildInfo>}
 */
const repeatableModuleHashes = new WeakMap();

/**
 * Whether a module with an unchanged graph hash, under a reused seal, hashes as in the previous build.
 * It holds only webpack's own dependencies and a generator that adds nothing, and waits for no async cycle.
 * @param {Module} module the module
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true, when its previous hash still holds
 */
const isRepeatableModuleHash = (module, moduleGraph) => {
	// an async import hashes the members of its async cycle, which other builds change
	if (moduleGraph.isAsync(module)) return false;
	// a plugin may replace the hash of a kept module from any hook
	if (module.updateHash !== getNormalModule().prototype.updateHash) {
		return false;
	}
	const { buildInfo } = module;
	if (
		buildInfo !== undefined &&
		repeatableModuleHashes.get(module) === buildInfo
	) {
		return true;
	}
	if (!module.is("normal")) return false;
	const { generator, presentationalDependencies } = module;
	if (
		generator === undefined ||
		generator.updateHash !== getGenerator().prototype.updateHash ||
		generator.getTypesDependOnIncomingConnections() ||
		// a whole-graph cycle walk sets it, and its hash reads it
		(buildInfo !== undefined && buildInfo.isCircular !== undefined)
	) {
		return false;
	}
	if (presentationalDependencies !== undefined) {
		for (const dependency of presentationalDependencies) {
			if (!isRepeatableDependencyHash(dependency, moduleGraph)) return false;
		}
	}
	if (!hasRepeatableDependencyHashes(module, moduleGraph)) return false;
	if (buildInfo !== undefined) repeatableModuleHashes.set(module, buildInfo);
	return true;
};

const getModuleHashingError = memoize(() =>
	require("./errors/ModuleHashingError")
);

const getConflictingAssetsError = memoize(() =>
	require("./errors/ConflictingAssetsError")
);

const getConflictingEntryOptionError = memoize(() =>
	require("./errors/ConflictingEntryOptionError")
);

const getCircularChunkHashDependencyWarning = memoize(() =>
	require("./errors/CircularChunkHashDependencyWarning")
);

const getUnreadableChunkHashWarning = memoize(() =>
	require("./errors/UnreadableChunkHashWarning")
);

const getCircularRuntimeChunksWarning = memoize(() =>
	require("./errors/CircularRuntimeChunksWarning")
);

const getRenameAssetConflictError = memoize(() =>
	require("./errors/RenameAssetConflictError")
);

const getModuleExecutionError = memoize(() =>
	require("./errors/ModuleExecutionError")
);

const getConflictingChunkAssetsError = memoize(() =>
	require("./errors/ConflictingChunkAssetsError")
);

const getEntrypointDependOnRuntimeError = memoize(() =>
	require("./errors/EntrypointDependOnRuntimeError")
);

const getCircularDependOnError = memoize(() =>
	require("./errors/CircularDependOnError")
);

const getEntrypointAsRuntimeError = memoize(() =>
	require("./errors/EntrypointAsRuntimeError")
);

const getConflictingEntryRuntimeOptionsWarning = memoize(() =>
	require("./errors/ConflictingEntryRuntimeOptionsWarning")
);

const getModuleDependencyWarning = memoize(() =>
	require("./errors/ModuleDependencyWarning")
);

const getModuleDependencyError = memoize(() =>
	require("./errors/ModuleDependencyError")
);

const getCodeGenerationError = memoize(() =>
	require("./errors/CodeGenerationError")
);

const getChunkRenderError = memoize(() => require("./errors/ChunkRenderError"));

const getInvalidChunkNameWarning = memoize(() =>
	require("./errors/InvalidChunkNameWarning")
);

const getBuildCycleError = memoize(() => require("./errors/BuildCycleError"));

const { toError } = ErrorHelpers;

/**
 * Creates an empty memo cache for a module; `MemCache` types its reads by key, which a `WeakTupleMap` cannot.
 * @returns {MemCache} an empty memo cache
 */
const createMemCache = () => /** @type {MemCache} */ (new WeakTupleMap());

/**
 * Stores the stand-ins a module's code generation wrote beside its result, since
 * a module the cache restores is not generated again.
 * @param {CodeGenerationResult} result the result
 * @param {AnalyzableDemand | undefined} demand what its code wrote, if anything
 * @returns {CodeGenerationResult} the result, carrying it
 */
const withAnalyzableDemand = (result, demand) => {
	if (demand !== undefined) {
		/** @type {CodeGenerationResultData} */
		const data = result.data || new Map();
		data.set("analyzableDemand", demand);
		result.data = data;
	}
	return result;
};

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	OutputNormalized as OutputOptions,
 * 	HashFunction,
 * 	HashDigest,
 * 	HashDigestLength,
 * 	StatsOptions,
 * 	Plugins,
 * 	ResolveOptions
 * } from "../declarations/WebpackOptions.js"
 */
/**
 * @import {
 * 	WebpackOptionsNormalizedWithDefaults as WebpackOptions,
 * 	OutputNormalizedWithDefaults as OutputOptionsWithDefaults
 * } from "./config/defaults.js"
 */
/** @import AsyncDependenciesBlock from "./graph/AsyncDependenciesBlock.js" */
/** @import Cache from "./cache/Cache.js" */
/** @import { Args } from "./logging/Logger.js" */
/** @import CacheFacade from "./cache/CacheFacade.js" */
/** @import StatsFactory from "./stats/StatsFactory.js" */
/** @import StatsPrinter from "./stats/StatsPrinter.js" */
/** @import { ChunkName, ChunkId } from "./graph/Chunk.js" */
/** @import { AnalyzableDemand } from "./template/RuntimeTemplate.js" */
/** @import { ChunkGroupOptions } from "./graph/ChunkGroup.js" */
/**
 * @import Compiler, {
 * 	CompilationParams,
 * 	MemCache,
 * 	MemCacheKey,
 * 	WeakReferences,
 * 	ModuleMemCachesItem,
 * 	Records
 * } from "./Compiler.js"
 */
/** @import DependenciesBlock from "./graph/DependenciesBlock.js" */
/** @import { DependencyLocation, ReferencedExports } from "./graph/Dependency.js" */
/** @import Incremental from "./watch/Incremental.js" */
/** @import { EntryOptions } from "./graph/Entrypoint.js" */
/**
 * @import {
 * 	NameForCondition,
 * 	Built,
 * 	BuildInfo,
 * 	ValueCacheVersions,
 * 	RuntimeRequirements,
 * 	ReadOnlyRuntimeRequirements,
 * 	SourceTypes,
 * 	SourceType,
 * 	FactoryMeta,
 * 	CodeGenerationResult,
 * 	CodeGenerationResultData,
 * 	CodeGenerationContext,
 * 	ExportsType
 * } from "./module/Module.js"
 */
/**
 * @import NormalModule, {
 * 	NormalModuleCompilationHooks,
 * 	AnyLoaderContext,
 * 	ParserOptions,
 * 	GeneratorOptions,
 * 	NormalModuleBuildInfo
 * } from "./module/NormalModule.js"
 */
/**
 * @import ModuleFactory, {
 * 	ModuleFactoryCreateDataContextInfo,
 * 	ModuleFactoryResult
 * } from "./module/ModuleFactory.js"
 */
/** @import { ModuleId } from "./graph/ChunkGraph.js" */
/** @import ModuleGraphConnection, { ConnectionState } from "./graph/ModuleGraphConnection.js" */
/** @import { JavascriptModuleBuildMeta } from "./javascript/JavascriptModule.js" */
/** @import RequestShortener from "./util/RequestShortener.js" */
/** @import RuntimeModule from "./runtime/RuntimeModule.js" */
/**
 * @import {
 * 	RenderManifestEntry,
 * 	RenderManifestEntryTemplated,
 * 	RenderManifestOptions
 * } from "./template/Template.js"
 */

/**
 * One language's source embedded in another's output.
 * @typedef {object} EmbeddedSourceInfo
 * @property {SourceType} type the embedded source's type, e.g. `"css"` / `"html"`
 * @property {SourceType} hostType the type of the source it is embedded in, e.g. `"javascript"`
 * @property {Module} module the module being generated
 * @property {string=} as which of that language's productions this is, where more than one can be embedded - a `style=""` holds `"block-contents"`, an inline `<style>` an `"embedded-stylesheet"`, and an HTML fragment names the element it is the inner HTML of (`parser.html.as`). Absent where the language has only one
 */
/**
 * @import {
 * 	StatsAsset,
 * 	StatsError,
 * 	StatsJsonValue,
 * 	StatsModule
 * } from "./stats/DefaultStatsFactoryPlugin.js"
 */
/** @import Hash from "./util/Hash.js" */

/** @import { RuntimeSpec, RuntimeSpecMap } from "./util/runtime.js" */
/** @import { InputFileSystem } from "./fs/fs.js" */
/** @import { AsArray, TapOptions } from "tapable" */
/** @import { FakeHook } from "./util/deprecation.js" */
/** @import { TemplatePathFn } from "./template/TemplatedPathPlugin.js" */

/**
 * Defines the callback callback.
 * @callback Callback
 * @param {(WebpackError | null)=} err
 * @returns {void}
 */

/**
 * Defines the module callback callback.
 * @callback ModuleCallback
 * @param {WebpackError | null=} err
 * @param {Module | null=} result
 * @returns {void}
 */

/**
 * Defines the module factory result callback callback.
 * @callback ModuleFactoryResultCallback
 * @param {WebpackError | null=} err
 * @param {ModuleFactoryResult | null=} result
 * @returns {void}
 */

/**
 * Defines the module or module factory result callback callback.
 * @callback ModuleOrModuleFactoryResultCallback
 * @param {WebpackError | null=} err
 * @param {Module | ModuleFactoryResult | null=} result
 * @returns {void}
 */

/**
 * Defines the execute module callback callback.
 * @callback ExecuteModuleCallback
 * @param {WebpackError | null=} err
 * @param {ExecuteModuleResult | null=} result
 * @returns {void}
 */

/** @typedef {abstract new (...args: never[]) => Dependency} DependencyConstructor */

/** @typedef {Record<string, Source>} CompilationAssets */

/**
 * Defines the available modules chunk group mapping type used by this module.
 * @typedef {object} AvailableModulesChunkGroupMapping
 * @property {ChunkGroup} chunkGroup
 * @property {Set<Module>} availableModules
 * @property {boolean} needCopy
 */

/**
 * Defines the dependencies block like type used by this module.
 * @typedef {object} DependenciesBlockLike
 * @property {Dependency[]} dependencies
 * @property {AsyncDependenciesBlock[]} blocks
 */

/** @typedef {Set<Chunk>} Chunks */

/** @type {Set<string> | undefined} */
let repeatableSealTaps;

/**
 * The built-in taps and interceptors a seal reusing the previous one may skip or run again: its checks cover what they read.
 * A tap of any other name on those hooks makes the rebuild seal completely.
 * @returns {Set<string>} their names
 */
const getRepeatableSealTaps = () => {
	if (repeatableSealTaps === undefined) {
		repeatableSealTaps = new Set([
			"AggressiveMergingPlugin",
			"ChunkModuleIdRangePlugin",
			"DeterministicChunkIdsPlugin",
			"DeterministicModuleIdsPlugin",
			"DynamicExportsPlugin",
			"EnsureChunkConditionsPlugin",
			"FlagIncludedChunksPlugin",
			"HashedModuleIdsPlugin",
			"HtmlModulesPlugin",
			"JavascriptModulesPlugin",
			"LimitChunkCountPlugin",
			"MergeDuplicateChunksPlugin",
			"MinChunkSizePlugin",
			"MissingSideEffectsPlugin",
			"NamedChunkIdsPlugin",
			"NamedModuleIdsPlugin",
			"NaturalChunkIdsPlugin",
			"NaturalModuleIdsPlugin",
			"OccurrenceChunkIdsPlugin",
			"OccurrenceModuleIdsPlugin",
			"ProgressPlugin",
			"RecordIdsPlugin",
			"RemoveEmptyChunksPlugin",
			"RemoveParentModulesPlugin",
			"SplitChunksPlugin",
			"UnusedModulesPlugin",
			"UnusedReexportsPlugin",
			"WebAssemblyModulesPlugin",
			"WorkerAndWorkletPlugin"
		]);
	}
	return repeatableSealTaps;
};

/** @type {Set<string> | undefined} */
let graphHashKeepingTaps;

/**
 * The built-in taps between building and hashing modules, which change no module's factory meta.
 * A rebuild reusing the seal copies graph hashes only when every tap there is one of them.
 * @returns {Set<string>} their names
 */
const getGraphHashKeepingTaps = () => {
	if (graphHashKeepingTaps === undefined) {
		graphHashKeepingTaps = new Set([
			"AcyclicModuleAnnotationPlugin",
			"CircularModulesPlugin",
			"ConstExportsPlugin",
			"DuplicatePackagesPlugin",
			"FlagDependencyExportsPlugin",
			"FlagDependencyUsagePlugin",
			"FlagEntryExportAsUsedPlugin",
			"ImportPlugin",
			"InferAsyncModulesPlugin",
			"InnerGraphPlugin",
			"MangleExportsPlugin",
			"ProgressPlugin",
			"ResolverCachePlugin",
			"SideEffectsFlagPlugin",
			"WarnCaseSensitiveModulesPlugin",
			"WasmFinalizeExportsPlugin"
		]);
	}
	return graphHashKeepingTaps;
};

/**
 * A module's outgoing connections, as the set the module graph keeps them in.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module
 * @returns {ReadonlySet<ModuleGraphConnection>} its outgoing connections
 */
const getOutgoingConnectionSet = (moduleGraph, module) =>
	/** @type {ReadonlySet<ModuleGraphConnection>} */
	(moduleGraph.getOutgoingConnections(module));

/**
 * Whether two entries' options hold the same values, as each build copies them from the configuration.
 * @param {EntryOptions | undefined} a one entry's options
 * @param {EntryOptions | undefined} b another entry's options
 * @returns {boolean} true, when every option is the same value
 */
const isSameEntryOptions = (a, b) => {
	if (a === b) return true;
	if (a === undefined || b === undefined) return false;
	const keys = /** @type {(keyof EntryOptions)[]} */ (Object.keys(a));
	if (keys.length !== Object.keys(b).length) return false;
	return keys.every((key) => {
		const valueA = a[key];
		const valueB = b[key];
		if (Array.isArray(valueA) && Array.isArray(valueB)) {
			return (
				valueA.length === valueB.length &&
				valueA.every((item, i) => item === valueB[i])
			);
		}
		return valueA === valueB;
	});
};

/** @typedef {"baseUri" | "publicPath" | "chunkLoading" | "wasmLoading"} RuntimeEntryOption */

/** @type {RuntimeEntryOption[]} */
const RUNTIME_ENTRY_OPTIONS = [
	"baseUri",
	"publicPath",
	"chunkLoading",
	"wasmLoading"
];

/**
 * The runtime options an entry sets that the runtime it shares takes from another entry.
 * An option left unset falls back to `output`, so it is compared by its effective value.
 * @param {EntryOptions} options the options of the entry sharing the runtime
 * @param {EntryOptions} owner the options of the entry the runtime chunk takes them from
 * @param {OutputOptions} outputOptions the output options
 * @returns {RuntimeEntryOption[] | undefined} the ignored options, if any
 */
const getIgnoredRuntimeEntryOptions = (options, owner, outputOptions) => {
	/** @type {RuntimeEntryOption[] | undefined} */
	let ignored;
	for (const key of RUNTIME_ENTRY_OPTIONS) {
		// WHY: an empty `baseUri` names no base, so the runtime keeps the target's
		// default as without one (`renderBaseUri`).
		const value =
			key === "baseUri" ? options.baseUri || undefined : options[key];
		if (value === undefined) continue;
		const ownerValue =
			key === "baseUri"
				? owner.baseUri || undefined
				: owner[key] !== undefined
					? owner[key]
					: outputOptions[key];
		if (value === ownerValue) continue;
		if (ignored === undefined) ignored = [];
		ignored.push(key);
	}
	return ignored;
};

/**
 * Removes from a list of diagnostics, in place, every one not in `kept`.
 * @param {Error[]} list the errors or warnings of the compilation
 * @param {Error[]} kept the ones to keep
 * @returns {Error[]} the removed ones
 */
const takeDiagnosticsNotIn = (list, kept) => {
	/** @type {Error[]} */
	const removed = [];
	if (list.length === 0) return removed;
	const keep = new Set(kept);
	let length = 0;
	for (const item of list) {
		if (keep.has(item)) list[length++] = item;
		else removed.push(item);
	}
	list.length = length;
	return removed;
};

/**
 * What makes two diagnostics the same report: its kind, code, message, module, location
 * and file. A chunk doesn't count, as the next seal creates its chunks again.
 * @param {Error} diagnostic an error or warning
 * @returns {string} the key
 */
const getDiagnosticKey = (diagnostic) => {
	const { name, code, message, module, loc, file } =
		/** @type {WebpackError} */ (diagnostic);
	return `${name}\n${code}\n${message}\n${
		module ? module.identifier() : ""
	}\n${loc ? JSON.stringify(loc) : ""}\n${file || ""}`;
};

/**
 * The removed diagnostics the list holds no report of.
 * @param {Error[]} list the errors or warnings of the compilation
 * @param {Error[]} removed the ones a discarded seal reported
 * @returns {Error[]} the ones not reported again
 */
const getUnreportedDiagnostics = (list, removed) => {
	if (removed.length === 0) return removed;
	const reported = new Set(list.map(getDiagnosticKey));
	return removed.filter((item) => !reported.has(getDiagnosticKey(item)));
};

/**
 * Copy an entry's options, with their arrays, so a later edit of the same objects can't change the copy.
 * @param {EntryOptions | undefined} options the entry's options
 * @returns {EntryOptions | undefined} the copy
 */
const snapshotEntryOptions = (options) => {
	if (options === undefined) return;
	/** @type {EntryOptions} */
	const copy = { ...options };
	if (Array.isArray(copy.dependOn)) copy.dependOn = [...copy.dependOn];
	return copy;
};

/**
 * @typedef {object} EntryRecord
 * @property {EntryOptions | undefined} options the entry's options
 * @property {(Module | null)[]} modules the modules of its dependencies, in order
 * @property {(Module | null)[]} includeModules the modules of its included dependencies, in order
 */

/**
 * @typedef {object} SealDiagnostics
 * @property {Error[]} errors errors added
 * @property {Error[]} warnings warnings added
 */

/**
 * What a seal left for the next watch rebuild to reuse.
 * @typedef {object} SealRecord
 * @property {ModuleGraph} moduleGraph the module graph it read
 * @property {ChunkGraph} chunkGraph its chunk graph
 * @property {Chunks} chunks its chunks
 * @property {ChunkGroup[]} chunkGroups its chunk groups
 * @property {Map<string, Entrypoint>} entrypoints its entrypoints
 * @property {Entrypoint[]} asyncEntrypoints its async entrypoints
 * @property {Map<string, Chunk>} namedChunks its named chunks
 * @property {Map<string, ChunkGroup>} namedChunkGroups its named chunk groups
 * @property {Map<string | undefined, EntryRecord>} entries its entries, the global one under `undefined`
 * @property {SealDiagnostics[]} diagnostics what creating, optimizing and naming chunks reported, in that order
 * @property {Set<Module> | true} sizeReadModules the modules whose size chunk optimization read, true when any could matter
 * @property {boolean} keepsGraphHashes whether only built-in taps could change factory meta between building and hashing its modules
 * @property {SealActivity | undefined} activity what the seal reuse check read, when this build reused the seal before
 */

/**
 * Per module in `modules` order: the module, its runtime count, its runtimes and its connection count, then,
 * when it has runtimes, each connection's dependency, module and active state in every runtime.
 * @typedef {(Module | Dependency | null | RuntimeSpec | ConnectionState | number)[]} SealActivity
 */

/**
 * Defines the chunk path data type used by this module.
 * @typedef {object} ChunkPathData
 * @property {string | number} id
 * @property {string=} name
 * @property {string} hash
 * @property {HashWithLengthFunction=} hashWithLength
 * @property {HashWithDigestFunction=} hashWithDigest builds `[chunkhash:<digest>]` per chunk in the runtime chunk-filename map
 * @property {(Record<string, string>)=} contentHash
 * @property {(Record<string, HashWithLengthFunction>)=} contentHashWithLength
 * @property {(Record<string, HashWithDigestFunction>)=} contentHashWithDigest builds `[contenthash:<digest>]` per chunk in the runtime chunk-filename map
 */

/**
 * Defines the chunk hash context type used by this module.
 * @typedef {object} ChunkHashContext
 * @property {CodeGenerationResults} codeGenerationResults results of code generation
 * @property {RuntimeTemplate} runtimeTemplate the runtime template
 * @property {ModuleGraph} moduleGraph the module graph
 * @property {ChunkGraph} chunkGraph the chunk graph
 */

/**
 * The order `createHash` hashes chunks in, round by round. `createHash` reorders the
 * runtime round by references between its chunks, so positions there are only by id.
 * @typedef {object} ChunkHashOrder
 * @property {Chunk[][]} rounds the chunks of each round, in order
 * @property {Map<Chunk, number>} position where each chunk is hashed, across all rounds
 * @property {WebpackError[]} warnings dependencies that cannot be hashed first
 */

/**
 * Defines the runtime requirements context type used by this module.
 * @typedef {object} RuntimeRequirementsContext
 * @property {ChunkGraph} chunkGraph the chunk graph
 * @property {CodeGenerationResults} codeGenerationResults the code generation results
 */

/**
 * Defines the execute module options type used by this module.
 * @typedef {object} ExecuteModuleOptions
 * @property {EntryOptions=} entryOptions
 */

/** @typedef {LazySet<string>} FileSystemDependencies */

// `importModule` takes the type as `E`, and an `executeModule` callback names
// it with `ExecuteModuleResult<E>`
// types-coverage-ignore any: only the caller knows what a module exports
/** @typedef {EXPECTED_ANY} ExecuteModuleExports */

/**
 * Defines the execute module result type used by this module.
 * @template [E=ExecuteModuleExports]
 * @typedef {object} ExecuteModuleResult
 * @property {E} exports
 * @property {boolean} cacheable
 * @property {string[]} notCacheableReasons reasons why the executed modules are not cacheable
 * @property {ExecuteModuleAssets} assets
 * @property {FileSystemDependencies} fileDependencies
 * @property {FileSystemDependencies} contextDependencies
 * @property {FileSystemDependencies} missingDependencies
 * @property {FileSystemDependencies} buildDependencies
 */

/**
 * Defines the execute module object type used by this module.
 * @typedef {object} ExecuteModuleObject
 * @property {string=} id module id
 * @property {ExecuteModuleExports} exports exports
 * @property {boolean} loaded is loaded
 * @property {Error=} error error
 */

/**
 * Defines the execute module argument type used by this module.
 * @typedef {object} ExecuteModuleArgument
 * @property {Module} module
 * @property {ExecuteModuleObject=} moduleObject
 * @property {CodeGenerationResult} codeGenerationResult
 */

/** @typedef {((id: string) => ExecuteModuleExports) & { i?: ((options: ExecuteOptions) => void)[], c?: Record<string, ExecuteModuleObject>, p?: string }} WebpackRequire */

/**
 * Defines the execute options type used by this module.
 * @typedef {object} ExecuteOptions
 * @property {string=} id module id
 * @property {ExecuteModuleObject} module module
 * @property {WebpackRequire} require require function
 */

/** @typedef {Map<string, { source: Source, info: AssetInfo | undefined }>} ExecuteModuleAssets */

/**
 * Defines the execute module context type used by this module.
 * @typedef {object} ExecuteModuleContext
 * @property {ExecuteModuleAssets} assets
 * @property {Chunk} chunk
 * @property {ChunkGraph} chunkGraph
 * @property {WebpackRequire=} __webpack_require__
 */

/**
 * Defines the entry data type used by this module.
 * @typedef {object} EntryData
 * @property {Dependency[]} dependencies dependencies of the entrypoint that should be evaluated at startup
 * @property {Dependency[]} includeDependencies dependencies of the entrypoint that should be included but not evaluated
 * @property {EntryOptions} options options of the entrypoint
 */

/**
 * Defines the log entry type used by this module.
 * @typedef {object} LogEntry
 * @property {keyof typeof LogType} type
 * @property {Args=} args
 * @property {number} time
 * @property {string[]=} trace
 */

/**
 * Where an asset which is a symbolic link points, as the link itself spells it.
 * @typedef {object} AssetSymlink
 * @property {string} target what the link points at, left as it is written
 * @property {boolean} isDirectory whether it points at a directory, which is what Windows needs in order to create one
 */

/**
 * Access and modification times an asset carries onto the file it is written to.
 * @typedef {object} AssetTimestamps
 * @property {number} atime last access time, in milliseconds
 * @property {number} mtime last modification time, in milliseconds
 */

/**
 * Defines the known asset info type used by this module.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownAssetInfo { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownAssetInfo
 * @property {boolean=} immutable true, if the asset can be long term cached forever (contains a hash)
 * @property {boolean=} minimized whether the asset is minimized
 * @property {string | string[]=} fullhash the value(s) of the full hash used for this asset
 * @property {string | string[]=} chunkhash the value(s) of the chunk hash used for this asset
 * @property {string | string[]=} modulehash the value(s) of the module hash used for this asset
 * @property {string | string[]=} contenthash the value(s) of the content hash used for this asset
 * @property {Record<string, string>=} contenthashDigest maps a `[contenthash:<digest>]` value to its digest, so `RealContentHashPlugin` re-encodes the recomputed hash in it
 * @property {string[]=} filenameBase64Hashes interpolated Base64 hashes used in the asset filename
 * @property {string=} sourceFilename when asset was created from a source file (potentially transformed), the original filename relative to compilation context
 * @property {boolean=} copied true, when the asset was copied from a file by `output.copy`
 * @property {AssetSymlink=} symlink when set, the asset is emitted as a symbolic link rather than as its content
 * @property {number=} mode when set, the file the asset is written to is given these permissions
 * @property {AssetTimestamps=} timestamps when set, the file the asset is written to is stamped with these times
 * @property {number=} size size in bytes, only set after asset has been emitted
 * @property {boolean=} development true, when asset is only used for development and doesn't count towards user-facing assets
 * @property {boolean=} hotModuleReplacement true, when asset ships data for updating an existing application (HMR)
 * @property {boolean=} javascriptModule true, when asset is javascript and an ESM
 * @property {boolean=} manifest true, when file is a manifest
 * @property {string=} charset the charset the asset is read in, lowercase: what its page declares, for a file a page loads (a minimizer writes no `@charset` where `utf-8`)
 * @property {string=} fragmentContext the element an HTML page is the inner HTML of, as `parser.html.as` names it, so a minimizer reads the page in that context; absent for a whole document
 * @property {string=} htmlPageEmittedName the name a content-hashed HTML page was emitted as, kept until `RealContentHashPlugin` has renamed it
 * @property {Record<string, null | string | string[]>=} related object of pointers to other assets, keyed by type of relation (only points from parent to child)
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownAssetInfo`
// types-coverage-ignore any: a plugin may set a field `KnownAssetInfo` does not declare until then
/** @typedef {KnownAssetInfo & Record<string, EXPECTED_ANY>} AssetInfo */

/** @typedef {{ path: string, info: AssetInfo }} InterpolatedPathAndAssetInfo */

/**
 * Defines the asset type used by this module.
 * @typedef {object} Asset
 * @property {string} name the filename of the asset
 * @property {Source} source source of the asset
 * @property {AssetInfo} info info about the asset
 */

/** @typedef {(length: number) => string} HashWithLengthFunction */

/** @typedef {(digest: string, length?: number) => string} HashWithDigestFunction */

/**
 * Defines the module path data type used by this module.
 * @typedef {object} ModulePathData
 * @property {string | number} id
 * @property {string} hash
 * @property {HashWithLengthFunction=} hashWithLength
 */

/** @typedef {(id: string | number) => string | number} PrepareIdFunction */

/**
 * Defines the path data type used by this module.
 * @typedef {object} PathData
 * @property {ChunkGraph=} chunkGraph
 * @property {string=} hash
 * @property {string=} fullHash untruncated compilation hash, for re-encoding `[fullhash:<digest>]`
 * @property {string=} fullHashDigest digest `fullHash` is encoded in (defaults to `hashDigest`)
 * @property {HashWithLengthFunction=} hashWithLength
 * @property {HashWithDigestFunction=} hashWithDigest builds `[fullhash:<digest>]`/`[hash:<digest>]` in the runtime chunk-filename context, where it throws because a runtime `getFullHash()` expression cannot be re-encoded
 * @property {(Chunk | ChunkPathData)=} chunk
 * @property {(Module | ModulePathData)=} module
 * @property {RuntimeSpec=} runtime
 * @property {string=} filename
 * @property {string=} basename
 * @property {string=} query
 * @property {string=} contentHashType
 * @property {string=} contentHash
 * @property {string=} contentHashFull untruncated module/asset content hash, for re-encoding `[contenthash:<digest>]` from full entropy
 * @property {HashWithLengthFunction=} contentHashWithLength
 * @property {string=} hashDigest digest the stored hashes are encoded in (for `[hash:<digest>]`)
 * @property {boolean=} realContentHash whether `optimization.realContentHash` recomputes content hashes (records an inline `[contenthash:<digest>]` so it re-encodes in that digest)
 * @property {boolean=} hashAsFullHash treat `[hash]` as `[fullhash]` rather than the module hash (CSS local idents)
 * @property {boolean=} noChunkHash
 * @property {string=} url
 * @property {string=} local
 * @property {string=} uniqueName
 * @property {PrepareIdFunction=} prepareId
 */

/**
 * Path data narrowed for the chunk filename / chunk asset interpolation context,
 * where `chunk` is always provided. Use as the type parameter to `TemplatePathFn`
 * for callbacks that receive a chunk context (for example `output.filename`,
 * `output.chunkFilename`, `output.cssFilename`, `output.cssChunkFilename`,
 * `optimization.splitChunks.cacheGroups[*].filename`).
 * @typedef {PathData & { chunk: Chunk | ChunkPathData }} PathDataChunk
 */

/**
 * Path data narrowed for the module asset interpolation context, where `module`
 * and `chunkGraph` are always provided. Use as the type parameter to
 * `TemplatePathFn` for callbacks that receive a module context (for example
 * `output.assetModuleFilename`, the per-module `generator.filename` /
 * `generator.outputPath`, and `module.parser.css.localIdentName`).
 * @typedef {PathData & { module: Module | ModulePathData, chunkGraph: ChunkGraph }} PathDataModule
 */

/** @typedef {"module" | "chunk" | "root-of-chunk" | "nested"} ExcludeModulesType */

/**
 * Defines the known normalized stats options type used by this module.
 * A plugin types its own stats options by declaration merging: `declare module "webpack" { interface KnownNormalizedStatsOptions { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownNormalizedStatsOptions
 * @property {string} context
 * @property {RequestShortener} requestShortener
 * @property {string | false} chunksSort
 * @property {string | false} modulesSort
 * @property {string | false} chunkModulesSort
 * @property {string | false} nestedModulesSort
 * @property {string | false} assetsSort
 * @property {boolean} ids
 * @property {boolean} cachedAssets
 * @property {boolean} groupAssetsByEmitStatus
 * @property {boolean} groupAssetsByPath
 * @property {boolean} groupAssetsByExtension
 * @property {number} assetsSpace
 * @property {((value: string, asset: StatsAsset) => boolean)[]} excludeAssets
 * @property {((name: string, module: StatsModule, type: ExcludeModulesType) => boolean)[]} excludeModules
 * @property {((warning: StatsError, textValue: string) => boolean)[]} warningsFilter
 * @property {boolean} cachedModules
 * @property {boolean} orphanModules
 * @property {boolean} dependentModules
 * @property {boolean} runtimeModules
 * @property {boolean} groupModulesByCacheStatus
 * @property {boolean} groupModulesByLayer
 * @property {boolean} groupModulesByAttributes
 * @property {boolean} groupModulesByPath
 * @property {boolean} groupModulesByExtension
 * @property {boolean} groupModulesByType
 * @property {boolean | "auto"} entrypoints
 * @property {boolean} chunkGroups
 * @property {boolean} chunkGroupAuxiliary
 * @property {boolean} chunkGroupChildren
 * @property {number} chunkGroupMaxAssets
 * @property {number} modulesSpace
 * @property {number} chunkModulesSpace
 * @property {number} nestedModulesSpace
 * @property {false | "none" | "error" | "warn" | "info" | "log" | "verbose"} logging
 * @property {((value: string) => boolean)[]} loggingDebug
 * @property {boolean} loggingTrace
 * @property {StatsJsonValue} _env
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownNormalizedStatsOptions`
// types-coverage-ignore any: a plugin may set a field `KnownNormalizedStatsOptions` does not declare until then
/** @typedef {KnownNormalizedStatsOptions & Omit<StatsOptions, keyof KnownNormalizedStatsOptions> & Record<string, EXPECTED_ANY>} NormalizedStatsOptions */

/**
 * Defines the known create stats options context type used by this module.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownCreateStatsOptionsContext { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownCreateStatsOptionsContext
 * @property {boolean=} forToString
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownCreateStatsOptionsContext`
// types-coverage-ignore any: a plugin may set a field `KnownCreateStatsOptionsContext` does not declare until then
/** @typedef {KnownCreateStatsOptionsContext & Record<string, EXPECTED_ANY>} CreateStatsOptionsContext */

/** @typedef {{ module: Module, hash: string, runtime: RuntimeSpec, runtimes: RuntimeSpec[] }} CodeGenerationJob */

/** @typedef {CodeGenerationJob[]} CodeGenerationJobs */

/** @typedef {{ javascript: ModuleTemplate }} ModuleTemplates */

/** @typedef {Set<Module>} NotCodeGeneratedModules */

/** @type {AssetInfo} */
const EMPTY_ASSET_INFO = Object.freeze({});

// TODO in the next major release: remove
const deprecatedNormalModuleLoaderHook = deprecate(
	/**
	 * Handles the callback logic for this hook.
	 * @param {Compilation} compilation compilation
	 * @returns {NormalModuleCompilationHooks["loader"]} hooks
	 */
	(compilation) =>
		require("./module/NormalModule").getCompilationHooks(compilation).loader,
	"Compilation.hooks.normalModuleLoader was moved to NormalModule.getCompilationHooks(compilation).loader",
	"DEP_WEBPACK_COMPILATION_NORMAL_MODULE_LOADER_HOOK"
);

// TODO in the next major release: remove
/**
 * Define removed module templates.
 * @param {ModuleTemplates | undefined} moduleTemplates module templates
 */
const defineRemovedModuleTemplates = (moduleTemplates) => {
	Object.defineProperties(moduleTemplates, {
		asset: {
			enumerable: false,
			configurable: false,
			get: () => {
				throw new (getRemovedApiError())("Compilation.moduleTemplates.asset");
			}
		},
		webassembly: {
			enumerable: false,
			configurable: false,
			get: () => {
				throw new (getRemovedApiError())(
					"Compilation.moduleTemplates.webassembly"
				);
			}
		}
	});
	moduleTemplates = undefined;
};

const byId = compareSelect((/** @type {Chunk} */ c) => c.id, compareIds);

// The rounds `createHash` hashes chunks in, so a hash is read only from an earlier one.
const RUNTIME_HASH_ROUND = 2;

/**
 * Returns the round `createHash` hashes a chunk in: async, non-entry initial, runtime, entry.
 * @param {Chunk} chunk the chunk
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {number} the round
 */
const getChunkHashRound = (chunk, chunkGraph) => {
	if (chunk.hasRuntime()) return RUNTIME_HASH_ROUND;
	if (chunkGraph.getNumberOfEntryModules(chunk) > 0) return 3;
	return chunk.canBeInitial() ? 1 : 0;
};

/** @type {ReadonlySet<Chunk>} */
const EMPTY_CHUNK_SET = new Set();

const byNameOrHash = concatComparators(
	compareSelect((/** @type {Compilation} */ c) => c.name, compareIds),
	compareSelect((/** @type {Compilation} */ c) => c.fullHash, compareIds)
);

/**
 * Defines the known unsafe cache data type used by this module.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownUnsafeCacheData { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownUnsafeCacheData
 * @property {FactoryMeta=} factoryMeta factory meta
 * @property {ResolveOptions=} resolveOptions resolve options
 * @property {ParserOptions=} parserOptions
 * @property {GeneratorOptions=} generatorOptions
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownUnsafeCacheData`
// types-coverage-ignore any: a plugin may set a field `KnownUnsafeCacheData` does not declare until then
/** @typedef {KnownUnsafeCacheData & Record<string, EXPECTED_ANY>} UnsafeCacheData */

/**
 * Defines the module with restore from unsafe cache type used by this module.
 * @typedef {Module & { restoreFromUnsafeCache?: (unsafeCacheData: UnsafeCacheData, moduleFactory: ModuleFactory, compilationParams: CompilationParams) => void }} ModuleWithRestoreFromUnsafeCache
 */

/** @typedef {(module: Module) => boolean} UnsafeCachePredicate */

/** @type {WeakMap<Dependency, ModuleWithRestoreFromUnsafeCache | null>} */
const unsafeCacheDependencies = new WeakMap();

/** @type {WeakMap<ModuleWithRestoreFromUnsafeCache, UnsafeCacheData>} */
const unsafeCacheData = new WeakMap();

/**
 * The paths a cached resolution read, for a module the unsafe cache predicate rejects.
 * Changing one of them, or creating a missing one, resolves the request again.
 * @typedef {object} TrackedResolution
 * @property {Set<string> | undefined} fileDependencies files the resolution read
 * @property {Set<string> | undefined} contextDependencies directories the resolution read
 * @property {Set<string> | undefined} missingDependencies paths the resolution found missing
 * @property {number} checkedBuild the last root build that found the resolution valid
 */

/**
 * The file changes that started the current build of a root compiler.
 * @typedef {object} ResolutionChangeLog
 * @property {number} build the current build
 * @property {number} watchedBuild the last build that completed, so a watcher covers what it read
 * @property {string[] | undefined} changes the paths changed since the previous build, undefined when unknown
 */

/** @type {WeakMap<Dependency, TrackedResolution>} */
const trackedResolutions = new WeakMap();

/** @type {WeakMap<Compiler, ResolutionChangeLog>} */
const resolutionChangeLogs = new WeakMap();

/**
 * Returns the change log of the compiler's root, advanced once per root build.
 * @param {Compiler} compiler compiler of the compilation
 * @returns {ResolutionChangeLog} the change log
 */
const getResolutionChangeLog = (compiler) => {
	const root = compiler.root;
	let log = resolutionChangeLogs.get(root);
	if (log === undefined) {
		/** @type {ResolutionChangeLog} */
		const newLog = { build: 0, watchedBuild: 0, changes: undefined };
		// a restarted build or an additional pass skips `afterDone`, and no
		// watcher covers what it read before the next build starts
		root.hooks.afterDone.tap("Compilation", (stats) => {
			// a failed build has no stats; a handler that invalidates may already
			// have started the next build, so read the completed one
			if (stats !== undefined) {
				newLog.watchedBuild = stats.compilation._resolutionBuild;
			}
		});
		log = newLog;
		resolutionChangeLogs.set(root, log);
	}
	if (compiler !== root) return log;
	log.build++;
	const { modifiedFiles, removedFiles } = root;
	if (modifiedFiles === undefined && removedFiles === undefined) {
		// not a watch rebuild, so any file may have changed
		log.changes = undefined;
		return log;
	}
	/** @type {string[]} */
	const paths = [];
	if (modifiedFiles !== undefined) {
		for (const path of modifiedFiles) paths.push(path);
	}
	if (removedFiles !== undefined) {
		for (const path of removedFiles) paths.push(path);
	}
	log.changes = paths;
	return log;
};

/**
 * Stands for one round of dependency reporting, and is compared by identity only.
 */
class DependencyReportCacheToken {}

/**
 * Renewed when the module or a transitively referenced module is rebuilt, and
 * missing from a build of the module until a compilation reports it.
 * @type {WeakMap<Module, DependencyReportCacheToken>}
 */
const dependencyReportCacheTokens = new WeakMap();

/**
 * Modules known to have no dependency errors/warnings, per cache token, with
 * the deferred requests they were checked with (`true` for none).
 * @type {WeakMap<DependencyReportCacheToken, WeakMap<Module, string | true>>}
 */
const modulesWithoutProblems = new WeakMap();

/**
 * The round of dependency reporting each module was last in, so a module that
 * missed a round, when what it references may have changed, is reported again.
 * @type {WeakMap<Module, DependencyReportCacheToken>}
 */
const lastReportedTokens = new WeakMap();

/**
 * The last round of dependency reporting of each compiler.
 * @type {WeakMap<Compiler, DependencyReportCacheToken>}
 */
const lastCompilerReportTokens = new WeakMap();

/**
 * A module's last code generation result, with what the cache would key it by.
 * @typedef {object} RememberedCodeGeneration
 * @property {string} hash the module hash it was generated for
 * @property {string} templatesHash the hash of the dependency templates
 * @property {string[]} runtimeKeys the keys of the runtimes it was generated for
 * @property {CodeGenerationResult} result the result
 */

/**
 * The last code generation result of each module, per compiler.
 * @type {WeakMap<Compiler, WeakMap<Module, RememberedCodeGeneration>>}
 */
const rememberedCodeGenerations = new WeakMap();

/**
 * Tells whether a remembered code generation was made for these runtimes.
 * @param {RememberedCodeGeneration} entry the remembered code generation
 * @param {RuntimeSpec[]} runtimes the runtimes asked for
 * @returns {boolean} true, when the runtimes are the same, in the same order
 */
const isForRuntimes = (entry, runtimes) => {
	const { runtimeKeys } = entry;
	if (runtimeKeys.length !== runtimes.length) return false;
	for (let i = 0; i < runtimes.length; i++) {
		if (runtimeKeys[i] !== getRuntimeKey(runtimes[i])) return false;
	}
	return true;
};

/**
 * Uses a code generation result generated before, as a cache hit does.
 * @param {Module} module the module
 * @param {RuntimeSpec[]} runtimes the runtimes the result is for
 * @param {RuntimeTemplate} runtimeTemplate the runtime template
 * @param {CodeGenerationResults} results receives the result
 * @param {CodeGenerationResult} cachedResult the result
 * @returns {void}
 */
const restoreCodeGeneration = (
	module,
	runtimes,
	runtimeTemplate,
	results,
	cachedResult
) => {
	const { data } = cachedResult;
	if (data) {
		/** @type {string[] | undefined} */
		const bailouts = data.get("analyzableBailouts");
		if (bailouts) runtimeTemplate.restoreAnalyzableBailouts(module, bailouts);
		if (data.has("analyzableDemand")) runtimeTemplate.restoreAnalyzableDemand();
	}
	for (let i = 0; i < runtimes.length; i++) {
		results.add(module, runtimes[i], cachedResult);
	}
};

/**
 * How many connections each stored reference map holds, so a module whose
 * connection is gone or new, not only one pointing elsewhere, counts as affected.
 * @type {WeakMap<WeakReferences, number>}
 */
const referenceCounts = new WeakMap();

/**
 * A chunk's union of module runtime requirements, before any hook added to it.
 * @typedef {object} ChunkRuntimeRequirementsEntry
 * @property {string} runtimeKey key of the chunk's runtime
 * @property {Module[]} modules the chunk's modules, in iteration order
 * @property {ReadOnlyRuntimeRequirements[]} requirements the set each module held
 * @property {number[]} sizes the size of each set, as an owned set grows in place
 * @property {RuntimeRequirements} union the union of their runtime requirements
 */

/**
 * Each compiler's chunk unions of the last compilation, by chunk id. A union stays
 * valid while the chunk holds the same modules and each still holds the same set
 * of the same size: the chunk graph copies a shared set on write and only adds to
 * an owned one, so any addition yields a new set or a larger one.
 * @type {WeakMap<Compiler, Map<ChunkId, ChunkRuntimeRequirementsEntry>>}
 */
const chunkRuntimeRequirementsCache = new WeakMap();

/** @typedef {{ set: RuntimeRequirements | undefined, next: Map<string, RuntimeRequirementsNode> | undefined }} RuntimeRequirementsNode */

/**
 * Each compiler's module runtime requirements by their items in order, so modules
 * requiring the same share one set, in this compilation and the next.
 * @type {WeakMap<Compiler, RuntimeRequirementsNode>}
 */
const internedRuntimeRequirements = new WeakMap();

/**
 * The set holding the same items in the same order as `set`, interned under `root`.
 * The order is kept, as the chunk's union, and so the runtime, reads it.
 * @param {RuntimeRequirementsNode} root the interned sets
 * @param {RuntimeRequirements} set the module's runtime requirements
 * @returns {RuntimeRequirements} `set`, or the one interned before it
 */
const internRuntimeRequirements = (root, set) => {
	let node = root;
	for (const item of set) {
		if (node.next === undefined) node.next = new Map();
		let child = node.next.get(item);
		if (child === undefined) {
			child = { set: undefined, next: undefined };
			node.next.set(item, child);
		}
		node = child;
	}
	if (node.set === undefined) node.set = set;
	return node.set;
};

/**
 * What a module adds to the file, context, missing and build dependencies.
 * @typedef {[FileSystemDependencies, FileSystemDependencies, FileSystemDependencies, FileSystemDependencies]} CacheDependenciesRecord
 */

/**
 * The build state a module's dependencies were counted from.
 * @typedef {object} SummarizedDependenciesEntry
 * @property {BuildInfo} buildInfo the build info
 * @property {NormalModuleBuildInfo["snapshot"]} snapshot the build info's snapshot
 * @property {CacheDependenciesRecord | undefined} record what the module added, recorded when a rebuild starts
 * @property {number} generation the last summary that saw the module
 */

/**
 * The modules a compiler's last watch build summarized, how many of them add each
 * dependency, and the union of what they add.
 * @typedef {object} SummarizedDependencies
 * @property {Map<Module, SummarizedDependenciesEntry>} modules the summarized modules
 * @property {Map<string, number>[]} counts per kind, the number of modules adding each dependency
 * @property {Set<string>[]} union per kind, the counted dependencies, never changed once built
 * @property {number} generation the number of summaries so far
 */

/**
 * Each watching compiler's summary of the dependencies its modules add, kept up to
 * date by counting what each new, rebuilt or removed module adds or took away.
 * @type {WeakMap<Compiler, SummarizedDependencies>}
 */
const summarizedDependenciesCache = new WeakMap();

/**
 * Records what a module adds to the file, context, missing and build dependencies.
 * @param {Module} module the module
 * @returns {CacheDependenciesRecord} what the module adds
 */
const recordCacheDependencies = (module) => {
	/** @type {CacheDependenciesRecord} */
	const record = [new LazySet(), new LazySet(), new LazySet(), new LazySet()];
	module.addCacheDependencies(record[0], record[1], record[2], record[3]);
	return record;
};

/**
 * Records what a summarized module adds before a rebuild replaces its build info,
 * so the next summary can take it away again.
 * @param {Compiler} compiler the compiler
 * @param {Module} module the module about to be rebuilt
 * @returns {void}
 */
const recordSummarizedDependencies = (compiler, module) => {
	const summary = summarizedDependenciesCache.get(compiler);
	if (summary === undefined) return;
	const entry = summary.modules.get(module);
	if (
		entry !== undefined &&
		entry.record === undefined &&
		entry.buildInfo === module.buildInfo
	) {
		entry.record = recordCacheDependencies(module);
	}
};

/**
 * Adds a record to the counts, or takes it away.
 * @param {Map<string, number>[]} counts per kind, the number of modules adding each dependency
 * @param {CacheDependenciesRecord} record what one module adds
 * @param {1 | -1} delta 1 to add the record, -1 to take it away
 * @param {boolean[]} changedKinds set to true for each kind whose counted dependencies changed
 * @returns {void}
 */
const countCacheDependencies = (counts, record, delta, changedKinds) => {
	for (let i = 0; i < record.length; i++) {
		const kindCounts = counts[i];
		for (const item of record[i]) {
			const count = (kindCounts.get(item) || 0) + delta;
			if (count === 0) {
				kindCounts.delete(item);
				changedKinds[i] = true;
			} else {
				if (count === 1 && delta === 1) changedKinds[i] = true;
				kindCounts.set(item, count);
			}
		}
	}
};

/**
 * Whether a chunk holds the same modules, in the same order, each with the same
 * requirement set of the same size as when an earlier union was built.
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {Chunk} chunk the chunk
 * @param {ChunkRuntimeRequirementsEntry} entry the earlier union's entry
 * @returns {boolean} true, when the earlier union still holds
 */
const hasSameModuleRequirements = (chunkGraph, chunk, entry) => {
	const { modules, requirements, sizes } = entry;
	if (chunkGraph.getNumberOfChunkModules(chunk) !== modules.length) {
		return false;
	}
	let i = 0;
	for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
		if (module !== modules[i]) return false;
		const runtimeRequirements = chunkGraph.getModuleRuntimeRequirements(
			module,
			chunk.runtime
		);
		if (
			runtimeRequirements !== requirements[i] ||
			runtimeRequirements.size !== sizes[i]
		) {
			return false;
		}
		i++;
	}
	return true;
};

/**
 * Reduce affect type.
 * @param {Readonly<ModuleGraphConnection[]>} connections connections
 * @returns {symbol | boolean} result
 */
const reduceAffectType = (connections) => {
	let affected = false;
	for (const { dependency } of connections) {
		if (!dependency) continue;
		const type = dependency.couldAffectReferencingModule();
		if (type === Dependency.TRANSITIVE) return Dependency.TRANSITIVE;
		if (type === false) continue;
		affected = true;
	}
	return affected;
};

/** @typedef {{ id: ModuleId, modules?: Map<Module, string>, blocks?: (ChunkId | null)[], sourceTypes?: SourceTypes, moduleIds?: string, chunkSourceTypes?: string, graphHashes?: string, asyncCycles?: string, liveBindings?: string, referencedRuntimes?: string }} References */
/** @typedef {Map<Module, MemCache>} ModuleMemCaches */
/** @typedef {{ id: ModuleId | null, async: boolean, strictExportsType: ExportsType, looseExportsType: ExportsType, sideEffects: ConnectionState, strict: boolean | undefined, chunkSourceTypes: string | undefined, runtimes: string }} TargetKey */

/** @type {MemCacheKey<true>} */
const NO_WARNINGS_OR_ERRORS_KEY = "noWarningsOrErrors";

/**
 * Returns the memo cache key of a module's runtime requirements in one runtime.
 * @param {RuntimeSpec} runtime the runtime
 * @returns {MemCacheKey<RuntimeRequirements | null>} the key
 */
const moduleRuntimeRequirementsKey = (runtime) =>
	`moduleRuntimeRequirements-${getRuntimeKey(runtime)}`;

/**
 * Returns the memo cache key of a module's hash digest in one runtime.
 * @param {RuntimeSpec} runtime the runtime
 * @returns {MemCacheKey<string>} the key
 */
const moduleHashKey = (runtime) => `moduleHash-${getRuntimeKey(runtime)}`;

/**
 * Keys the runtimes the code a module is generated with is read from, which chunk splitting decides.
 * @param {Module} module the module reading other modules' code
 * @param {RuntimeSpec} runtime the runtime it is generated for
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {string} the key, empty when all of them have code for that runtime
 */
const getReferencedRuntimesKey = (module, runtime, moduleGraph, chunkGraph) => {
	const { codeGenerationDependencies } = module;
	if (codeGenerationDependencies === undefined) return "";
	let key = "";
	for (let i = 0; i < codeGenerationDependencies.length; i++) {
		const target = moduleGraph.getModule(codeGenerationDependencies[i]);
		if (!target) continue;
		const runtimes = chunkGraph.getModuleRuntimes(target);
		if (runtimes.size === 0 || runtimes.has(runtime)) continue;
		key += `|${i}:${getRuntimeKey(
			getReferencedRuntime([...runtimes], runtime)
		)}`;
	}
	return key;
};

/**
 * A queued lazy runtime module: `load` resolves to what creates it, which runs
 * in queue order once every load has finished.
 * @typedef {{ chunk: Chunk, load: () => Promise<() => RuntimeModule>, chunkGraph: ChunkGraph }} PendingRuntimeModule
 */

class Compilation {
	/**
	 * Creates an instance of Compilation.
	 * @param {Compiler} compiler the compiler which created the compilation
	 * @param {CompilationParams} params the compilation parameters
	 */
	constructor(compiler, params) {
		/** @type {boolean} */
		this._backCompat = compiler._backCompat;
		// Set by `createHash`; created here so every compilation keeps one hidden class
		/** @type {string=} */
		this.fullHash = undefined;
		/** @type {string=} */
		this.hash = undefined;

		const getNormalModuleLoader = () => deprecatedNormalModuleLoaderHook(this);
		/** @typedef {{ additionalAssets?: boolean | ((assets: CompilationAssets) => void) }} ProcessAssetsAdditionalOptions */
		/** @type {AsyncSeriesHook<[CompilationAssets], ProcessAssetsAdditionalOptions>} */
		const processAssetsHook = new AsyncSeriesHook(["assets"]);

		/** @type {Set<string>} */
		let savedAssets = new Set();
		/**
		 * Returns new assets.
		 * @param {CompilationAssets} assets assets
		 * @returns {CompilationAssets} new assets
		 */
		const popNewAssets = (assets) => {
			/** @type {undefined | CompilationAssets} */
			let newAssets;
			for (const file of Object.keys(assets)) {
				if (savedAssets.has(file)) continue;
				if (newAssets === undefined) {
					newAssets = Object.create(null);
				}
				/** @type {CompilationAssets} */
				(newAssets)[file] = assets[file];
				savedAssets.add(file);
			}
			return /** @type {CompilationAssets} */ (newAssets);
		};
		processAssetsHook.intercept({
			name: "Compilation",
			call: () => {
				savedAssets = new Set(Object.keys(this.assets));
			},
			register: (tap) => {
				const { type, name } = tap;
				const { fn, additionalAssets, ...remainingTap } = tap;
				const additionalAssetsFn =
					additionalAssets === true ? fn : additionalAssets;
				/** @typedef {WeakSet<CompilationAssets>} ProcessedAssets */

				/** @type {ProcessedAssets | undefined} */
				const processedAssets = additionalAssetsFn ? new WeakSet() : undefined;
				/**
				 * Gets available assets.
				 * @param {CompilationAssets} assets to be processed by additionalAssetsFn
				 * @returns {CompilationAssets} available assets
				 */
				const getAvailableAssets = (assets) => {
					/** @type {CompilationAssets} */
					const availableAssets = {};
					for (const file of Object.keys(assets)) {
						// https://github.com/webpack-contrib/compression-webpack-plugin/issues/390
						if (this.assets[file]) {
							availableAssets[file] = assets[file];
						}
					}
					return availableAssets;
				};
				switch (type) {
					case "sync":
						if (additionalAssetsFn) {
							this.hooks.processAdditionalAssets.tap(name, (assets) => {
								if (
									/** @type {ProcessedAssets} */
									(processedAssets).has(this.assets)
								) {
									additionalAssetsFn(getAvailableAssets(assets));
								}
							});
						}
						return {
							...remainingTap,
							type: "async",
							/**
							 * Processes the provided asset.
							 * @param {CompilationAssets} assets assets
							 * @param {(err?: Error | null, result?: void) => void} callback callback
							 * @returns {void}
							 */
							fn: (assets, callback) => {
								try {
									fn(assets);
								} catch (err) {
									return callback(/** @type {Error} */ (err));
								}
								if (processedAssets !== undefined) {
									processedAssets.add(this.assets);
								}
								const newAssets = popNewAssets(assets);
								if (newAssets !== undefined) {
									this.hooks.processAdditionalAssets.callAsync(
										newAssets,
										callback
									);
									return;
								}
								callback();
							}
						};
					case "async":
						if (additionalAssetsFn) {
							this.hooks.processAdditionalAssets.tapAsync(
								name,
								(assets, callback) => {
									if (
										/** @type {ProcessedAssets} */
										(processedAssets).has(this.assets)
									) {
										return additionalAssetsFn(
											getAvailableAssets(assets),
											callback
										);
									}
									callback();
								}
							);
						}
						return {
							...remainingTap,
							/**
							 * Processes the provided asset.
							 * @param {CompilationAssets} assets assets
							 * @param {(err?: Error | null, result?: void) => void} callback callback
							 * @returns {void}
							 */
							fn: (assets, callback) => {
								fn(
									assets,
									/**
									 * Handles the callback logic for this hook.
									 * @param {Error} err err
									 * @returns {void}
									 */
									(err) => {
										if (err) return callback(err);
										if (processedAssets !== undefined) {
											processedAssets.add(this.assets);
										}
										const newAssets = popNewAssets(assets);
										if (newAssets !== undefined) {
											this.hooks.processAdditionalAssets.callAsync(
												newAssets,
												callback
											);
											return;
										}
										callback();
									}
								);
							}
						};
					case "promise":
						if (additionalAssetsFn) {
							this.hooks.processAdditionalAssets.tapPromise(name, (assets) => {
								if (
									/** @type {ProcessedAssets} */
									(processedAssets).has(this.assets)
								) {
									return additionalAssetsFn(getAvailableAssets(assets));
								}
								return Promise.resolve();
							});
						}
						return {
							...remainingTap,
							/**
							 * Returns result.
							 * @param {CompilationAssets} assets assets
							 * @returns {Promise<void>} result
							 */
							fn: (assets) => {
								/** @type {Promise<void>} */
								const p = fn(assets);
								if (!p || !p.then) return p;
								return p.then(() => {
									if (processedAssets !== undefined) {
										processedAssets.add(this.assets);
									}
									const newAssets = popNewAssets(assets);
									if (newAssets !== undefined) {
										return this.hooks.processAdditionalAssets.promise(
											newAssets
										);
									}
								});
							}
						};
				}
			}
		});

		/** @type {SyncHook<[CompilationAssets]>} */
		const afterProcessAssetsHook = new SyncHook(["assets"]);

		/**
		 * Creates a process assets hook.
		 * @template T
		 * @param {string} name name of the hook
		 * @param {number} stage new stage
		 * @param {() => AsArray<T>} getArgs get old hook function args
		 * @param {string=} code deprecation code (not deprecated when unset)
		 * @returns {FakeHook<Pick<AsyncSeriesHook<T>, "tap" | "tapAsync" | "tapPromise" | "name">> | undefined} fake hook which redirects
		 */
		const createProcessAssetsHook = (name, stage, getArgs, code) => {
			if (!this._backCompat && code) return;
			/**
			 * Returns error message.
			 * @param {string} reason reason
			 * @returns {string} error message
			 */
			const errorMessage = (
				reason
			) => `Can't automatically convert plugin using Compilation.hooks.${name} to Compilation.hooks.processAssets because ${reason}.
BREAKING CHANGE: Asset processing hooks in Compilation has been merged into a single Compilation.hooks.processAssets hook.`;
			/**
			 * Normalizes tap options for migrated process-assets hooks.
			 * @param {string | (TapOptions & { name: string } & ProcessAssetsAdditionalOptions)} options hook options
			 * @returns {TapOptions & { name: string } & ProcessAssetsAdditionalOptions} modified options
			 */
			const getOptions = (options) => {
				if (typeof options === "string") options = { name: options };
				if (options.stage) {
					throw new Error(errorMessage("it's using the 'stage' option"));
				}
				return { ...options, stage };
			};
			return createFakeHook(
				{
					name,
					/** @type {AsyncSeriesHook<T>["intercept"]} */
					intercept(_interceptor) {
						throw new Error(errorMessage("it's using 'intercept'"));
					},
					/** @type {AsyncSeriesHook<T>["tap"]} */
					tap: (options, fn) => {
						processAssetsHook.tap(getOptions(options), () => fn(...getArgs()));
					},
					/** @type {AsyncSeriesHook<T>["tapAsync"]} */
					tapAsync: (options, fn) => {
						processAssetsHook.tapAsync(
							getOptions(options),
							(assets, callback) =>
								/** @type {(...args: [...AsArray<T>, typeof callback]) => void} */ (
									/** @type {typeof fn | ((...args: [...AsArray<T>, typeof callback]) => void)} */ (
										fn
									)
								)(...getArgs(), callback)
						);
					},
					/** @type {AsyncSeriesHook<T>["tapPromise"]} */
					tapPromise: (options, fn) => {
						processAssetsHook.tapPromise(getOptions(options), () =>
							fn(...getArgs())
						);
					}
				},
				`${name} is deprecated (use Compilation.hooks.processAssets instead and use one of Compilation.PROCESS_ASSETS_STAGE_* as stage option)`,
				code
			);
		};
		this.hooks = Object.freeze({
			/** @type {SyncHook<[Module]>} */
			buildModule: new SyncHook(["module"]),
			/** @type {SyncHook<[Module]>} */
			rebuildModule: new SyncHook(["module"]),
			/** @type {SyncHook<[Module, WebpackError]>} */
			failedModule: new SyncHook(["module", "error"]),
			/** @type {SyncHook<[Module]>} */
			succeedModule: new SyncHook(["module"]),
			/** @type {SyncHook<[Module]>} */
			stillValidModule: new SyncHook(["module"]),

			/** @type {SyncHook<[Dependency, EntryOptions]>} */
			addEntry: new SyncHook(["entry", "options"]),
			/** @type {SyncHook<[Dependency, EntryOptions, Error]>} */
			failedEntry: new SyncHook(["entry", "options", "error"]),
			/** @type {SyncHook<[Dependency, EntryOptions, Module]>} */
			succeedEntry: new SyncHook(["entry", "options", "module"]),

			/** @type {SyncWaterfallHook<[ReferencedExports, Dependency, RuntimeSpec]>} */
			dependencyReferencedExports: new SyncWaterfallHook([
				"referencedExports",
				"dependency",
				"runtime"
			]),

			/**
			 * @type {SyncHook<[ExecuteModuleArgument, ExecuteModuleContext]>}
			 * @since 5.32.0
			 */
			executeModule: new SyncHook(["options", "context"]),
			/**
			 * @type {AsyncParallelHook<[ExecuteModuleArgument, ExecuteModuleContext]>}
			 * @since 5.33.0
			 */
			prepareModuleExecution: new AsyncParallelHook(["options", "context"]),

			/** @type {AsyncSeriesHook<[Iterable<Built>]>} */
			finishModules: new AsyncSeriesHook(["modules"]),
			/** @type {AsyncSeriesHook<[Module]>} */
			finishRebuildingModule: new AsyncSeriesHook(["module"]),
			/** @type {SyncHook<[]>} */
			unseal: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			seal: new SyncHook([]),

			/** @type {SyncHook<[]>} */
			beforeChunks: new SyncHook([]),
			/**
			 * The `afterChunks` hook is called directly after the chunks and module graph have
			 * been created and before the chunks and modules have been optimized. This hook is useful to
			 * inspect, analyze, and/or modify the chunk graph.
			 * @type {SyncHook<[Iterable<Chunk>]>}
			 */
			afterChunks: new SyncHook(["chunks"]),

			/** @type {SyncBailHook<[Iterable<Built>], boolean | void>} */
			optimizeDependencies: new SyncBailHook(["modules"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			afterOptimizeDependencies: new SyncHook(["modules"]),

			/** @type {SyncHook<[]>} */
			optimize: new SyncHook([]),
			/** @type {SyncBailHook<[Iterable<Built>], boolean | void>} */
			optimizeModules: new SyncBailHook(["modules"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			afterOptimizeModules: new SyncHook(["modules"]),

			/** @type {SyncBailHook<[Iterable<Chunk>, ChunkGroup[]], boolean | void>} */
			optimizeChunks: new SyncBailHook(["chunks", "chunkGroups"]),
			/** @type {SyncHook<[Iterable<Chunk>, ChunkGroup[]]>} */
			afterOptimizeChunks: new SyncHook(["chunks", "chunkGroups"]),

			/** @type {AsyncSeriesHook<[Iterable<Chunk>, Iterable<Built>]>} */
			optimizeTree: new AsyncSeriesHook(["chunks", "modules"]),
			/** @type {SyncHook<[Iterable<Chunk>, Iterable<Built>]>} */
			afterOptimizeTree: new SyncHook(["chunks", "modules"]),

			/** @type {AsyncSeriesBailHook<[Iterable<Chunk>, Iterable<Built>], void>} */
			optimizeChunkModules: new AsyncSeriesBailHook(["chunks", "modules"]),
			/** @type {SyncHook<[Iterable<Chunk>, Iterable<Built>]>} */
			afterOptimizeChunkModules: new SyncHook(["chunks", "modules"]),
			/** @type {SyncBailHook<[], boolean | void>} */
			shouldRecord: new SyncBailHook([]),

			/** @type {SyncHook<[Chunk, RuntimeRequirements, RuntimeRequirementsContext]>} */
			additionalChunkRuntimeRequirements: new SyncHook([
				"chunk",
				"runtimeRequirements",
				"context"
			]),
			/** @type {HookMap<SyncBailHook<[Chunk, RuntimeRequirements, RuntimeRequirementsContext], void>>} */
			runtimeRequirementInChunk: new HookMap(
				() => new SyncBailHook(["chunk", "runtimeRequirements", "context"])
			),
			/** @type {SyncHook<[Built, RuntimeRequirements, RuntimeRequirementsContext]>} */
			additionalModuleRuntimeRequirements: new SyncHook([
				"module",
				"runtimeRequirements",
				"context"
			]),
			/** @type {HookMap<SyncBailHook<[Built, RuntimeRequirements, RuntimeRequirementsContext], void>>} */
			runtimeRequirementInModule: new HookMap(
				() => new SyncBailHook(["module", "runtimeRequirements", "context"])
			),
			/** @type {SyncHook<[Chunk, RuntimeRequirements, RuntimeRequirementsContext]>} */
			additionalTreeRuntimeRequirements: new SyncHook([
				"chunk",
				"runtimeRequirements",
				"context"
			]),
			/** @type {HookMap<SyncBailHook<[Chunk, RuntimeRequirements, RuntimeRequirementsContext], boolean | void>>} */
			runtimeRequirementInTree: new HookMap(
				() => new SyncBailHook(["chunk", "runtimeRequirements", "context"])
			),

			/** @type {SyncHook<[RuntimeModule, Chunk]>} */
			runtimeModule: new SyncHook(["module", "chunk"]),

			/** @type {SyncHook<[Iterable<Built>, Records]>} */
			reviveModules: new SyncHook(["modules", "records"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			beforeModuleIds: new SyncHook(["modules"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			moduleIds: new SyncHook(["modules"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			optimizeModuleIds: new SyncHook(["modules"]),
			/** @type {SyncHook<[Iterable<Built>]>} */
			afterOptimizeModuleIds: new SyncHook(["modules"]),

			/** @type {SyncHook<[Iterable<Chunk>, Records]>} */
			reviveChunks: new SyncHook(["chunks", "records"]),
			/** @type {SyncHook<[Iterable<Chunk>]>} */
			beforeChunkIds: new SyncHook(["chunks"]),
			/** @type {SyncHook<[Iterable<Chunk>]>} */
			chunkIds: new SyncHook(["chunks"]),
			/** @type {SyncHook<[Iterable<Chunk>]>} */
			optimizeChunkIds: new SyncHook(["chunks"]),
			/** @type {SyncHook<[Iterable<Chunk>]>} */
			afterOptimizeChunkIds: new SyncHook(["chunks"]),

			/** @type {SyncHook<[Iterable<Built>, Records]>} */
			recordModules: new SyncHook(["modules", "records"]),
			/** @type {SyncHook<[Iterable<Chunk>, Records]>} */
			recordChunks: new SyncHook(["chunks", "records"]),

			/** @type {SyncHook<[Iterable<Built>]>} */
			optimizeCodeGeneration: new SyncHook(["modules"]),

			/** @type {SyncHook<[]>} */
			beforeModuleHash: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			afterModuleHash: new SyncHook([]),

			/** @type {SyncHook<[]>} */
			beforeCodeGeneration: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			afterCodeGeneration: new SyncHook([]),

			/** @type {SyncHook<[]>} */
			beforeRuntimeRequirements: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			afterRuntimeRequirements: new SyncHook([]),

			/** @type {SyncHook<[]>} */
			beforeHash: new SyncHook([]),
			/** @type {SyncHook<[Chunk]>} */
			contentHash: new SyncHook(["chunk"]),
			/** @type {SyncHook<[]>} */
			afterHash: new SyncHook([]),
			/** @type {SyncHook<[Records]>} */
			recordHash: new SyncHook(["records"]),
			/** @type {SyncHook<[Compilation, Records]>} */
			record: new SyncHook(["compilation", "records"]),

			/** @type {SyncHook<[]>} */
			beforeModuleAssets: new SyncHook([]),
			/** @type {SyncBailHook<[], boolean | void>} */
			shouldGenerateChunkAssets: new SyncBailHook([]),
			/** @type {SyncHook<[]>} */
			beforeChunkAssets: new SyncHook([]),
			// TODO in the next major release: remove
			/** @deprecated */
			additionalChunkAssets:
				/** @type {FakeHook<Pick<AsyncSeriesHook<[Chunks]>, "tap" | "tapAsync" | "tapPromise" | "name">>} */
				(
					createProcessAssetsHook(
						"additionalChunkAssets",
						Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
						() => [this.chunks],
						"DEP_WEBPACK_COMPILATION_ADDITIONAL_CHUNK_ASSETS"
					)
				),

			// TODO in the next major release: deprecate
			/** @deprecated */
			additionalAssets:
				/** @type {FakeHook<Pick<AsyncSeriesHook<[]>, "tap" | "tapAsync" | "tapPromise" | "name">>} */
				(
					createProcessAssetsHook(
						"additionalAssets",
						Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
						() => []
					)
				),
			// TODO in the next major release: remove
			/** @deprecated */
			optimizeChunkAssets:
				/** @type {FakeHook<Pick<AsyncSeriesHook<[Chunks]>, "tap" | "tapAsync" | "tapPromise" | "name">>} */
				(
					createProcessAssetsHook(
						"optimizeChunkAssets",
						Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE,
						() => [this.chunks],
						"DEP_WEBPACK_COMPILATION_OPTIMIZE_CHUNK_ASSETS"
					)
				),
			// TODO in the next major release: remove
			/** @deprecated */
			afterOptimizeChunkAssets:
				/** @type {FakeHook<Pick<AsyncSeriesHook<[Chunks]>, "tap" | "tapAsync" | "tapPromise" | "name">>} */
				(
					createProcessAssetsHook(
						"afterOptimizeChunkAssets",
						Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE + 1,
						() => [this.chunks],
						"DEP_WEBPACK_COMPILATION_AFTER_OPTIMIZE_CHUNK_ASSETS"
					)
				),
			// TODO in the next major release: deprecate
			/** @deprecated */
			optimizeAssets: processAssetsHook,
			// TODO in the next major release: deprecate
			/** @deprecated */
			afterOptimizeAssets: afterProcessAssetsHook,

			processAssets: processAssetsHook,
			afterProcessAssets: afterProcessAssetsHook,
			/**
			 * @type {AsyncSeriesHook<[CompilationAssets]>}
			 * @since 5.8.0
			 */
			processAdditionalAssets: new AsyncSeriesHook(["assets"]),

			/** @type {SyncBailHook<[], boolean | void>} */
			needAdditionalSeal: new SyncBailHook([]),
			/** @type {AsyncSeriesHook<[]>} */
			afterSeal: new AsyncSeriesHook([]),

			/** @type {SyncWaterfallHook<[RenderManifestEntry[], RenderManifestOptions]>} */
			renderManifest: new SyncWaterfallHook(["result", "options"]),

			/**
			 * Called with source written in one language that a module emits inside
			 * another - CSS or HTML reaching the bundle as a JavaScript string
			 * literal today - before it is embedded; return the (possibly
			 * transformed) source, e.g. a minified one. `info.type` says which
			 * language it is, so one tap serves every pair; no asset carries this
			 * source, so an asset-level minimizer cannot reach it.
			 * @type {AsyncSeriesWaterfallHook<[Source, EmbeddedSourceInfo]>}
			 * @since 5.110.0
			 */
			renderEmbeddedSource: new AsyncSeriesWaterfallHook(["source", "info"]),
			/**
			 * Called while hashing a module that embeds such a source. Module hashes
			 * are taken before code generation, so a `renderEmbeddedSource` tap must
			 * write whatever it varies on into the hash, or the codegen cache
			 * replays output from before its options changed.
			 * @type {SyncHook<[Module, Hash]>}
			 * @since 5.110.0
			 */
			embeddedSourceHash: new SyncHook(["module", "hash"]),

			/** @type {SyncHook<[Hash]>} */
			fullHash: new SyncHook(["hash"]),
			/** @type {SyncHook<[Chunk, Hash, ChunkHashContext]>} */
			chunkHash: new SyncHook(["chunk", "chunkHash", "ChunkHashContext"]),
			/**
			 * Called once per chunk, after chunk ids are assigned, to add the chunks whose
			 * hashes its output reads, e.g. because it names their files. `createHash`
			 * hashes those first and their hashes go into this chunk's JavaScript hashes.
			 * @type {SyncHook<[Chunk, Set<Chunk>]>}
			 * @since 5.113.0
			 */
			chunkHashDependencies: new SyncHook(["chunk", "dependencies"]),

			/** @type {SyncHook<[Built, string]>} */
			moduleAsset: new SyncHook(["module", "filename"]),
			/** @type {SyncHook<[Chunk, string]>} */
			chunkAsset: new SyncHook(["chunk", "filename"]),

			/** @type {SyncWaterfallHook<[string, PathData, AssetInfo | undefined]>} */
			assetPath: new SyncWaterfallHook(["path", "options", "assetInfo"]),

			/** @type {SyncBailHook<[], boolean | void>} */
			needAdditionalPass: new SyncBailHook([]),

			/** @type {SyncHook<[Compiler, string, number]>} */
			childCompiler: new SyncHook([
				"childCompiler",
				"compilerName",
				"compilerIndex"
			]),

			/** @type {SyncBailHook<[string, LogEntry], boolean | void>} */
			log: new SyncBailHook(["origin", "logEntry"]),

			/** @type {SyncWaterfallHook<[Error[]]>} */
			processWarnings: new SyncWaterfallHook(["warnings"]),
			/** @type {SyncWaterfallHook<[Error[]]>} */
			processErrors: new SyncWaterfallHook(["errors"]),

			/** @type {HookMap<SyncHook<[Partial<NormalizedStatsOptions>, CreateStatsOptionsContext]>>} */
			statsPreset: new HookMap(() => new SyncHook(["options", "context"])),
			/** @type {SyncHook<[Partial<NormalizedStatsOptions>, CreateStatsOptionsContext]>} */
			statsNormalize: new SyncHook(["options", "context"]),
			/** @type {SyncHook<[StatsFactory, NormalizedStatsOptions]>} */
			statsFactory: new SyncHook(["statsFactory", "options"]),
			/** @type {SyncHook<[StatsPrinter, NormalizedStatsOptions]>} */
			statsPrinter: new SyncHook(["statsPrinter", "options"]),

			/**
			 * Gets normal module loader.
			 * @deprecated
			 * @returns {SyncHook<[AnyLoaderContext, NormalModule]>} normal module loader hook
			 */
			get normalModuleLoader() {
				return getNormalModuleLoader();
			}
		});
		/** @type {string=} */
		this.name = undefined;
		/** @type {number | undefined} */
		this.startTime = undefined;
		/** @type {number | undefined} */
		this.endTime = undefined;
		/** @type {Compiler} */
		this.compiler = compiler;
		this.resolverFactory = compiler.resolverFactory;
		/** @type {InputFileSystem} */
		this.inputFileSystem =
			/** @type {InputFileSystem} */
			(compiler.inputFileSystem);
		/** @type {FileSystemInfo} */
		this.fileSystemInfo = new FileSystemInfo(this.inputFileSystem, {
			unmanagedPaths: compiler.unmanagedPaths,
			managedPaths: compiler.managedPaths,
			immutablePaths: compiler.immutablePaths,
			logger: this.getLogger("webpack.FileSystemInfo"),
			hashFunction: /** @type {HashFunction} */ (
				compiler.options.output.hashFunction
			)
		});
		const { fileTimestamps, contextTimestamps } = getWatchTimeInfo(compiler);
		if (fileTimestamps) {
			this.fileSystemInfo.addFileTimestamps(fileTimestamps, true);
		}
		if (contextTimestamps) {
			this.fileSystemInfo.addContextTimestamps(contextTimestamps, true);
		}
		/** @type {ValueCacheVersions} */
		this.valueCacheVersions = new Map();
		/** @type {RequestShortener} */
		this.requestShortener = compiler.requestShortener;
		/** @type {string} */
		this.compilerPath = compiler.compilerPath;

		this.logger = this.getLogger("webpack.Compilation");

		const options = /** @type {WebpackOptions} */ (compiler.options);
		this.options = options;
		// module graph reuse needs the previous build of the same watching
		const Incremental = compiler.watchMode ? getIncremental() : undefined;
		const previous = Incremental && Incremental.getPrevious(compiler);
		// TODO in the next major release: remove `outputOptions`, `bail` and `profile`
		/**
		 * @deprecated use `compilation.options.output` instead
		 * @type {OutputOptionsWithDefaults}
		 */
		this.outputOptions = options && options.output;
		/**
		 * @deprecated use `compilation.options.bail` instead
		 * @type {boolean}
		 */
		this.bail = (options && options.bail) || false;
		/**
		 * @deprecated use `compilation.options.profile` instead
		 * @type {boolean}
		 */
		this.profile = (options && options.profile) || false;

		/** @type {CompilationParams} */
		this.params = params;
		/** @type {MainTemplate} */
		this.mainTemplate = new MainTemplate(this.options.output, this);
		/** @type {ChunkTemplate} */
		this.chunkTemplate = new ChunkTemplate(this.options.output, this);
		/** @type {RuntimeTemplate} */
		this.runtimeTemplate = new RuntimeTemplate(
			this,
			this.options.output,
			this.requestShortener
		);
		/** @type {ModuleTemplates} */
		this.moduleTemplates = {
			javascript: new ModuleTemplate(this.runtimeTemplate, this)
		};
		defineRemovedModuleTemplates(this.moduleTemplates);

		// We need to think how implement types here
		/** @type {ModuleMemCaches | undefined} */
		this.moduleMemCaches = undefined;
		/** @type {ModuleMemCaches | undefined} */
		this.moduleMemCaches2 = undefined;
		/** @type {ModuleGraph} */
		this.moduleGraph = new ModuleGraph();
		/** @type {ChunkGraph} */
		this.chunkGraph = new ChunkGraph(
			this.moduleGraph,
			this.options.output.hashFunction
		);
		/** @type {CodeGenerationResults | undefined} */
		this.codeGenerationResults = undefined;
		/**
		 * What `renderEmbeddedSource` returned, by module and by language pair and
		 * text. Never shared between modules: a returned source may carry a map,
		 * which names the module it came from.
		 * @type {Map<Module, Map<string, Source>>}
		 * @private
		 */
		this._embeddedSources = new Map();
		/**
		 * Embedded source seen this pass that the hook has not been run over yet.
		 * @type {Map<Module, Map<string, { source: Source, info: EmbeddedSourceInfo, jobModule: Module }>>}
		 * @private
		 */
		this._pendingEmbeddedSources = new Map();
		/**
		 * The module whose code generation is currently running - the outer one
		 * when a generator runs nested, as `ConcatenatedModule` does.
		 * @type {Module | undefined}
		 * @private
		 */
		this._generatingModule = undefined;

		/** @type {AsyncQueue<Module, Module, Module>} */
		this.processDependenciesQueue = new AsyncQueue({
			name: "processDependencies",
			parallelism: options.parallelism || 100,
			processor: this._processModuleDependencies.bind(this)
		});
		/** @type {AsyncQueue<Module, string, Module>} */
		this.addModuleQueue = new AsyncQueue({
			name: "addModule",
			parent: this.processDependenciesQueue,
			getKey: (module) => module.identifier(),
			processor: this._addModule.bind(this)
		});
		/** @type {AsyncQueue<FactorizeModuleOptions, string, Module | ModuleFactoryResult>} */
		this.factorizeQueue = new AsyncQueue({
			name: "factorize",
			parent: this.addModuleQueue,
			processor: this._factorizeModule.bind(this)
		});
		/** @type {AsyncQueue<Module, Module, Module>} */
		this.buildQueue = new AsyncQueue({
			name: "build",
			parent: this.factorizeQueue,
			processor: this._buildModule.bind(this)
		});
		/** @type {AsyncQueue<Module, Module, Module>} */
		this.rebuildQueue = new AsyncQueue({
			name: "rebuild",
			parallelism: options.parallelism || 100,
			processor: this._rebuildModule.bind(this)
		});

		/**
		 * Modules in value are building during the build of Module in key.
		 * Means value blocking key from finishing.
		 * Needed to detect build cycles.
		 * @type {WeakMap<Module, Set<Module>>}
		 */
		this.creatingModuleDuringBuild = new WeakMap();

		/** @type {Map<Exclude<ChunkName, null>, EntryData>} */
		this.entries = new Map();
		/** @type {EntryData} */
		this.globalEntry = {
			dependencies: [],
			includeDependencies: [],
			options: {
				name: undefined
			}
		};
		/** @type {Map<string, Entrypoint>} */
		this.entrypoints = new Map();
		/** @type {Entrypoint[]} */
		this.asyncEntrypoints = [];
		/** @type {Chunks} */
		this.chunks = new Set();
		/** @type {ChunkGroup[]} */
		this.chunkGroups = [];
		/** @type {Map<string, ChunkGroup>} */
		this.namedChunkGroups = new Map();
		/** @type {Map<string, Chunk>} */
		this.namedChunks = new Map();
		/** @type {Set<Module>} */
		this.modules = new Set(
			previous
				? /** @type {Incremental} */ (previous._incremental).modules
				: undefined
		);
		if (this._backCompat) {
			arrayToSetDeprecation(this.chunks, "Compilation.chunks");
			arrayToSetDeprecation(this.modules, "Compilation.modules");
		}
		/** @type {Map<string, Module>} */
		const modulesByIdentifier = new Map();
		/**
		 * @private
		 * @type {Map<string, Module>}
		 */
		this._modules = modulesByIdentifier;
		// a rebuild starts with every kept module: `forEach` allocates no iterator results
		this.modules.forEach((module) => {
			modulesByIdentifier.set(module.identifier(), module);
		});
		// `Watching` sets it once a watcher covers what this build read
		this._watched = false;
		/** @type {Incremental | undefined} */
		this._incremental = Incremental
			? new Incremental(this, previous, this._modules)
			: undefined;
		/** @type {Records | null} */
		this.records = null;
		/** @type {string[]} */
		this.additionalChunkAssets = [];
		/** @type {CompilationAssets} */
		this.assets = {};
		/** @type {Map<string, AssetInfo>} */
		this.assetsInfo = new Map();
		/** @type {Map<string, Map<string, Set<string>>>} */
		this._assetsRelatedIn = new Map();
		/** @type {Map<string, Set<Chunk>> | undefined} */
		this._assetToChunkIndex = undefined;
		/** @type {Map<string, Set<Chunk>> | undefined} */
		this._assetToChunkAuxiliaryIndex = undefined;
		/** @type {Map<Chunk, ReadonlySet<Chunk>> | undefined} */
		this._chunkHashDependencies = undefined;
		/** @type {ChunkHashOrder | undefined} */
		this._chunkHashOrder = undefined;
		/** @type {Error[]} */
		this.errors = [];
		/** @type {Error[]} */
		this.warnings = [];
		/**
		 * Chunk names already warned about for holding "?" or "#", kept across reseals.
		 * @type {Set<string> | undefined}
		 */
		this._warnedChunkNames = undefined;
		// Hints reported with `performance.hints: "stats"` - surfaced in stats
		// only, so they neither fail the build nor count as warnings.
		/** @type {Error[]} */
		this.hints = [];
		/** @type {Compilation[]} */
		this.children = [];
		/** @type {Map<string, LogEntry[]>} */
		this.logging = new Map();
		/** @type {Map<DependencyConstructor, ModuleFactory>} */
		this.dependencyFactories = new Map();
		/** @type {DependencyTemplates} */
		this.dependencyTemplates = new DependencyTemplates(
			this.options.output.hashFunction
		);
		/** @type {Record<string, number>} */
		this.childrenCounters = {};
		/** @type {Set<number> | null} */
		this.usedChunkIds = null;
		/** @type {Set<number> | null} */
		this.usedModuleIds = null;
		/** @type {boolean} */
		this.needAdditionalPass = false;
		/** @type {Set<ModuleWithRestoreFromUnsafeCache>} */
		this._restoredUnsafeCacheModuleEntries = new Set();
		/** @type {Map<string, ModuleWithRestoreFromUnsafeCache>} */
		this._restoredUnsafeCacheEntries = new Map();
		/** @type {Set<Module>} */
		this._unsafeCacheMissModules = new Set();
		/** @type {WeakSet<Module>} */
		this.builtModules = new WeakSet();
		// a module whose dependency failed to resolve reports nothing for it now,
		// but will once the target exists, which needs no module to be rebuilt
		/** @type {Set<Module>} */
		this._modulesWithUnresolvedDependencies = new Set();
		/** @type {WeakSet<Module>} */
		this.codeGeneratedModules = new WeakSet();
		/** @type {WeakSet<Module>} */
		this.buildTimeExecutedModules = new WeakSet();
		/** @type {Set<string>} */
		this.emittedAssets = new Set();
		/** @type {Set<string>} */
		this.comparedForEmitAssets = new Set();
		/** @type {FileSystemDependencies} */
		this.fileDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		this.contextDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		this.missingDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		this.buildDependencies = new LazySet();
		/** @type {FileSystemDependencies} */
		this.optionalBuildDependencies = new LazySet();
		// TODO in the next major release: remove
		/**
		 * @deprecated
		 * @type {{ add: (item: string) => FileSystemDependencies }}
		 */
		this.compilationDependencies = {
			add: deprecate(
				/**
				 * Handles the add callback for this hook.
				 * @param {string} item item
				 * @returns {FileSystemDependencies} file dependencies
				 */
				(item) => this.fileDependencies.add(item),
				"Compilation.compilationDependencies is deprecated (used Compilation.fileDependencies instead)",
				"DEP_WEBPACK_COMPILATION_COMPILATION_DEPENDENCIES"
			)
		};

		/** @type {CacheFacade} */
		this._modulesCache = this.getCache("Compilation/modules");
		/** @type {CacheFacade} */
		this._assetsCache = this.getCache("Compilation/assets");
		/** @type {CacheFacade} */
		this._codeGenerationCache = this.getCache("Compilation/codeGeneration");
		// WHY: a watch rebuild keeps module objects, so this answers what the cache
		// answers for the same key, without building the key from the identifier
		// and asking each of its stages for every module.
		/** @type {WeakMap<Module, RememberedCodeGeneration> | undefined} */
		this._rememberedCodeGenerations = undefined;
		const cacheOptions = this.options.cache;
		// `maxMemoryGenerations: 0` keeps nothing in memory between builds
		// a child compiler is usually created anew for each build
		this._remembersCodeGenerations = Boolean(
			cacheOptions &&
			!compiler.isChild() &&
			(cacheOptions.type !== "filesystem" ||
				cacheOptions.maxMemoryGenerations !== 0)
		);
		/** @type {PendingRuntimeModule[] | undefined} */
		this._pendingRuntimeModules = undefined;

		const unsafeCache = options.module.unsafeCache;
		/** @type {boolean} */
		this._unsafeCache = Boolean(unsafeCache);
		/** @type {UnsafeCachePredicate} */
		this._unsafeCachePredicate =
			typeof unsafeCache === "function" ? unsafeCache : () => true;
		/** @type {ResolutionChangeLog | undefined} */
		// WHY: a custom predicate may reject modules on purpose, to factorize them
		// again on every build; the default one only rejects files that may change.
		this._resolutionChangeLog =
			typeof unsafeCache === "function" &&
			unsafeCache === require("./config/defaults").defaultUnsafeCache
				? getResolutionChangeLog(compiler)
				: undefined;
		/** @type {number} */
		this._resolutionBuild =
			this._resolutionChangeLog !== undefined
				? this._resolutionChangeLog.build
				: 0;

		/** @type {LazyMake} */
		this._lazyMake = new LazyMake(this);
		/** @type {SealRecord | undefined} the previous build's seal, while this build may reuse it */
		this._previousSeal = undefined;
		if (previous !== undefined) {
			this._previousSeal = previous._sealRecord;
			previous._sealRecord = undefined;
		}
		/** @type {SealRecord | undefined} this build's seal, for the next one */
		this._sealRecord = undefined;
		/** @type {SealActivity | undefined} what the seal reuse check read, once it found the previous seal reusable */
		this._sealActivity = undefined;
		/** @type {boolean} true once this build's seal copied the previous one's chunks instead of creating them */
		this._sealReused = false;
		/** @type {[Error[], Error[]] | undefined} the errors and warnings reported before a seal an additional seal may discard */
		this._diagnosticsBeforeSeal = undefined;
		/** @type {[Error[], Error[]] | undefined} the errors and warnings a discarded seal reported, until the next seal reports them again */
		this._discardedDiagnostics = undefined;
		/** @type {ChunkGraph | undefined} the reused seal's chunk graph, until this build's modules are hashed */
		this._reusedChunkGraph = undefined;
		/** @type {Set<Module> | true | undefined} set while chunk optimization runs: the modules whose size it read */
		this._sizeReadModules = undefined;
		// set once no module may be added; what is refused then is no build error
		this._queuesStopped = false;
	}

	getStats() {
		return new Stats(this);
	}

	/**
	 * Creates a stats options.
	 * @param {string | boolean | StatsOptions | undefined} optionsOrPreset stats option value
	 * @param {CreateStatsOptionsContext=} context context
	 * @returns {NormalizedStatsOptions} normalized options
	 */
	createStatsOptions(optionsOrPreset, context = {}) {
		if (typeof optionsOrPreset === "boolean") {
			optionsOrPreset = {
				preset: !optionsOrPreset ? "none" : "normal"
			};
		} else if (typeof optionsOrPreset === "string") {
			optionsOrPreset = { preset: optionsOrPreset };
		}
		if (typeof optionsOrPreset === "object" && optionsOrPreset !== null) {
			// We use this method of shallow cloning this object to include
			// properties in the prototype chain
			/** @type {Partial<NormalizedStatsOptions>} */
			const options = {};
			for (const key in optionsOrPreset) {
				options[key] = optionsOrPreset[/** @type {keyof StatsOptions} */ (key)];
			}
			if (options.preset !== undefined) {
				this.hooks.statsPreset.for(options.preset).call(options, context);
			}
			this.hooks.statsNormalize.call(options, context);
			return /** @type {NormalizedStatsOptions} */ (options);
		}
		/** @type {Partial<NormalizedStatsOptions>} */
		const options = {};
		this.hooks.statsNormalize.call(options, context);
		return /** @type {NormalizedStatsOptions} */ (options);
	}

	/**
	 * Creates a stats factory.
	 * @param {NormalizedStatsOptions} options options
	 * @returns {StatsFactory} the stats factory
	 */
	createStatsFactory(options) {
		const StatsFactory = getStatsFactory();
		const statsFactory = new StatsFactory();
		this.hooks.statsFactory.call(statsFactory, options);
		return statsFactory;
	}

	/**
	 * Creates a stats printer.
	 * @param {NormalizedStatsOptions} options options
	 * @returns {StatsPrinter} the stats printer
	 */
	createStatsPrinter(options) {
		const StatsPrinter = getStatsPrinter();
		const statsPrinter = new StatsPrinter();
		this.hooks.statsPrinter.call(statsPrinter, options);
		return statsPrinter;
	}

	/**
	 * Returns the cache facade instance.
	 * @param {string} name cache name
	 * @returns {CacheFacade} the cache facade instance
	 */
	getCache(name) {
		return this.compiler.getCache(name);
	}

	/**
	 * Returns a logger with that name.
	 * @param {string | (() => string)} name name of the logger, or function called once to get the logger name
	 * @returns {Logger} a logger with that name
	 */
	getLogger(name) {
		if (!name) {
			throw new TypeError("Compilation.getLogger(name) called without a name");
		}
		/** @type {LogEntry[] | undefined} */
		let logEntries;
		return new Logger(
			(type, args) => {
				if (typeof name === "function") {
					name = name();
					if (!name) {
						throw new TypeError(
							"Compilation.getLogger(name) called with a function not returning a name"
						);
					}
				}
				/** @type {LogEntry["trace"]} */
				let trace;
				switch (type) {
					case LogType.warn:
					case LogType.error:
					case LogType.trace:
						trace = ErrorHelpers.cutOffLoaderExecution(
							/** @type {string} */ (new Error("Trace").stack)
						)
							.split("\n")
							.slice(3);
						break;
				}
				/** @type {LogEntry} */
				const logEntry = {
					time: Date.now(),
					type,
					args,
					trace
				};
				/* eslint-disable no-console */
				if (this.hooks.log.call(name, logEntry) === undefined) {
					if (
						logEntry.type === LogType.profileEnd &&
						typeof console.profileEnd === "function"
					) {
						console.profileEnd(
							`[${name}] ${
								/** @type {NonNullable<LogEntry["args"]>} */ (logEntry.args)[0]
							}`
						);
					}
					if (logEntries === undefined) {
						logEntries = this.logging.get(name);
						if (logEntries === undefined) {
							logEntries = [];
							this.logging.set(name, logEntries);
						}
					}
					logEntries.push(logEntry);
					if (
						logEntry.type === LogType.profile &&
						typeof console.profile === "function"
					) {
						console.profile(
							`[${name}] ${
								/** @type {NonNullable<LogEntry["args"]>} */
								(logEntry.args)[0]
							}`
						);
					}
					/* eslint-enable no-console */
				}
			},
			(childName) => {
				if (typeof name === "function") {
					if (typeof childName === "function") {
						return this.getLogger(() => {
							if (typeof name === "function") {
								name = name();
								if (!name) {
									throw new TypeError(
										"Compilation.getLogger(name) called with a function not returning a name"
									);
								}
							}
							if (typeof childName === "function") {
								childName = childName();
								if (!childName) {
									throw new TypeError(
										"Logger.getChildLogger(name) called with a function not returning a name"
									);
								}
							}
							return `${name}/${childName}`;
						});
					}
					return this.getLogger(() => {
						if (typeof name === "function") {
							name = name();
							if (!name) {
								throw new TypeError(
									"Compilation.getLogger(name) called with a function not returning a name"
								);
							}
						}
						return `${name}/${childName}`;
					});
				}
				if (typeof childName === "function") {
					return this.getLogger(() => {
						if (typeof childName === "function") {
							childName = childName();
							if (!childName) {
								throw new TypeError(
									"Logger.getChildLogger(name) called with a function not returning a name"
								);
							}
						}
						return `${name}/${childName}`;
					});
				}
				return this.getLogger(`${name}/${childName}`);
			}
		);
	}

	/**
	 * Adds the provided module to the compilation.
	 * @param {Module} module module to be added that was created
	 * @param {ModuleCallback} callback returns the module in the compilation,
	 * it could be the passed one (if new), or an already existing in the compilation
	 * @returns {void}
	 */
	addModule(module, callback) {
		this.addModuleQueue.add(module, callback);
	}

	/**
	 * Adds the provided module to the compilation.
	 * @param {Module} module module to be added that was created
	 * @param {ModuleCallback} callback returns the module in the compilation,
	 * it could be the passed one (if new), or an already existing in the compilation
	 * @returns {void}
	 */
	_addModule(module, callback) {
		const identifier = module.identifier();
		const alreadyAddedModule = this._modules.get(identifier);
		if (alreadyAddedModule) {
			if (this._incremental !== undefined && alreadyAddedModule !== module) {
				this._incremental.adoptFactoryResult(alreadyAddedModule, module);
			}
			return callback(null, alreadyAddedModule);
		}

		const currentProfile = this.options.profile
			? this.moduleGraph.getProfile(module)
			: undefined;
		if (currentProfile !== undefined) {
			currentProfile.markRestoringStart();
		}

		this._modulesCache.get(
			identifier,
			null,
			(err, /** @type {Module | undefined} */ cacheModule) => {
				if (err) return callback(new (getModuleRestoreError())(module, err));
				// an addition already under way when the queues stopped: a sealed
				// compilation takes no new module, as nothing would build it
				if (this._queuesStopped) {
					return callback(new (getQueueStoppedError())());
				}

				if (currentProfile !== undefined) {
					currentProfile.markRestoringEnd();
					currentProfile.markIntegrationStart();
				}

				if (cacheModule) {
					cacheModule.updateCacheModule(module);

					module = cacheModule;
				}
				this._modules.set(identifier, module);
				this.modules.add(module);
				if (this._backCompat) {
					ModuleGraph.setModuleGraphForModule(module, this.moduleGraph);
				}
				if (currentProfile !== undefined) {
					currentProfile.markIntegrationEnd();
				}
				callback(null, module);
			}
		);
	}

	/**
	 * Fetches a module from a compilation by its identifier
	 * @param {Module} module the module provided
	 * @returns {Module} the module requested
	 */
	getModule(module) {
		const identifier = module.identifier();
		return /** @type {Module} */ (this._modules.get(identifier));
	}

	/**
	 * Attempts to search for a module by its identifier
	 * @param {string} identifier identifier (usually path) for module
	 * @returns {Module | undefined} attempt to search for module and return it, else undefined
	 */
	findModule(identifier) {
		return this._modules.get(identifier);
	}

	/**
	 * Schedules a build of the module object
	 * @param {Module} module module to be built
	 * @param {ModuleCallback} callback the callback
	 * @returns {void}
	 */
	buildModule(module, callback) {
		this.buildQueue.add(module, callback);
	}

	/**
	 * Builds the module object
	 * @param {Module} module module to be built
	 * @param {ModuleCallback} callback the callback
	 * @returns {void}
	 */
	_buildModule(module, callback) {
		const currentProfile = this.options.profile
			? this.moduleGraph.getProfile(module)
			: undefined;
		if (currentProfile !== undefined) {
			currentProfile.markBuildingStart();
		}

		module.needBuild(
			{
				compilation: this,
				fileSystemInfo: this.fileSystemInfo,
				valueCacheVersions: this.valueCacheVersions
			},
			(err, needBuild) => {
				if (err) return callback(err);
				// the make hook failed while the check ran: the build is abandoned
				if (this._queuesStopped) {
					return callback(new (getQueueStoppedError())());
				}

				if (!needBuild) {
					if (currentProfile !== undefined) {
						currentProfile.markBuildingEnd();
					}
					if (
						this._incremental !== undefined &&
						this._incremental.deferStillValid(module)
					) {
						return callback();
					}
					replayOptimizationBailouts(this.moduleGraph, module);
					if (this._incremental !== undefined) {
						this._incremental.reportStillValid(module);
					} else {
						this.hooks.stillValidModule.call(module);
					}
					return callback();
				}

				this.hooks.buildModule.call(module);
				this.builtModules.add(module);
				// checked again by the next build that reports, even when this one is dropped
				dependencyReportCacheTokens.delete(module);
				recordSummarizedDependencies(this.compiler, module);
				module.build(
					this.options,
					this,
					this.resolverFactory.get("normal", module.resolveOptions),
					this.inputFileSystem,
					(err) => {
						if (currentProfile !== undefined) {
							currentProfile.markBuildingEnd();
						}
						if (err) {
							this.hooks.failedModule.call(module, err);
							return callback(err);
						}
						replayOptimizationBailouts(this.moduleGraph, module);
						if (
							this._incremental !== undefined &&
							this._incremental.isReplaced()
						) {
							// WHY: its loader may have handled the error of what it couldn't
							// run here, so the fresh compilation must not restore the result.
							module.invalidateBuild();
							this.hooks.succeedModule.call(module);
							return callback();
						}
						if (currentProfile !== undefined) {
							currentProfile.markStoringStart();
						}
						this._modulesCache.store(
							module.identifier(),
							null,
							module,
							(err) => {
								if (currentProfile !== undefined) {
									currentProfile.markStoringEnd();
								}
								if (err) {
									this.hooks.failedModule.call(
										module,
										/** @type {WebpackError} */ (err)
									);
									return callback(new (getModuleStoreError())(module, err));
								}
								this.hooks.succeedModule.call(module);
								return callback();
							}
						);
					}
				);
			}
		);
	}

	/**
	 * Process module dependencies.
	 * @param {Module} module to be processed for deps
	 * @param {ModuleCallback} callback callback to be triggered
	 * @returns {void}
	 */
	processModuleDependencies(module, callback) {
		this.processDependenciesQueue.add(module, callback);
	}

	/**
	 * Process module dependencies non recursive.
	 * @param {Module} module to be processed for deps
	 * @returns {void}
	 */
	processModuleDependenciesNonRecursive(module) {
		/**
		 * Process dependencies block.
		 * @param {DependenciesBlock} block block
		 */
		const processDependenciesBlock = (block) => {
			if (block.dependencies) {
				let i = 0;
				for (const dep of block.dependencies) {
					this.moduleGraph.setParents(dep, block, module, i++);
				}
			}
			for (const b of block.blocks || []) processDependenciesBlock(b);
		};

		processDependenciesBlock(module);
	}

	/**
	 * Process module dependencies.
	 * @param {Module} module to be processed for deps
	 * @param {ModuleCallback} callback callback to be triggered
	 * @returns {void}
	 */
	_processModuleDependencies(module, callback) {
		const incremental = this._incremental;
		if (
			incremental !== undefined &&
			incremental.retainedModules !== undefined &&
			incremental.retainedModules.has(module) &&
			!this.builtModules.has(module)
		) {
			return callback();
		}
		/** @type {{ factory: ModuleFactory, dependencies: Dependency[], context: string | undefined, originModule: Module | null }[]} */
		const sortedDependencies = [];
		/** @type {boolean} */
		const hasLowPriorityDependencies = module.dependencies.some(
			Dependency.isLowPriorityDependency
		);

		// lazy barrel: defer re-export targets of side-effect-free modules
		const hasLazyDependencies = this._lazyMake.classify(module);

		/** @type {DependenciesBlock} */
		let currentBlock;

		/** @type {Map<ModuleFactory, Map<string, Dependency[]>>} */
		let dependencies;
		/** @type {DependencyConstructor} */
		let factoryCacheKey;
		/** @type {ModuleFactory} */
		let factoryCacheKey2;
		/** @typedef {Map<string, Dependency[]>} FactoryCacheValue */
		/** @type {FactoryCacheValue | undefined} */
		let factoryCacheValue;
		/** @type {string} */
		let listCacheKey1;
		/** @type {string} */
		let listCacheKey2;
		/** @type {Dependency[]} */
		let listCacheValue;

		let inProgressSorting = 1;
		let inProgressTransitive = 1;
		// a flag, not -1 in the counter: later loop increments lift -1 back up
		let transitiveFailed = false;

		/**
		 * On dependencies sorted.
		 * @param {WebpackError=} err error
		 * @returns {void}
		 */
		const onDependenciesSorted = (err) => {
			if (err) return callback(err);

			// early exit without changing parallelism back and forth
			if (sortedDependencies.length === 0 && inProgressTransitive === 1) {
				return callback();
			}

			// This is nested so we need to allow one additional task
			this.processDependenciesQueue.increaseParallelism();

			/** @type {ModuleCallback} */
			const onModuleCreated = (err) => {
				// In V8, the Error objects keep a reference to the functions on the stack. These warnings &
				// errors are created inside closures that keep a reference to the Compilation, so errors are
				// leaking the Compilation object.
				if (err && (this.options.bail || this._queuesStopped)) {
					// refused once sealed: nothing builds it, so the tree fails too
					if (transitiveFailed) return;
					transitiveFailed = true;
					// eslint-disable-next-line no-self-assign
					err.stack = err.stack;
					onTransitiveTasksFinished(err);
					return;
				}
				if (--inProgressTransitive === 0 && !transitiveFailed) {
					onTransitiveTasksFinished();
				}
			};
			for (const item of sortedDependencies) {
				if (transitiveFailed) break;
				inProgressTransitive++;
				this.handleModuleCreation(item, onModuleCreated);
			}
			if (--inProgressTransitive === 0 && !transitiveFailed) {
				onTransitiveTasksFinished();
			}
		};

		/**
		 * On transitive tasks finished.
		 * @param {WebpackError=} err error
		 * @returns {void}
		 */
		const onTransitiveTasksFinished = (err) => {
			if (err) return callback(err);
			this.processDependenciesQueue.decreaseParallelism();

			return callback();
		};

		/**
		 * Process dependency.
		 * @param {Dependency} dep dependency
		 * @param {number} index index in block
		 * @returns {void}
		 */
		const processDependency = (dep, index) => {
			this.moduleGraph.setParents(dep, currentBlock, module, index);
			if (hasLazyDependencies && this._lazyMake.isLazy(dep)) return;

			if (this._unsafeCache) {
				try {
					const unsafeCachedModule = unsafeCacheDependencies.get(dep);
					if (unsafeCachedModule === null) return;
					if (unsafeCachedModule !== undefined) {
						const resolution = trackedResolutions.get(dep);
						// once sealed, a tracked request is refused as it was before tracking
						if (
							resolution !== undefined &&
							(this._queuesStopped || !this._checkTrackedResolution(resolution))
						) {
							unsafeCacheDependencies.delete(dep);
							trackedResolutions.delete(dep);
							this._unsafeCacheMissModules.add(module);
							processDependencyForResolving(dep);
							return;
						}
						if (resolution !== undefined && this._incremental !== undefined) {
							this._incremental.addResolutionProbes(module, {
								fileDependencies: resolution.fileDependencies,
								contextDependencies: resolution.contextDependencies,
								missingDependencies: resolution.missingDependencies,
								resource: getIncremental().resolvedPath(unsafeCachedModule),
								originDirectory: getIncremental().contextDirectory(module),
								cacheable: true,
								dependency: dep
							});
						}
						if (
							this._restoredUnsafeCacheModuleEntries.has(unsafeCachedModule)
						) {
							this._handleExistingModuleFromUnsafeCache(
								module,
								dep,
								unsafeCachedModule
							);
							this._lazyMake.unlazyForDependency(
								unsafeCachedModule,
								dep,
								sortedDependencies
							);
							return;
						}
						const identifier = unsafeCachedModule.identifier();
						const cachedModule =
							this._restoredUnsafeCacheEntries.get(identifier);
						if (cachedModule !== undefined) {
							// update unsafe cache to new module
							unsafeCacheDependencies.set(dep, cachedModule);
							this._handleExistingModuleFromUnsafeCache(
								module,
								dep,
								cachedModule
							);
							this._lazyMake.unlazyForDependency(
								cachedModule,
								dep,
								sortedDependencies
							);
							return;
						}
						inProgressSorting++;
						/**
						 * Uses the module the cache holds for the dependency, or resolves it again.
						 * @param {Error | null | undefined} err error
						 * @param {ModuleWithRestoreFromUnsafeCache | undefined} cachedModule cached module
						 * @returns {void}
						 */
						const onCachedModule = (err, cachedModule) => {
							if (err) {
								if (inProgressSorting <= 0) return;
								inProgressSorting = -1;
								onDependenciesSorted(/** @type {WebpackError} */ (err));
								return;
							}
							// The module is gone, so the dependency resolves again and the
							// parent's memo cache, which skipped it as unsafe, is recomputed.
							const resolveAgain = () => {
								unsafeCacheDependencies.delete(dep);
								this._unsafeCacheMissModules.add(module);
								processDependencyForResolving(dep);
								if (--inProgressSorting === 0) onDependenciesSorted();
							};
							try {
								if (cachedModule === undefined) return resolveAgain();
								if (!this._restoredUnsafeCacheEntries.has(identifier)) {
									const data = unsafeCacheData.get(cachedModule);
									if (data === undefined) return resolveAgain();
									if (cachedModule !== unsafeCachedModule) {
										unsafeCacheDependencies.set(dep, cachedModule);
									}
									// only a module that can restore itself has unsafe cache data
									/** @type {Required<ModuleWithRestoreFromUnsafeCache>} */
									(cachedModule).restoreFromUnsafeCache(
										data,
										this.params.normalModuleFactory,
										this.params
									);
									this._restoredUnsafeCacheEntries.set(
										identifier,
										cachedModule
									);
									this._restoredUnsafeCacheModuleEntries.add(cachedModule);
									if (!this.modules.has(cachedModule)) {
										inProgressTransitive++;
										this._handleNewModuleFromUnsafeCache(
											module,
											dep,
											cachedModule,
											(err) => {
												if (err) {
													if (transitiveFailed) return;
													transitiveFailed = true;
													return onTransitiveTasksFinished(err);
												}
												if (--inProgressTransitive === 0 && !transitiveFailed) {
													return onTransitiveTasksFinished();
												}
											}
										);
										if (--inProgressSorting === 0) onDependenciesSorted();
										return;
									}
								}
								if (unsafeCachedModule !== cachedModule) {
									unsafeCacheDependencies.set(dep, cachedModule);
								}
								this._handleExistingModuleFromUnsafeCache(
									module,
									dep,
									cachedModule
								); // a3
								this._lazyMake.unlazyForDependency(
									cachedModule,
									dep,
									sortedDependencies
								);
							} catch (err) {
								if (inProgressSorting <= 0) return;
								inProgressSorting = -1;
								onDependenciesSorted(/** @type {WebpackError} */ (err));
								return;
							}
							if (--inProgressSorting === 0) onDependenciesSorted();
						};
						this._modulesCache.get(
							identifier,
							null,
							(
								err,
								/** @type {ModuleWithRestoreFromUnsafeCache | undefined} */ cachedModule
							) => {
								if (
									err ||
									cachedModule === undefined ||
									this._restoredUnsafeCacheEntries.has(identifier) ||
									!unsafeCacheData.has(cachedModule)
								) {
									return onCachedModule(err, cachedModule);
								}
								// a module restored from the cache skips the factory, which prepares its type
								this.params.normalModuleFactory._prepareModuleType(
									cachedModule.type,
									(err) => onCachedModule(err, cachedModule)
								);
							}
						);
						return;
					}
				} catch (err) {
					// eslint-disable-next-line no-console
					console.error(err);
				}
			}
			processDependencyForResolving(dep);
		};

		/**
		 * Process dependency for resolving.
		 * @param {Dependency} dep dependency
		 * @returns {void}
		 */
		const processDependencyForResolving = (dep) => {
			const resourceIdent = dep.getResourceIdentifier();
			if (resourceIdent !== undefined && resourceIdent !== null) {
				const category = dep.category;
				const constructor =
					/** @type {DependencyConstructor} */
					(dep.constructor);
				if (factoryCacheKey === constructor) {
					// Fast path 1: same constructor as prev item
					if (listCacheKey1 === category && listCacheKey2 === resourceIdent) {
						// Super fast path 1: also same resource
						listCacheValue.push(dep);
						return;
					}
				} else {
					const factory = this.dependencyFactories.get(constructor);
					if (factory === undefined) {
						throw new Error(
							`No module factory available for dependency type: ${constructor.name}`
						);
					}
					if (factoryCacheKey2 === factory) {
						// Fast path 2: same factory as prev item
						factoryCacheKey = constructor;
						if (listCacheKey1 === category && listCacheKey2 === resourceIdent) {
							// Super fast path 2: also same resource
							listCacheValue.push(dep);
							return;
						}
					} else {
						// Slow path
						if (factoryCacheKey2 !== undefined) {
							// Archive last cache entry
							if (dependencies === undefined) dependencies = new Map();
							dependencies.set(
								factoryCacheKey2,
								/** @type {FactoryCacheValue} */ (factoryCacheValue)
							);
							factoryCacheValue = dependencies.get(factory);
							if (factoryCacheValue === undefined) {
								factoryCacheValue = new Map();
							}
						} else {
							factoryCacheValue = new Map();
						}
						factoryCacheKey = constructor;
						factoryCacheKey2 = factory;
					}
				}
				// Here webpack is using heuristic that assumes
				// mostly esm dependencies would be used
				// so we don't allocate extra string for them
				const cacheKey =
					category === Dependency.ESM_CATEGORY
						? resourceIdent
						: `${category}${resourceIdent}`;
				let list = /** @type {FactoryCacheValue} */ (factoryCacheValue).get(
					cacheKey
				);
				if (list === undefined) {
					/** @type {FactoryCacheValue} */
					(factoryCacheValue).set(cacheKey, (list = []));
					const newItem = {
						factory: factoryCacheKey2,
						dependencies: list,
						context: dep.getContext(),
						originModule: module
					};
					if (hasLowPriorityDependencies) {
						let insertIndex = sortedDependencies.length;
						while (insertIndex > 0) {
							const item = sortedDependencies[insertIndex - 1];
							const isAllLowPriorityDependencies = item.dependencies.every(
								Dependency.isLowPriorityDependency
							);
							if (isAllLowPriorityDependencies) {
								insertIndex--;
							} else {
								break;
							}
						}
						sortedDependencies.splice(insertIndex, 0, newItem);
					} else {
						sortedDependencies.push(newItem);
					}
				}
				list.push(dep);
				listCacheKey1 = category;
				listCacheKey2 = resourceIdent;
				listCacheValue = list;
			}
		};

		try {
			/** @type {DependenciesBlock[]} */
			const queue = [module];
			do {
				const block = /** @type {DependenciesBlock} */ (queue.pop());
				if (block.dependencies) {
					currentBlock = block;
					let i = 0;
					for (const dep of block.dependencies) processDependency(dep, i++);
				}
				for (const b of block.blocks || []) queue.push(b);
			} while (queue.length !== 0);
		} catch (err) {
			return callback(/** @type {WebpackError} */ (err));
		}

		if (--inProgressSorting === 0) onDependenciesSorted();
	}

	/**
	 * Handle new module from unsafe cache.
	 * @private
	 * @param {Module} originModule original module
	 * @param {Dependency} dependency dependency
	 * @param {Module} module cached module
	 * @param {Callback} callback callback
	 */
	_handleNewModuleFromUnsafeCache(originModule, dependency, module, callback) {
		const moduleGraph = this.moduleGraph;

		moduleGraph.setResolvedModule(originModule, dependency, module);

		moduleGraph.setIssuerIfUnset(
			module,
			originModule !== undefined ? originModule : null
		);

		this._modules.set(module.identifier(), module);
		this.modules.add(module);
		if (this._backCompat) {
			ModuleGraph.setModuleGraphForModule(module, this.moduleGraph);
		}

		this._handleModuleBuildAndDependencies(
			originModule,
			module,
			true,
			false,
			[dependency],
			callback
		);
	}

	/**
	 * Checks a cached resolution, valid in the previous build, against the files changed since.
	 * A valid one adds the paths it read to this compilation, so they stay watched.
	 * @private
	 * @param {TrackedResolution} resolution the cached resolution
	 * @returns {boolean} true, when the cached resolution is still valid
	 */
	_checkTrackedResolution(resolution) {
		const log = /** @type {ResolutionChangeLog} */ (this._resolutionChangeLog);
		const checkedBuild = resolution.checkedBuild;
		if (checkedBuild === log.build) return true;
		const changes = log.changes;
		// a resolution missing from the previous build had its paths unwatched
		if (
			changes === undefined ||
			checkedBuild !== log.build - 1 ||
			log.watchedBuild !== checkedBuild
		) {
			return false;
		}
		const { fileDependencies, contextDependencies, missingDependencies } =
			resolution;
		for (const path of changes) {
			if (
				(fileDependencies !== undefined && fileDependencies.has(path)) ||
				(contextDependencies !== undefined && contextDependencies.has(path)) ||
				(missingDependencies !== undefined && missingDependencies.has(path))
			) {
				return false;
			}
		}
		resolution.checkedBuild = log.build;
		if (fileDependencies !== undefined) {
			this.fileDependencies.addAll(fileDependencies);
		}
		if (contextDependencies !== undefined) {
			this.contextDependencies.addAll(contextDependencies);
		}
		if (missingDependencies !== undefined) {
			this.missingDependencies.addAll(missingDependencies);
		}
		return true;
	}

	/**
	 * Handle existing module from unsafe cache.
	 * @private
	 * @param {Module} originModule original modules
	 * @param {Dependency} dependency dependency
	 * @param {Module} module cached module
	 */
	_handleExistingModuleFromUnsafeCache(originModule, dependency, module) {
		const moduleGraph = this.moduleGraph;

		moduleGraph.setResolvedModule(originModule, dependency, module);
	}

	/**
	 * Processes the provided factorize module option.
	 * @param {FactorizeModuleOptions} options options
	 * @param {ModuleOrModuleFactoryResultCallback} callback callback
	 * @returns {void}
	 */
	_factorizeModule(
		{
			currentProfile,
			factory,
			dependencies,
			originModule,
			factoryResult,
			contextInfo,
			context
		},
		callback
	) {
		if (currentProfile !== undefined) {
			currentProfile.markFactoryStart();
		}
		factory.create(
			{
				contextInfo: {
					issuer: originModule
						? /** @type {NameForCondition} */ (originModule.nameForCondition())
						: "",
					issuerLayer: originModule ? originModule.layer : null,
					compiler: this.compiler.name,
					...contextInfo
				},
				resolveOptions: originModule ? originModule.resolveOptions : undefined,
				context:
					context ||
					(originModule
						? /** @type {string} */ (originModule.context)
						: this.compiler.context),
				dependencies
			},
			(err, result) => {
				if (result) {
					// TODO in the next major release: remove
					// For backward-compat
					if (result.module === undefined && result instanceof Module) {
						result = {
							module: result
						};
					}
					if (this._incremental !== undefined) {
						const {
							fileDependencies,
							contextDependencies,
							missingDependencies
						} = result;
						this._incremental.addResolutionProbes(
							originModule || dependencies[0],
							{
								fileDependencies,
								contextDependencies,
								missingDependencies,
								resource:
									result.module && getIncremental().resolvedPath(result.module),
								originDirectory:
									getIncremental().contextDirectory(originModule),
								cacheable: result.cacheable !== false,
								dependency: dependencies[0]
							}
						);
					}
					if (!factoryResult) {
						const {
							fileDependencies,
							contextDependencies,
							missingDependencies
						} = result;
						if (fileDependencies) {
							this.fileDependencies.addAll(fileDependencies);
						}
						if (contextDependencies) {
							this.contextDependencies.addAll(contextDependencies);
						}
						if (missingDependencies) {
							this.missingDependencies.addAll(missingDependencies);
						}
					}
				}
				if (err) {
					const notFoundError = new (getModuleNotFoundError())(
						originModule,
						toError(err),
						/** @type {DependencyLocation} */
						(dependencies.map((d) => d.loc).find(Boolean))
					);
					return callback(notFoundError, factoryResult ? result : undefined);
				}
				if (!result) {
					return callback();
				}

				if (currentProfile !== undefined) {
					currentProfile.markFactoryEnd();
				}

				callback(null, factoryResult ? result : result.module);
			}
		);
	}

	/**
	 * Processes the provided module callback.
	 * @overload
	 * @param {FactorizeModuleOptions & { factoryResult?: false }} options options
	 * @param {ModuleCallback} callback callback
	 * @returns {void}
	 */
	/**
	 * Processes the provided module factory result callback.
	 * @overload
	 * @param {FactorizeModuleOptions & { factoryResult: true }} options options
	 * @param {ModuleFactoryResultCallback} callback callback
	 * @returns {void}
	 */
	/**
	 * Processes the provided |.
	 * @param {FactorizeModuleOptions & { factoryResult?: false } | FactorizeModuleOptions & { factoryResult: true }} options options
	 * @param {ModuleCallback | ModuleFactoryResultCallback} callback callback
	 */
	factorizeModule(options, callback) {
		this.factorizeQueue.add(
			options,
			/** @type {ModuleOrModuleFactoryResultCallback} */
			(callback)
		);
	}

	/**
	 * Defines the handle module creation options type used by this module.
	 * @typedef {object} HandleModuleCreationOptions
	 * @property {ModuleFactory} factory
	 * @property {Dependency[]} dependencies
	 * @property {Module | null} originModule
	 * @property {Partial<ModuleFactoryCreateDataContextInfo>=} contextInfo
	 * @property {string=} context
	 * @property {boolean=} recursive recurse into dependencies of the created module
	 * @property {boolean=} connectOrigin connect the resolved module with the origin module
	 * @property {boolean=} checkCycle check the cycle dependencies of the created module
	 */

	/**
	 * Handle module creation.
	 * @param {HandleModuleCreationOptions} options options object
	 * @param {ModuleCallback} callback callback
	 * @returns {void}
	 */
	handleModuleCreation(
		{
			factory,
			dependencies,
			originModule,
			contextInfo,
			context,
			recursive = true,
			connectOrigin = recursive,
			checkCycle = !recursive
		},
		callback
	) {
		const moduleGraph = this.moduleGraph;
		if (this._incremental !== undefined && (!originModule || !connectOrigin)) {
			this._incremental.addRootDependencies(
				dependencies,
				context,
				(contextInfo && contextInfo.issuerLayer) || undefined,
				originModule
			);
		}

		const currentProfile = this.options.profile
			? new ModuleProfile()
			: undefined;

		this.factorizeModule(
			{
				currentProfile,
				factory,
				dependencies,
				factoryResult: true,
				originModule,
				contextInfo,
				context
			},
			(err, factoryResult) => {
				// Loader-created modules have no origin connection to resolve again.
				// Preserve their resolution dependencies in the caller's build snapshot.
				if (
					factoryResult &&
					!connectOrigin &&
					originModule &&
					originModule.buildInfo &&
					this.buildQueue.isProcessing(originModule)
				) {
					for (const key of /** @type {const} */ ([
						"fileDependencies",
						"contextDependencies",
						"missingDependencies"
					])) {
						const dependencies = factoryResult[key];
						if (dependencies) {
							/** @type {FileSystemDependencies | undefined} */
							let target = originModule.buildInfo[key];
							if (target === undefined) {
								originModule.buildInfo[key] = target = new LazySet();
							}
							target.addAll(dependencies);
						}
					}
				}
				// WHY: a kept origin skips mapped dependencies when it compares
				// references, so one that no longer maps to a module must flag it
				const forgetUnsafeCacheMapping = () => {
					if (!originModule) return;
					for (const dependency of dependencies) {
						if (unsafeCacheDependencies.delete(dependency)) {
							this._unsafeCacheMissModules.add(originModule);
						}
					}
				};
				const applyFactoryResultDependencies = () => {
					const { fileDependencies, contextDependencies, missingDependencies } =
						/** @type {ModuleFactoryResult} */ (factoryResult);
					if (fileDependencies) {
						this.fileDependencies.addAll(fileDependencies);
					}
					if (contextDependencies) {
						this.contextDependencies.addAll(contextDependencies);
					}
					if (missingDependencies) {
						this.missingDependencies.addAll(missingDependencies);
					}
				};
				if (err) {
					this._lazyMake.settle(dependencies);
					if (this._queuesStopped) return callback(err);
					if (factoryResult) applyFactoryResultDependencies();
					if (originModule) {
						this._modulesWithUnresolvedDependencies.add(originModule);
					}
					forgetUnsafeCacheMapping();
					if (dependencies.every((d) => d.optional)) {
						this.warnings.push(err);
						return callback();
					}
					this.errors.push(err);
					if (originModule && this._incremental !== undefined) {
						this._incremental.retryError(err, originModule);
					}
					return callback(err);
				}

				const newModule =
					/** @type {ModuleFactoryResult} */
					(factoryResult).module;

				if (
					!newModule ||
					this._lazyMake.skipEsmSideEffectFreeImports(newModule, dependencies)
				) {
					this._lazyMake.settle(dependencies);
					applyFactoryResultDependencies();
					forgetUnsafeCacheMapping();
					return callback();
				}
				if (currentProfile !== undefined) {
					moduleGraph.setProfile(newModule, currentProfile);
				}

				this.addModule(newModule, (err, _module) => {
					if (err) {
						this._lazyMake.settle(dependencies);
						if (this._queuesStopped) return callback(err);
						applyFactoryResultDependencies();
						if (!err.module) {
							err.module = _module;
						}
						this.errors.push(err);

						return callback(err);
					}

					const module =
						/** @type {ModuleWithRestoreFromUnsafeCache} */
						(_module);

					let unsafeCacheable =
						this._unsafeCache &&
						/** @type {ModuleFactoryResult} */
						(factoryResult).cacheable !== false &&
						Boolean(module.restoreFromUnsafeCache);
					/** @type {TrackedResolution | undefined} */
					let resolution;
					if (unsafeCacheable && !this._unsafeCachePredicate(module)) {
						const log = this._resolutionChangeLog;
						// an entry dependency outlives the compiler's builds, so tracking it
						// would keep the last module graph alive after `close()`
						if (log === undefined || originModule === null) {
							unsafeCacheable = false;
						} else {
							applyFactoryResultDependencies();
							const {
								fileDependencies,
								contextDependencies,
								missingDependencies
							} = /** @type {ModuleFactoryResult} */ (factoryResult);
							resolution = {
								fileDependencies,
								contextDependencies,
								missingDependencies,
								checkedBuild: log.build
							};
						}
					}
					if (unsafeCacheable) {
						const unsafeCacheableModule = module;
						// A parent kept from the last build skips mapped dependencies when
						// it compares references, so a newly or otherwise mapped one must flag it.
						const keptOrigin =
							originModule !== null && !this.builtModules.has(originModule)
								? originModule
								: null;
						for (const dependency of dependencies) {
							if (
								keptOrigin !== null &&
								unsafeCacheDependencies.get(dependency) !==
									unsafeCacheableModule
							) {
								this._unsafeCacheMissModules.add(keptOrigin);
							}
							moduleGraph.setResolvedModule(
								connectOrigin ? originModule : null,
								dependency,
								unsafeCacheableModule
							);
							unsafeCacheDependencies.set(dependency, unsafeCacheableModule);
							if (resolution !== undefined) {
								trackedResolutions.set(dependency, resolution);
							}
						}
						// a resolution resolved again may bring new factory meta, such as side effects
						if (
							resolution !== undefined ||
							!unsafeCacheData.has(unsafeCacheableModule)
						) {
							unsafeCacheData.set(
								unsafeCacheableModule,
								unsafeCacheableModule.getUnsafeCacheData()
							);
						}
					} else {
						applyFactoryResultDependencies();
						forgetUnsafeCacheMapping();
						for (const dependency of dependencies) {
							moduleGraph.setResolvedModule(
								connectOrigin ? originModule : null,
								dependency,
								module
							);
						}
					}

					moduleGraph.setIssuerIfUnset(
						module,
						originModule !== undefined ? originModule : null
					);
					if (module !== newModule && currentProfile !== undefined) {
						const otherProfile = moduleGraph.getProfile(module);
						if (otherProfile !== undefined) {
							currentProfile.mergeInto(otherProfile);
						} else {
							moduleGraph.setProfile(module, currentProfile);
						}
					}

					// WHY: building it here would run its build queue hooks before
					// `make` scans the kept modules; a hook that waits for another
					// module would wait for good. `loadModule` reads the source right after.
					if (
						recursive &&
						this._incremental !== undefined &&
						this._incremental.defersBuild(module)
					) {
						this._lazyMake.settle(dependencies);
						return callback(null, module);
					}
					this._handleModuleBuildAndDependencies(
						originModule,
						module,
						recursive,
						checkCycle,
						dependencies,
						callback
					);
					// whoever waits for it can wait for its build from here on
					this._lazyMake.settle(dependencies);
				});
			}
		);
	}

	/**
	 * Removes each module whose build never ran, as a failed build queue hook leaves it, so its importers get no module, as when `addModule` fails.
	 * Seal reads what a build records; a module that a later attempt built stays.
	 * @private
	 * @returns {void}
	 */
	_dropUnbuiltModules() {
		const moduleGraph = this.moduleGraph;
		for (const module of this.modules) {
			if (module.buildInfo !== undefined) continue;
			// removing the visited connection keeps iterating the set
			for (const connection of moduleGraph.getIncomingConnections(module)) {
				const { dependency } = connection;
				// a copied connection shares its dependency, which maps to one only
				if (
					dependency &&
					moduleGraph.getConnection(dependency) === connection
				) {
					moduleGraph.removeConnection(dependency);
				}
			}
			this.modules.delete(module);
			this._modules.delete(module.identifier());
			// a later import adds a module again, or it would get this one back
			this.addModuleQueue.invalidate(module);
		}
	}

	/**
	 * Handle module build and dependencies.
	 * @private
	 * @param {Module | null} originModule original module
	 * @param {Module} module module
	 * @param {boolean} recursive true if make it recursive, otherwise false
	 * @param {boolean} checkCycle true if need to check cycle, otherwise false
	 * @param {Dependency[]} dependencies the dependencies that resolved to the module (lazy barrel)
	 * @param {ModuleCallback} callback callback
	 * @returns {void}
	 */
	_handleModuleBuildAndDependencies(
		originModule,
		module,
		recursive,
		checkCycle,
		dependencies,
		callback
	) {
		// Check for cycles when build is trigger inside another build
		/** @type {Set<Module> | undefined} */
		let creatingModuleDuringBuildSet;
		if (
			checkCycle &&
			this.buildQueue.isProcessing(/** @type {Module} */ (originModule))
		) {
			// Track build dependency
			creatingModuleDuringBuildSet = this.creatingModuleDuringBuild.get(
				/** @type {Module} */
				(originModule)
			);
			if (creatingModuleDuringBuildSet === undefined) {
				/** @type {Set<Module>} */
				creatingModuleDuringBuildSet = new Set();
				this.creatingModuleDuringBuild.set(
					/** @type {Module} */
					(originModule),
					creatingModuleDuringBuildSet
				);
			}
			creatingModuleDuringBuildSet.add(module);

			// When building is blocked by another module
			// search for a cycle, cancel the cycle by throwing
			// an error (otherwise this would deadlock)
			const blockReasons = this.creatingModuleDuringBuild.get(module);
			if (blockReasons !== undefined) {
				const set = new Set(blockReasons);
				for (const item of set) {
					const blockReasons = this.creatingModuleDuringBuild.get(item);
					if (blockReasons !== undefined) {
						for (const m of blockReasons) {
							if (m === module) {
								return callback(new (getBuildCycleError())(module));
							}
							set.add(m);
						}
					}
				}
			}
		}

		this.buildModule(module, (err) => {
			if (creatingModuleDuringBuildSet !== undefined) {
				creatingModuleDuringBuildSet.delete(module);
			}
			if (err) {
				if (this._queuesStopped) return callback(err);
				if (!err.module) {
					err.module = module;
				}
				this.errors.push(err);

				return callback(err);
			}

			if (!recursive) {
				this.processModuleDependenciesNonRecursive(module);
				callback(null, module);
				return;
			}

			// lazy barrel: on the first call the module is unclassified, so this only
			// records the ids and `processModuleDependencies` replays them. Later the
			// module is built and never re-walked, so the targets are built here.
			const unlazyItems = this._lazyMake.request(module, dependencies);

			if (unlazyItems !== undefined) {
				let inProgress = unlazyItems.length + 1; // +1 = the module's own dep processing
				let errored = false;
				/**
				 * @param {(WebpackError | null)=} err error
				 * @returns {void}
				 */
				const onJobDone = (err) => {
					if (errored) return;
					if (err) {
						errored = true;
						return callback(err);
					}
					if (--inProgress === 0) callback(null, module);
				};
				for (const item of unlazyItems) {
					this.handleModuleCreation(item, (err) => {
						onJobDone(
							err && (this.options.bail || this._queuesStopped) ? err : null
						);
					});
				}
				if (this.processDependenciesQueue.isProcessing(module)) {
					onJobDone();
				} else {
					this.processModuleDependencies(module, onJobDone);
				}
			} else {
				// This avoids deadlocks for circular dependencies
				if (this.processDependenciesQueue.isProcessing(module)) {
					return callback(null, module);
				}

				this.processModuleDependencies(module, (err) => {
					if (err) {
						return callback(err);
					}
					callback(null, module);
				});
			}
		});
	}

	/**
	 * Builds the imports that lazy barrels still defer although they run, once make requests nothing else.
	 * @param {(err?: WebpackError | null) => void} callback signals when nothing is left to build
	 * @returns {void}
	 */
	_finishLazyMake(callback) {
		const items = this._lazyMake.requestUnprovided();
		if (items === undefined) return callback();
		asyncLib.each(
			items,
			(item, callback) => {
				this.handleModuleCreation(item, (err) => {
					callback(
						err && (this.options.bail || this._queuesStopped) ? err : null
					);
				});
			},
			(err) => {
				if (err) return callback(/** @type {WebpackError} */ (err));
				// a `finishMake` tap may have looked these up while they had no connection
				for (const { originModule } of items) {
					this.moduleGraph._flushUnassignedConnections(originModule);
				}
				// the built modules may request names from other barrels
				this._finishLazyMake(callback);
			}
		);
	}

	/**
	 * Adds the provided string to the compilation.
	 * @param {string} context context string path
	 * @param {Dependency} dependency dependency used to create Module chain
	 * @param {ModuleCallback} callback callback for when module chain is complete
	 * @returns {void} will throw if dependency instance is not a valid Dependency
	 */
	addModuleChain(context, dependency, callback) {
		return this.addModuleTree({ context, dependency }, callback);
	}

	/**
	 * Adds the provided object to the compilation.
	 * @param {object} options options
	 * @param {string} options.context context string path
	 * @param {Dependency} options.dependency dependency used to create Module chain
	 * @param {Partial<ModuleFactoryCreateDataContextInfo>=} options.contextInfo additional context info for the root module
	 * @param {ModuleCallback} callback callback for when module chain is complete
	 * @returns {void} will throw if dependency instance is not a valid Dependency
	 */
	addModuleTree({ context, dependency, contextInfo }, callback) {
		if (
			typeof dependency !== "object" ||
			dependency === null ||
			!dependency.constructor
		) {
			return callback(new (getInvalidDependencyError())());
		}
		const Dep =
			/** @type {DependencyConstructor} */
			(dependency.constructor);
		const moduleFactory = this.dependencyFactories.get(Dep);
		if (!moduleFactory) {
			return callback(
				new (getMissingDependencyFactoryError())(dependency.constructor.name)
			);
		}

		this.handleModuleCreation(
			{
				factory: moduleFactory,
				dependencies: [dependency],
				originModule: null,
				contextInfo,
				context
			},
			(err, result) => {
				// refused once sealed: no module will ever be rendered for it
				if (err && this._queuesStopped) return callback(err);
				if (err && this.options.bail) {
					callback(err);
					this.buildQueue.stop();
					this.rebuildQueue.stop();
					this.processDependenciesQueue.stop();
					this.factorizeQueue.stop();
				} else if (!err && result) {
					callback(null, result);
				} else {
					callback();
				}
			}
		);
	}

	/**
	 * Adds the provided string to the compilation.
	 * @param {string} context context path for entry
	 * @param {Dependency} entry entry dependency that should be followed
	 * @param {string | EntryOptions} optionsOrName options or deprecated name of entry
	 * @param {ModuleCallback} callback callback function
	 * @returns {void} returns
	 */
	addEntry(context, entry, optionsOrName, callback) {
		// TODO in the next major release: remove
		const options =
			typeof optionsOrName === "object"
				? optionsOrName
				: { name: optionsOrName };

		this._addEntryItem(context, entry, "dependencies", options, callback);
	}

	/**
	 * Adds the provided string to the compilation.
	 * @param {string} context context path for entry
	 * @param {Dependency} dependency dependency that should be followed
	 * @param {EntryOptions} options options
	 * @param {ModuleCallback} callback callback function
	 * @returns {void} returns
	 */
	addInclude(context, dependency, options, callback) {
		this._addEntryItem(
			context,
			dependency,
			"includeDependencies",
			options,
			callback
		);
	}

	/**
	 * Adds the provided string to the compilation.
	 * @param {string} context context path for entry
	 * @param {Dependency} entry entry dependency that should be followed
	 * @param {"dependencies" | "includeDependencies"} target type of entry
	 * @param {EntryOptions} options options
	 * @param {ModuleCallback} callback callback function
	 * @returns {void} returns
	 */
	_addEntryItem(context, entry, target, options, callback) {
		const { name } = options;
		/** @type {EntryData | undefined} */
		let entryData =
			name !== undefined ? this.entries.get(name) : this.globalEntry;
		if (entryData === undefined) {
			entryData = {
				dependencies: [],
				includeDependencies: [],
				options: {
					name: undefined,
					...options
				}
			};
			entryData[target].push(entry);
			this.entries.set(
				/** @type {NonNullable<EntryOptions["name"]>} */
				(name),
				entryData
			);
		} else {
			entryData[target].push(entry);
			for (const key_ of Object.keys(options)) {
				const key = /** @type {keyof EntryOptions} */ (key_);
				if (options[key] === undefined) continue;
				if (entryData.options[key] === options[key]) continue;
				if (
					Array.isArray(entryData.options[key]) &&
					Array.isArray(options[key]) &&
					arrayEquals(entryData.options[key], options[key])
				) {
					continue;
				}
				if (entryData.options[key] === undefined) {
					/** @type {EntryOptions[keyof EntryOptions]} */
					(entryData.options[key]) = options[key];
				} else {
					const ConflictingEntryOptionError = getConflictingEntryOptionError();
					return callback(
						new ConflictingEntryOptionError(
							key,
							entryData.options[key],
							options[key]
						)
					);
				}
			}
		}

		this.hooks.addEntry.call(entry, options);

		const incremental = this._incremental;
		if (
			incremental !== undefined &&
			incremental.retainEntryDependency(
				entry,
				context,
				entryData.options.layer || undefined
			)
		) {
			const module = /** @type {Module} */ (this.moduleGraph.getModule(entry));
			// WHY: the callback gets the entry built, as `addModuleTree` hands it
			// over; a `make` tap may wait for it, so it can't wait for `make`.
			/**
			 * @param {WebpackError} err error building the retained entry
			 * @returns {void}
			 */
			const fail = (err) => {
				this.hooks.failedEntry.call(entry, options, err);
				callback(err);
			};
			return this.buildModule(module, (err) => {
				if (err) return fail(err);
				incremental.retainEntry(entry, options, module);
				if (!this.builtModules.has(module)) return callback(null, module);
				this.processModuleDependencies(module, (err) => {
					if (err) return fail(err);
					callback(null, module);
				});
			});
		}

		this.addModuleTree(
			{
				context,
				dependency: entry,
				contextInfo: entryData.options.layer
					? { issuerLayer: entryData.options.layer }
					: undefined
			},
			(err, module) => {
				if (err) {
					this.hooks.failedEntry.call(entry, options, err);
					return callback(err);
				}
				if (incremental !== undefined) incremental.addedEntry(entry);
				this.hooks.succeedEntry.call(
					entry,
					options,
					/** @type {Module} */
					(module)
				);
				return callback(null, module);
			}
		);
	}

	/**
	 * Processes the provided module.
	 * @param {Module} module module to be rebuilt
	 * @param {ModuleCallback} callback callback when module finishes rebuilding
	 * @returns {void}
	 */
	rebuildModule(module, callback) {
		this.rebuildQueue.add(module, callback);
	}

	/**
	 * Processes the provided module.
	 * @param {Module} module module to be rebuilt
	 * @param {ModuleCallback} callback callback when module finishes rebuilding
	 * @returns {void}
	 */
	_rebuildModule(module, callback) {
		this.hooks.rebuildModule.call(module);
		const oldDependencies = [...module.dependencies];
		const oldBlocks = [...module.blocks];
		module.invalidateBuild();
		this.buildQueue.invalidate(module);
		this.buildModule(module, (err) => {
			if (err) {
				return this.hooks.finishRebuildingModule.callAsync(module, (err2) => {
					if (err2) {
						callback(
							makeWebpackError(err2, "Compilation.hooks.finishRebuildingModule")
						);
						return;
					}
					callback(err);
				});
			}

			this.processDependenciesQueue.invalidate(module);
			this.moduleGraph.unfreeze();
			this.processModuleDependencies(module, (err) => {
				if (err) return callback(err);
				this.removeReasonsOfDependencyBlock(module, {
					dependencies: oldDependencies,
					blocks: oldBlocks
				});
				this.hooks.finishRebuildingModule.callAsync(module, (err2) => {
					if (err2) {
						callback(
							makeWebpackError(err2, "Compilation.hooks.finishRebuildingModule")
						);
						return;
					}
					callback(null, module);
				});
			});
		});
	}

	/**
	 * Returns the requests a lazy barrel still defers, which neither render nor
	 * report what they would once requested, though no connection changes.
	 * @private
	 * @param {Module} module the module
	 * @returns {string | undefined} the deferred requests as one key, if any
	 */
	_getLazyRequests(module) {
		const lazyRequests = this._lazyMake.getLazyRequests(module);
		return lazyRequests && JSON.stringify([...lazyRequests]);
	}

	/**
	 * Compute affected modules.
	 * @private
	 * @param {Set<Module>} modules modules
	 */
	_computeAffectedModules(modules) {
		const moduleMemCacheCache = this.compiler.moduleMemCaches;
		if (!moduleMemCacheCache) return;
		if (!this.moduleMemCaches) {
			this.moduleMemCaches = new Map();
			this.moduleGraph.setModuleMemCaches(this.moduleMemCaches);
		}
		const { moduleGraph, moduleMemCaches } = this;
		// WHY: a graph forked from the previous build holds the connections its
		// `finishMake` left, which it compared right after; it connected nothing later,
		// or it isn't forked. Only a module rewired since then can differ.
		const forkRewired = moduleGraph._rewiredModules;
		/** @type {Set<Module>} */
		const affectedModules = new Set();
		/** @type {Set<Module>} */
		const infectedModules = new Set();
		let statNew = 0;
		let statChanged = 0;
		let statUnchanged = 0;
		let statReferencesChanged = 0;
		let statWithoutBuild = 0;

		/**
		 * Compute references.
		 * @param {Module} module module
		 * @returns {WeakReferences | undefined} references
		 */
		const computeReferences = (module) => {
			/** @type {WeakReferences | undefined} */
			let references;
			let count = 0;
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				const d = connection.dependency;
				const m = connection.module;
				if (!d || !m || unsafeCacheDependencies.has(d)) continue;
				if (references === undefined) references = new WeakMap();
				references.set(d, m);
				count++;
			}
			if (references !== undefined) referenceCounts.set(references, count);
			return references;
		};

		/**
		 * Compares references.
		 * @param {Module} module the module
		 * @param {WeakReferences | undefined} references references
		 * @returns {boolean} true, when the references differ
		 */
		const compareReferences = (module, references) => {
			let count = 0;
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				const d = connection.dependency;
				if (!d) continue;
				const entry = references === undefined ? undefined : references.get(d);
				if (entry === connection.module) {
					count++;
				} else if (entry !== undefined || !unsafeCacheDependencies.has(d)) {
					return false;
				}
			}
			return (
				count ===
				(references === undefined ? 0 : referenceCounts.get(references))
			);
		};

		// WHY: counts the modules the cache holds, instead of copying them into a
		// set of modules without one, which costs a set of every module per build.
		let cachedModules = 0;
		for (const [module, cachedMemCache] of moduleMemCacheCache) {
			if (modules.has(module)) {
				cachedModules++;
				const buildInfo = module.buildInfo;
				if (buildInfo) {
					const lazyRequests = this._getLazyRequests(module);
					if (cachedMemCache.buildInfo !== buildInfo) {
						// use a new one
						const memCache = createMemCache();
						moduleMemCaches.set(module, memCache);
						affectedModules.add(module);
						cachedMemCache.buildInfo = buildInfo;
						cachedMemCache.references = computeReferences(module);
						cachedMemCache.lazyRequests = lazyRequests;
						cachedMemCache.memCache = memCache;
						statChanged++;
					} else if (
						((forkRewired === undefined || forkRewired.has(module)) &&
							!compareReferences(module, cachedMemCache.references)) ||
						cachedMemCache.lazyRequests !== lazyRequests ||
						this._unsafeCacheMissModules.has(module)
					) {
						// use a new one
						const memCache = createMemCache();
						moduleMemCaches.set(module, memCache);
						affectedModules.add(module);
						cachedMemCache.references = computeReferences(module);
						cachedMemCache.lazyRequests = lazyRequests;
						cachedMemCache.memCache = memCache;
						statReferencesChanged++;
					} else {
						// keep the old mem cache
						moduleMemCaches.set(module, cachedMemCache.memCache);
						statUnchanged++;
					}
				} else {
					infectedModules.add(module);
					moduleMemCacheCache.delete(module);
					statWithoutBuild++;
				}
			} else {
				moduleMemCacheCache.delete(module);
			}
		}

		for (const module of cachedModules === modules.size ? [] : modules) {
			// the loop above gave every cached module a mem cache or infected it
			if (moduleMemCaches.has(module) || infectedModules.has(module)) continue;
			const buildInfo = module.buildInfo;
			if (buildInfo) {
				// create a new entry
				const memCache = createMemCache();
				moduleMemCacheCache.set(module, {
					buildInfo,
					references: computeReferences(module),
					lazyRequests: this._getLazyRequests(module),
					memCache
				});
				moduleMemCaches.set(module, memCache);
				affectedModules.add(module);
				statNew++;
			} else {
				infectedModules.add(module);
				statWithoutBuild++;
			}
		}

		/** @type {Set<Module>} */
		const directOnlyInfectedModules = new Set();
		for (const module of infectedModules) {
			for (const [
				referencingModule,
				connections
			] of moduleGraph.getIncomingConnectionsByOriginModule(module)) {
				if (!referencingModule) continue;
				if (infectedModules.has(referencingModule)) continue;
				const type = reduceAffectType(connections);
				if (!type) continue;
				if (type === true) {
					directOnlyInfectedModules.add(referencingModule);
				} else {
					infectedModules.add(referencingModule);
				}
			}
		}
		for (const module of directOnlyInfectedModules) infectedModules.add(module);
		/** @type {Set<Module>} */
		const directOnlyAffectModules = new Set();
		for (const module of affectedModules) {
			for (const [
				referencingModule,
				connections
			] of moduleGraph.getIncomingConnectionsByOriginModule(module)) {
				if (!referencingModule) continue;
				if (infectedModules.has(referencingModule)) continue;
				if (affectedModules.has(referencingModule)) continue;
				const type = reduceAffectType(connections);
				if (!type) continue;
				if (type === true) {
					directOnlyAffectModules.add(referencingModule);
				} else {
					affectedModules.add(referencingModule);
				}
				const memCache = createMemCache();
				const cache =
					/** @type {ModuleMemCachesItem} */
					(moduleMemCacheCache.get(referencingModule));
				cache.memCache = memCache;
				moduleMemCaches.set(referencingModule, memCache);
			}
		}
		for (const module of directOnlyAffectModules) affectedModules.add(module);
		// what changes from here on, `_computeAffectedModulesWithChunkGraph` compares again
		moduleGraph._rewiredModules = new Set();
		this.logger.log(
			`${Math.round(
				(100 * (affectedModules.size + infectedModules.size)) /
					this.modules.size
			)}% (${affectedModules.size} affected + ${
				infectedModules.size
			} infected of ${
				this.modules.size
			}) modules flagged as affected (${statNew} new modules, ${statChanged} changed, ${statReferencesChanged} references changed, ${statUnchanged} unchanged, ${statWithoutBuild} were not built)`
		);
	}

	_computeAffectedModulesWithChunkGraph() {
		const { moduleMemCaches } = this;
		if (!moduleMemCaches) return;
		/** @type {ModuleMemCaches} */
		const moduleMemCaches2 = new Map();
		this.moduleMemCaches2 = moduleMemCaches2;
		const { moduleGraph, chunkGraph } = this;
		/** @type {MemCacheKey<{ references: References, memCache: MemCache, target: TargetKey, publicPathKey: string, rewired: boolean }>} */
		const key = "memCache2";
		let statUnchanged = 0;
		let statChanged = 0;
		let statNew = 0;
		/** @type {Map<RuntimeSpec, string>} */
		const runtimeKeys = new Map();
		/** @type {Map<RuntimeSpec, string>} */
		const settledPublicPaths = new Map();
		const usesPublicPathOverride =
			getApiPlugin().usesRuntimePublicPathOverride(this);
		/**
		 * @param {Module} module module
		 * @returns {Iterable<RuntimeSpec>} runtimes in a stable order
		 */
		const getModuleRuntimes = (module) => {
			const runtimes = chunkGraph.getModuleRuntimes(module);
			return runtimes.size > 1 ? [...runtimes].sort(compareRuntime) : runtimes;
		};
		/**
		 * @param {ModuleGraphConnection} connection connection
		 * @param {RuntimeSpec} runtime runtime
		 * @returns {string} connection activity key
		 */
		const connectionStateKey = (connection, runtime) => {
			const state = connection.getActiveState(runtime);
			return state === true ? "T" : state === false ? "F" : "O";
		};
		/**
		 * Include async state, connection activity and export interpretation, which can change without changing module ids.
		 * @param {Module} module connected module
		 * @param {readonly ModuleGraphConnection[]} connections connections to it
		 * @param {Iterable<RuntimeSpec>} runtimes runtimes of the referencing module
		 * @param {boolean | undefined} strict the importing module is strict
		 * @returns {string} reference key
		 */
		const referenceKey = (module, connections, runtimes, strict) => {
			let key = `${chunkGraph.getModuleId(module)}${moduleGraph.isAsync(
				module
			)}${module.getExportsType(moduleGraph, strict)}`;
			let conditional = false;
			for (const connection of connections) {
				key += connectionStateKey(connection, undefined);
				if (connection.conditional) conditional = true;
			}
			if (conditional) {
				for (const runtime of runtimes) {
					// A cached runtime key does not guarantee the set's iteration order.
					if (runtime !== undefined && typeof runtime !== "string") {
						runtime.sort();
					}
					let runtimeKey = runtimeKeys.get(runtime);
					if (runtimeKey === undefined) {
						runtimeKey = `|${JSON.stringify(getRuntimeKey(runtime))}`;
						runtimeKeys.set(runtime, runtimeKey);
					}
					key += runtimeKey;
					for (const connection of connections) {
						key += connectionStateKey(connection, runtime);
						// A shared runtime can stay active while its active member changes.
						if (runtime !== undefined && typeof runtime !== "string") {
							for (const runtimeName of runtime) {
								key += connectionStateKey(connection, runtimeName);
							}
						}
					}
				}
			}
			return key;
		};
		/**
		 * Key the source types the chunk graph overrides for the module, which module concatenation narrows for an inner module that keeps other source types.
		 * @param {Module} module module
		 * @returns {string | undefined} key, undefined when the module's own source types stand
		 */
		const chunkSourceTypesKey = (module) => {
			const sourceTypes = chunkGraph.getModuleSourceTypes(module);
			return sourceTypes === module.getSourceTypes()
				? undefined
				: [...sourceTypes].join(",");
		};
		/**
		 * Key the runtimes the code of other modules is read with, for all runtimes of the module.
		 * @param {Module} module module
		 * @returns {string | undefined} key, undefined when all are read with the module's own
		 */
		const referencedRuntimesKey = (module) => {
			if (module.codeGenerationDependencies === undefined) return;
			let key = "";
			for (const runtime of getModuleRuntimes(module)) {
				const runtimeKey = getReferencedRuntimesKey(
					module,
					runtime,
					moduleGraph,
					chunkGraph
				);
				// Named, as one runtime can take over what another one read.
				if (runtimeKey !== "") {
					key += JSON.stringify([getRuntimeKey(runtime), runtimeKey]);
				}
			}
			return key === "" ? undefined : key;
		};
		/**
		 * Key the bindings a module library moved to the scope of a chunk, which depends on the chunks holding the module.
		 * @param {Module} module module
		 * @returns {string | undefined} key, undefined when the module keeps its bindings
		 */
		const liveBindingsKey = (module) => {
			const meta = moduleGraph.getMetaIfExisting(module);
			if (
				meta === undefined ||
				(meta.liveBindings === undefined && meta.liveSetters === undefined)
			) {
				return;
			}
			let key = "";
			for (const bindings of [meta.liveBindings, meta.liveSetters]) {
				key += "|";
				if (bindings === undefined) continue;
				for (const [name, binding] of bindings) {
					key += JSON.stringify([
						name,
						binding.name,
						[...binding.runtimes],
						[...binding.registered]
					]);
				}
			}
			return key;
		};
		/**
		 * Key the module's graph hashes, which cover the export usage and used names of the module and its referenced modules.
		 * @param {Module} module module
		 * @returns {string | undefined} key, undefined when export usage is not tracked
		 */
		const graphHashesKey = (module) => {
			if (
				moduleGraph
					.getExportsInfo(module)
					.otherExportsInfo.getUsed(undefined) === UsageState.NoInfo
			) {
				return;
			}
			let key = "";
			for (const runtime of getModuleRuntimes(module)) {
				key += `${chunkGraph.getModuleGraphHash(module, runtime)}|`;
			}
			return key;
		};
		/**
		 * Compute references.
		 * @param {Module} module module
		 * @returns {References} references
		 */
		const computeReferences = (module) => {
			const id = /** @type {ModuleId} */ (chunkGraph.getModuleId(module));
			/** @type {Map<Module, string> | undefined} */
			let modules;
			/** @type {(ChunkId | null)[] | undefined} */
			let blocks;
			const outgoing = moduleGraph.getOutgoingConnectionsByModule(module);
			if (outgoing !== undefined) {
				const runtimes = getModuleRuntimes(module);
				const strict =
					module.buildMeta &&
					/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
						.strictHarmonyModule;
				for (const [referencedModule, connections] of outgoing) {
					if (!referencedModule) continue;
					if (modules === undefined) modules = new Map();
					modules.set(
						referencedModule,
						referenceKey(referencedModule, connections, runtimes, strict)
					);
				}
			}
			if (module.blocks.length > 0) {
				blocks = [];
				const queue = [...module.blocks];
				for (const block of queue) {
					const chunkGroup = chunkGraph.getBlockChunkGroup(block);
					if (chunkGroup) {
						// Preserve block boundaries when chunk ids are flattened.
						blocks.push(chunkGroup.chunks.length);
						for (const chunk of chunkGroup.chunks) {
							blocks.push(chunk.id);
						}
					} else {
						blocks.push(null);
					}
					queue.push(...block.blocks);
				}
			}
			return {
				id,
				modules,
				blocks,
				sourceTypes: module.getReferencedSourceTypes(),
				moduleIds: module.getReferencedModuleIdsKey(chunkGraph),
				chunkSourceTypes: chunkSourceTypesKey(module),
				graphHashes: graphHashesKey(module),
				asyncCycles: getAsyncCycleKey(
					moduleGraph,
					chunkGraph,
					module,
					getModuleRuntimes(module)
				),
				liveBindings: liveBindingsKey(module),
				referencedRuntimes: referencedRuntimesKey(module)
			};
		};
		/**
		 * Compares references.
		 * @param {Module} module module
		 * @param {object} references references
		 * @param {string | number} references.id id
		 * @param {Map<Module, string>=} references.modules modules
		 * @param {(string | number | null)[]=} references.blocks blocks
		 * @param {SourceTypes=} references.sourceTypes connection-dependent source types
		 * @param {string=} references.moduleIds key of the ids of the other modules the generated code is written with
		 * @param {string=} references.chunkSourceTypes key of the source types the chunk graph overrides
		 * @param {string=} references.graphHashes key of the module's graph hashes
		 * @param {string=} references.asyncCycles key of the async cycles the module waits for
		 * @param {string=} references.liveBindings key of the bindings moved to the scope of a chunk
		 * @param {string=} references.referencedRuntimes key of the runtimes other modules' code is read with
		 * @returns {boolean} ok?
		 */
		const compareReferences = (
			module,
			{
				id,
				modules,
				blocks,
				sourceTypes,
				moduleIds,
				chunkSourceTypes,
				graphHashes,
				asyncCycles,
				liveBindings,
				referencedRuntimes
			}
		) => {
			if (id !== chunkGraph.getModuleId(module)) return false;
			let referenceCount = 0;
			const outgoing = moduleGraph.getOutgoingConnectionsByModule(module);
			if (outgoing !== undefined) {
				const strict =
					module.buildMeta &&
					/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
						.strictHarmonyModule;
				const runtimes = getModuleRuntimes(module);
				for (const [referencedModule, connections] of outgoing) {
					if (!referencedModule) continue;
					const key = modules && modules.get(referencedModule);
					if (
						key === undefined ||
						referenceKey(referencedModule, connections, runtimes, strict) !==
							key
					) {
						return false;
					}
					referenceCount++;
				}
			}
			if (referenceCount !== (modules === undefined ? 0 : modules.size)) {
				return false;
			}
			if (blocks !== undefined) {
				const queue = [...module.blocks];
				let i = 0;
				for (const block of queue) {
					const chunkGroup = chunkGraph.getBlockChunkGroup(block);
					if (chunkGroup) {
						if (blocks[i++] !== chunkGroup.chunks.length) return false;
						for (const chunk of chunkGroup.chunks) {
							if (i >= blocks.length || blocks[i++] !== chunk.id) return false;
						}
					} else if (i >= blocks.length || blocks[i++] !== null) {
						return false;
					}
					queue.push(...block.blocks);
				}
				if (i !== blocks.length) return false;
			}
			// getReferencedSourceTypes() returns interned type sets, compare by reference. #20800
			if (
				sourceTypes !== undefined &&
				module.getReferencedSourceTypes() !== sourceTypes
			) {
				return false;
			}
			if (module.getReferencedModuleIdsKey(chunkGraph) !== moduleIds) {
				return false;
			}
			if (chunkSourceTypesKey(module) !== chunkSourceTypes) return false;
			if (graphHashesKey(module) !== graphHashes) return false;
			if (liveBindingsKey(module) !== liveBindings) return false;
			if (referencedRuntimesKey(module) !== referencedRuntimes) return false;
			if (
				getAsyncCycleKey(
					moduleGraph,
					chunkGraph,
					module,
					getModuleRuntimes(module)
				) !== asyncCycles
			) {
				return false;
			}
			return true;
		};

		/**
		 * Key the module's runtimes, in the chunk graph's order.
		 * @param {Module} module module
		 * @returns {string} key
		 */
		const runtimesKey = (module) => {
			let key = "";
			for (const runtime of chunkGraph.getModuleRuntimes(module)) {
				let runtimeKey = runtimeKeys.get(runtime);
				if (runtimeKey === undefined) {
					runtimeKey = `|${JSON.stringify(getRuntimeKey(runtime))}`;
					runtimeKeys.set(runtime, runtimeKey);
				}
				key += runtimeKey;
			}
			return key;
		};
		/**
		 * Key the value every runtime of the module settles the public path on, which
		 * generation spells into the module's own specifiers. Empty where none does.
		 * @param {Module} module module
		 * @returns {string} key
		 */
		const publicPathKey = (module) => {
			if (!usesPublicPathOverride) return "";
			let key = "";
			for (const runtime of chunkGraph.getModuleRuntimes(module)) {
				let settledKey = settledPublicPaths.get(runtime);
				if (settledKey === undefined) {
					const settled = getApiPlugin().runtimePublicPathOverrideValue(
						this,
						chunkGraph,
						undefined,
						runtime
					);
					settledKey = settled === undefined ? "" : JSON.stringify(settled);
					settledPublicPaths.set(runtime, settledKey);
				}
				key += settledKey;
			}
			return key;
		};
		/**
		 * Store what the module's importers read from it, and the module's own ids, runtimes and strictness.
		 * Compares field by field, as building one key string per module costs more than the check saves.
		 * @param {Module} module module
		 * @param {TargetKey} target what the previous build stored, updated in place
		 * @returns {boolean} true, when it changed
		 */
		const updateTarget = (module, target) => {
			const id = chunkGraph.getModuleId(module);
			const async = moduleGraph.isAsync(module);
			const strictExportsType = module.getExportsType(moduleGraph, true);
			const looseExportsType = module.getExportsType(moduleGraph, false);
			const sideEffects = module.getSideEffectsConnectionState(moduleGraph);
			const strict =
				module.buildMeta &&
				/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
					.strictHarmonyModule;
			const chunkSourceTypes = chunkSourceTypesKey(module);
			const runtimes = runtimesKey(module);
			if (
				target.id === id &&
				target.async === async &&
				target.strictExportsType === strictExportsType &&
				target.looseExportsType === looseExportsType &&
				target.sideEffects === sideEffects &&
				target.strict === strict &&
				target.chunkSourceTypes === chunkSourceTypes &&
				target.runtimes === runtimes
			) {
				return false;
			}
			target.id = id;
			target.async = async;
			target.strictExportsType = strictExportsType;
			target.looseExportsType = looseExportsType;
			target.sideEffects = sideEffects;
			target.strict = strict;
			target.chunkSourceTypes = chunkSourceTypes;
			target.runtimes = runtimes;
			return true;
		};
		/**
		 * Whether the module's references read what no target key holds: async chunk ids, importer-dependent source types, ids of modules reached through others or async cycles.
		 * @param {Module} module module
		 * @param {References} references references
		 * @returns {boolean} true, when only comparing all references tells whether they changed
		 */
		const readsMore = (module, references) =>
			references.blocks !== undefined ||
			module.blocks.length > 0 ||
			references.sourceTypes !== undefined ||
			module.getReferencedSourceTypes() !== undefined ||
			references.moduleIds !== undefined ||
			module.getReferencedModuleIdsKey(chunkGraph) !== undefined ||
			references.asyncCycles !== undefined ||
			moduleGraph.isAsync(module);
		/**
		 * Compare the module's references and pick the memory cache of its chunk graph data.
		 * @param {Module} module module
		 * @param {{ references: References, memCache: MemCache }} cache cached references
		 * @returns {void}
		 */
		const check = (module, cache) => {
			if (compareReferences(module, cache.references)) {
				moduleMemCaches2.set(module, cache.memCache);
				statUnchanged++;
				return;
			}
			const memCache = createMemCache();
			cache.references = computeReferences(module);
			cache.memCache = memCache;
			moduleMemCaches2.set(module, memCache);
			statChanged++;
		};

		const rewiredModules = moduleGraph._rewiredModules;
		moduleGraph._rewiredModules = undefined;
		// WHY: only a module rewired since `_computeAffectedModules` in this build or
		// the previous one, with connections a plugin changed in place, or importing
		// a module whose target key changed, can change its references.
		let trusted = rewiredModules !== undefined;
		/** @type {Set<Module>} */
		const recheck = new Set();
		/** @type {Set<Module>} */
		const changedTargets = new Set();
		/** @type {Module[]} */
		const keptModules = [];
		/** @type {{ references: References, memCache: MemCache }[]} */
		const keptCaches = [];
		let inCompilation = 0;
		for (const [module, memCache] of moduleMemCaches) {
			const cache = memCache.get(key);
			if (trusted) {
				if (this.modules.has(module)) inCompilation++;
				// another module's connections may read this one's export usage
				if (
					moduleGraph
						.getExportsInfo(module)
						.otherExportsInfo.getUsed(undefined) !== UsageState.NoInfo
				) {
					trusted = false;
				}
			}
			// A value the runtime settled the public path on is spelled into this
			// module's own code, which no other key here reads: its result is stale
			// as soon as the value moves, however the module itself compares.
			const modulePublicPathKey = publicPathKey(module);
			if (cache === undefined || cache.publicPathKey !== modulePublicPathKey) {
				const memCache2 = createMemCache();
				/** @type {TargetKey} */
				const target = {
					id: null,
					async: false,
					strictExportsType: "dynamic",
					looseExportsType: "dynamic",
					sideEffects: true,
					strict: undefined,
					chunkSourceTypes: undefined,
					runtimes: ""
				};
				updateTarget(module, target);
				memCache.set(key, {
					references: computeReferences(module),
					memCache: memCache2,
					target,
					publicPathKey: modulePublicPathKey,
					rewired: rewiredModules === undefined || rewiredModules.has(module)
				});
				moduleMemCaches2.set(module, memCache2);
				changedTargets.add(module);
				statNew++;
				continue;
			}
			const rewired =
				rewiredModules === undefined || rewiredModules.has(module);
			if (updateTarget(module, cache.target)) {
				changedTargets.add(module);
				recheck.add(module);
			} else if (
				rewired ||
				cache.rewired ||
				connectionActivity.has(module) ||
				readsMore(module, cache.references) ||
				// other modules' chunks decide where a module library declares them
				liveBindingsKey(module) !== cache.references.liveBindings
			) {
				recheck.add(module);
			}
			cache.rewired = rewired;
			keptModules.push(module);
			keptCaches.push(cache);
		}
		if (trusted) {
			// modules a plugin added after `_computeAffectedModules`, as concatenation does
			if (inCompilation !== this.modules.size) {
				for (const module of this.modules) {
					if (!moduleMemCaches.has(module)) changedTargets.add(module);
				}
			}
			for (const module of changedTargets) {
				for (const connection of moduleGraph.getIncomingConnections(module)) {
					if (connection.originModule) recheck.add(connection.originModule);
				}
			}
		}
		for (let i = 0; i < keptModules.length; i++) {
			const module = keptModules[i];
			const cache = keptCaches[i];
			if (!trusted || recheck.has(module)) {
				check(module, cache);
			} else {
				moduleMemCaches2.set(module, cache.memCache);
				statUnchanged++;
			}
		}

		this.logger.log(
			`${Math.round(
				(100 * statChanged) / (statNew + statChanged + statUnchanged)
			)}% modules flagged as affected by chunk graph (${statNew} new modules, ${statChanged} changed, ${statUnchanged} unchanged)`
		);
	}

	/**
	 * Returns the modules whose dependency report depends on a dependency that
	 * failed to resolve: they must not be remembered as clean, as the target can
	 * appear without any of them being rebuilt.
	 * @private
	 * @returns {Set<Module>} the modules with such a dependency and their parents
	 */
	_modulesReportingUnresolved() {
		const result = new Set(this._modulesWithUnresolvedDependencies);
		if (result.size === 0) return result;
		const { moduleGraph } = this;
		// as the token walk does, only a transitive connection reaches further up;
		// a parent first reached directly may still be reached transitively later
		const queued = new Set(result);
		for (const module of queued) {
			for (const [
				referencingModule,
				connections
			] of moduleGraph.getIncomingConnectionsByOriginModule(module)) {
				if (!referencingModule) continue;
				result.add(referencingModule);
				if (reduceAffectType(connections) === Dependency.TRANSITIVE) {
					queued.add(referencingModule);
				}
			}
		}
		return result;
	}

	/**
	 * Assigns a fresh dependency report cache token to every module whose
	 * dependency errors/warnings could have changed since the previous
	 * compilation: built modules, modules missing from it, and their (transitive)
	 * parents.
	 * @private
	 * @param {Set<Module>} modules modules
	 * @returns {void}
	 */
	_flagModulesForDependencyReporting(modules) {
		const token = new DependencyReportCacheToken();
		const { moduleGraph } = this;
		const previousToken = lastCompilerReportTokens.get(this.compiler);
		lastCompilerReportTokens.set(this.compiler, token);
		/** @type {Set<Module>} */
		const updatedModules = new Set();
		for (const module of modules) {
			if (
				!dependencyReportCacheTokens.has(module) ||
				lastReportedTokens.get(module) !== previousToken
			) {
				updatedModules.add(module);
			}
			lastReportedTokens.set(module, token);
		}
		// skip the parent walk when everything is updated anyway (initial build)
		if (updatedModules.size !== modules.size) {
			/** @type {Set<Module>} */
			const directOnlyUpdatedModules = new Set();
			for (const module of updatedModules) {
				for (const [
					referencingModule,
					connections
				] of moduleGraph.getIncomingConnectionsByOriginModule(module)) {
					if (!referencingModule) continue;
					if (updatedModules.has(referencingModule)) continue;
					const type = reduceAffectType(connections);
					if (!type) continue;
					if (type === true) {
						directOnlyUpdatedModules.add(referencingModule);
					} else {
						updatedModules.add(referencingModule);
					}
				}
			}
			for (const module of directOnlyUpdatedModules) {
				updatedModules.add(module);
			}
		}
		for (const module of updatedModules) {
			dependencyReportCacheTokens.set(module, token);
		}
	}

	/**
	 * Processes the provided callback.
	 * @param {Callback} callback callback
	 */
	finish(callback) {
		// only a failed build leaves a module unbuilt, and it reports an error
		if (this.errors.length > 0) this._dropUnbuiltModules();
		this.factorizeQueue.clear();
		this.params.normalModuleFactory.clearCreateResultCache();
		if (this.options.profile) {
			this.logger.time("finish module profiles");

			const ParallelismFactorCalculator = require("./util/ParallelismFactorCalculator");

			const p = new ParallelismFactorCalculator();
			const moduleGraph = this.moduleGraph;
			/** @type {Map<Module, ModuleProfile>} */
			const modulesWithProfiles = new Map();
			for (const module of this.modules) {
				const profile = moduleGraph.getProfile(module);
				if (!profile) continue;
				modulesWithProfiles.set(module, profile);
				p.range(
					profile.buildingStartTime,
					profile.buildingEndTime,
					(f) => (profile.buildingParallelismFactor = f)
				);
				p.range(
					profile.factoryStartTime,
					profile.factoryEndTime,
					(f) => (profile.factoryParallelismFactor = f)
				);
				p.range(
					profile.integrationStartTime,
					profile.integrationEndTime,
					(f) => (profile.integrationParallelismFactor = f)
				);
				p.range(
					profile.storingStartTime,
					profile.storingEndTime,
					(f) => (profile.storingParallelismFactor = f)
				);
				p.range(
					profile.restoringStartTime,
					profile.restoringEndTime,
					(f) => (profile.restoringParallelismFactor = f)
				);
				for (const { start, end } of profile.additionalFactoryTimes || []) {
					const influence = (end - start) / profile.additionalFactories;
					p.range(
						start,
						end,
						(f) =>
							(profile.additionalFactoriesParallelismFactor += f * influence)
					);
				}
			}
			p.calculate();

			const logger = this.getLogger("webpack.Compilation.ModuleProfile");
			// Avoid coverage problems due indirect changes
			/**
			 * Processes the provided value.
			 * @param {number} value value
			 * @param {string} msg message
			 */
			/* istanbul ignore next */
			const logByValue = (value, msg) => {
				if (value > 1000) {
					logger.error(msg);
				} else if (value > 500) {
					logger.warn(msg);
				} else if (value > 200) {
					logger.info(msg);
				} else if (value > 30) {
					logger.log(msg);
				} else {
					logger.debug(msg);
				}
			};
			/**
			 * Log normal summary.
			 * @param {string} category a category
			 * @param {(profile: ModuleProfile) => number} getDuration get duration callback
			 * @param {(profile: ModuleProfile) => number} getParallelism get parallelism callback
			 */
			const logNormalSummary = (category, getDuration, getParallelism) => {
				let sum = 0;
				let max = 0;
				for (const [module, profile] of modulesWithProfiles) {
					const p = getParallelism(profile);
					const d = getDuration(profile);
					if (d === 0 || p === 0) continue;
					const t = d / p;
					sum += t;
					/* istanbul ignore next -- @preserve: only slow (>10ms) modules are logged, timing-dependent */
					if (t > 10) {
						logByValue(
							t,
							` | ${Math.round(t)} ms${
								p >= 1.1 ? ` (parallelism ${Math.round(p * 10) / 10})` : ""
							} ${category} > ${module.readableIdentifier(
								this.requestShortener
							)}`
						);
						max = Math.max(max, t);
					}
				}
				/* istanbul ignore next -- @preserve: only slow (>10ms) categories are logged, timing-dependent */
				if (sum > 10) {
					logByValue(
						Math.max(sum / 10, max),
						`${Math.round(sum)} ms ${category}`
					);
				}
			};
			/**
			 * Log by loaders summary.
			 * @param {string} category a category
			 * @param {(profile: ModuleProfile) => number} getDuration get duration callback
			 * @param {(profile: ModuleProfile) => number} getParallelism get parallelism callback
			 */
			const logByLoadersSummary = (category, getDuration, getParallelism) => {
				/** @type {Map<string, { module: Module, profile: ModuleProfile }[]>} */
				const map = new Map();
				for (const [module, profile] of modulesWithProfiles) {
					const list = getOrInsert(
						map,
						`${module.type}!${module.identifier().replace(/(!|^)[^!]*$/, "")}`,
						() => []
					);
					list.push({ module, profile });
				}

				let sum = 0;
				let max = 0;
				for (const [key, modules] of map) {
					let innerSum = 0;
					let innerMax = 0;
					for (const { module, profile } of modules) {
						const p = getParallelism(profile);
						const d = getDuration(profile);
						if (d === 0 || p === 0) continue;
						const t = d / p;
						innerSum += t;
						/* istanbul ignore next -- @preserve: only slow (>10ms) modules are logged, timing-dependent */
						if (t > 10) {
							logByValue(
								t,
								` |  | ${Math.round(t)} ms${
									p >= 1.1 ? ` (parallelism ${Math.round(p * 10) / 10})` : ""
								} ${category} > ${module.readableIdentifier(
									this.requestShortener
								)}`
							);
							innerMax = Math.max(innerMax, t);
						}
					}
					sum += innerSum;
					/* istanbul ignore next -- @preserve: only slow (>10ms) loader groups are logged, timing-dependent */
					if (innerSum > 10) {
						const idx = key.indexOf("!");
						const loaders = key.slice(idx + 1);
						const moduleType = key.slice(0, idx);
						const t = Math.max(innerSum / 10, innerMax);
						logByValue(
							t,
							` | ${Math.round(innerSum)} ms ${category} > ${
								loaders
									? `${
											modules.length
										} x ${moduleType} with ${this.requestShortener.shorten(
											loaders
										)}`
									: `${modules.length} x ${moduleType}`
							}`
						);
						max = Math.max(max, t);
					}
				}
				/* istanbul ignore next -- @preserve: only slow (>10ms) categories are logged, timing-dependent */
				if (sum > 10) {
					logByValue(
						Math.max(sum / 10, max),
						`${Math.round(sum)} ms ${category}`
					);
				}
			};
			logNormalSummary(
				"resolve to new modules",
				(p) => p.factory,
				(p) => p.factoryParallelismFactor
			);
			logNormalSummary(
				"resolve to existing modules",
				(p) => p.additionalFactories,
				(p) => p.additionalFactoriesParallelismFactor
			);
			logNormalSummary(
				"integrate modules",
				(p) => p.restoring,
				(p) => p.restoringParallelismFactor
			);
			logByLoadersSummary(
				"build modules",
				(p) => p.building,
				(p) => p.buildingParallelismFactor
			);
			logNormalSummary(
				"store modules",
				(p) => p.storing,
				(p) => p.storingParallelismFactor
			);
			logNormalSummary(
				"restore modules",
				(p) => p.restoring,
				(p) => p.restoringParallelismFactor
			);
			this.logger.timeEnd("finish module profiles");
		}
		this.logger.time("compute affected modules");
		this._computeAffectedModules(this.modules);
		this.logger.timeEnd("compute affected modules");
		this.logger.time("finish modules");
		const { modules, moduleMemCaches } = this;
		// finish runs after make, so every module of the compilation is built
		const builtModules = /** @type {Set<Built>} */ (modules);
		this.hooks.finishModules.callAsync(builtModules, (err) => {
			this.logger.timeEnd("finish modules");
			if (err) return callback(/** @type {WebpackError} */ (err));
			// a tap may rebuild a module and add a dependency whose build fails
			if (this.errors.length > 0) this._dropUnbuiltModules();
			if (this._incremental !== undefined) this._incremental.checkStructure();

			// extract warnings and errors from modules
			this.moduleGraph.freeze("dependency errors");
			this.logger.time("report dependency errors and warnings");
			// moduleMemCaches has its own invalidation (incl. reference changes),
			// so cache tokens are only used without it
			const useReportCacheTokens = moduleMemCaches === undefined;
			if (useReportCacheTokens) {
				this._flagModulesForDependencyReporting(modules);
			}
			const reportsUnresolved = this._modulesReportingUnresolved();
			const reportedFrom = this.errors.length;
			for (const module of modules) {
				const unresolved = reportsUnresolved.has(module);
				const memCache = moduleMemCaches && moduleMemCaches.get(module);
				if (
					!unresolved &&
					memCache &&
					memCache.get(NO_WARNINGS_OR_ERRORS_KEY)
				) {
					continue;
				}
				let token;
				/** @type {string | true} */
				let clean = true;
				if (useReportCacheTokens) {
					// a request leaving a lazy barrel reports without any rebuild
					const lazyRequests = this._getLazyRequests(module);
					if (lazyRequests !== undefined) clean = lazyRequests;
					token = dependencyReportCacheTokens.get(module);
					const cleanModules = modulesWithoutProblems.get(
						/** @type {DependencyReportCacheToken} */ (token)
					);
					if (
						!unresolved &&
						cleanModules !== undefined &&
						cleanModules.get(module) === clean
					) {
						continue;
					}
				}
				let hasProblems = this.reportDependencyErrorsAndWarnings(module, [
					module
				]);
				const errors = /** @type {WebpackError[]} */ (module.getErrors());
				if (errors !== undefined) {
					for (const error of errors) {
						if (!error.module) {
							error.module = module;
						}
						this.errors.push(error);
						hasProblems = true;
					}
				}
				const warnings = /** @type {WebpackError[]} */ (module.getWarnings());
				if (warnings !== undefined) {
					for (const warning of warnings) {
						if (!warning.module) {
							warning.module = module;
						}
						this.warnings.push(warning);
						hasProblems = true;
					}
				}
				if (!hasProblems && !unresolved) {
					if (memCache) memCache.set(NO_WARNINGS_OR_ERRORS_KEY, true);
					if (useReportCacheTokens) {
						let cleanModules = modulesWithoutProblems.get(
							/** @type {DependencyReportCacheToken} */ (token)
						);
						if (cleanModules === undefined) {
							modulesWithoutProblems.set(
								/** @type {DependencyReportCacheToken} */ (token),
								(cleanModules = new WeakMap())
							);
						}
						cleanModules.set(module, clean);
					}
				}
			}
			if (this._incremental !== undefined) {
				// each build reports these again from the modules it keeps
				for (let i = reportedFrom; i < this.errors.length; i++) {
					this._incremental.replayError(this.errors[i]);
				}
				this._incremental.checkErrors(this.errors);
			}
			this.moduleGraph.unfreeze();
			this.logger.timeEnd("report dependency errors and warnings");

			callback();
		});
	}

	unseal() {
		// WHY: set aside, not dropped: the next seal reports most again, but one a
		// guard or a cache keeps from being reported twice has to come back.
		if (this._diagnosticsBeforeSeal !== undefined) {
			this._discardedDiagnostics = [
				takeDiagnosticsNotIn(this.errors, this._diagnosticsBeforeSeal[0]),
				takeDiagnosticsNotIn(this.warnings, this._diagnosticsBeforeSeal[1])
			];
			this._diagnosticsBeforeSeal = undefined;
		}
		this.hooks.unseal.call();
		// the next seal creates its chunks
		this._sealReused = false;
		this._reusedChunkGraph = undefined;
		this.moduleGraph._rewiredSinceSealReuse = undefined;
		this.chunks.clear();
		this.chunkGroups.length = 0;
		this.namedChunks.clear();
		this.namedChunkGroups.clear();
		this.entrypoints.clear();
		this.additionalChunkAssets.length = 0;
		this.assets = {};
		this.assetsInfo.clear();
		this._assetToChunkIndex = undefined;
		this._assetToChunkAuxiliaryIndex = undefined;
		this._chunkHashDependencies = undefined;
		this._chunkHashOrder = undefined;
		this.moduleGraph.removeAllModuleAttributes();
		this.moduleGraph.unfreeze();
		this.moduleMemCaches2 = undefined;
		this.chunkGraph = new ChunkGraph(
			this.moduleGraph,
			this.options.output.hashFunction
		);
	}

	/**
	 * Adds back what a discarded seal reported that the seal after it did not report again.
	 * @returns {void}
	 */
	_restoreDiscardedDiagnostics() {
		if (this._discardedDiagnostics === undefined) return;
		const [errors, warnings] = this._discardedDiagnostics;
		this._discardedDiagnostics = undefined;
		const unreportedErrors = getUnreportedDiagnostics(this.errors, errors);
		if (unreportedErrors.length > 0) {
			for (const error of unreportedErrors) this.errors.push(error);
			this.errors.sort(compareErrors);
		}
		const unreportedWarnings = getUnreportedDiagnostics(
			this.warnings,
			warnings
		);
		if (unreportedWarnings.length > 0) {
			for (const warning of unreportedWarnings) this.warnings.push(warning);
			this.warnings.sort(compareErrors);
		}
	}

	/**
	 * Empties the module queues and refuses new work, once nothing may add a
	 * module: an `importModule` nothing waits for can still try to.
	 * @returns {void}
	 */
	_stopQueues() {
		this._queuesStopped = true;
		for (const queue of [
			this.factorizeQueue,
			this.addModuleQueue,
			this.buildQueue,
			this.rebuildQueue,
			this.processDependenciesQueue
		]) {
			// stop first, so work still waiting is told it was refused; clearing
			// reopens a queue, so it stops again once empty
			queue.stop();
			queue.clear();
			queue.stop();
		}
	}

	/**
	 * Whether this build keeps its seal for the next watch rebuild to reuse.
	 * @returns {boolean} true on a reused module graph
	 */
	_sealRecordWanted() {
		return this._incremental !== undefined && !this.compiler.isChild();
	}

	/**
	 * Whether every tap on the hooks a reused seal skips or runs again is a built-in one known to be safe there.
	 * @returns {boolean} true, when no other tap is on them
	 */
	_hasOnlyRepeatableSealTaps() {
		const { hooks } = this;
		const repeatableTaps = getRepeatableSealTaps();
		// skipped, or run again on chunks they already changed
		for (const hook of [
			hooks.beforeChunks,
			hooks.afterChunks,
			hooks.optimize,
			hooks.optimizeModules,
			hooks.afterOptimizeModules,
			hooks.optimizeChunks,
			hooks.afterOptimizeChunks,
			hooks.optimizeTree,
			hooks.afterOptimizeTree,
			hooks.optimizeChunkModules,
			hooks.afterOptimizeChunkModules,
			hooks.reviveModules,
			hooks.beforeModuleIds,
			hooks.moduleIds,
			hooks.optimizeModuleIds,
			hooks.afterOptimizeModuleIds,
			hooks.reviveChunks,
			hooks.beforeChunkIds,
			hooks.chunkIds,
			hooks.optimizeChunkIds,
			hooks.afterOptimizeChunkIds
		]) {
			for (const tap of hook.taps) {
				if (!repeatableTaps.has(tap.name)) return false;
			}
			// an interceptor sees the same calls a tap does
			for (const interceptor of hook.interceptors) {
				if (
					interceptor.name === undefined ||
					!repeatableTaps.has(interceptor.name)
				) {
					return false;
				}
			}
		}
		return true;
	}

	/**
	 * Whether every tap between building and hashing modules is a built-in one that keeps factory meta.
	 * A plugin there may change it on a module it didn't build, which its graph hash doesn't cover.
	 * @returns {boolean} true, when no other tap is on them
	 */
	_hasOnlyGraphHashKeepingTaps() {
		const { hooks } = this;
		const keepingTaps = getGraphHashKeepingTaps();
		for (const hook of [
			hooks.finishModules,
			hooks.seal,
			hooks.optimizeDependencies,
			hooks.afterOptimizeDependencies,
			hooks.optimizeCodeGeneration,
			hooks.beforeModuleHash
		]) {
			for (const tap of hook.taps) {
				if (!keepingTaps.has(tap.name)) return false;
			}
			for (const interceptor of hook.interceptors) {
				if (
					interceptor.name === undefined ||
					!keepingTaps.has(interceptor.name)
				) {
					return false;
				}
			}
		}
		return true;
	}

	/**
	 * Record each entry's options and the modules of its dependencies.
	 * @returns {Map<string | undefined, EntryRecord>} the entries, the global one under `undefined`
	 */
	_recordEntries() {
		const { moduleGraph } = this;
		/**
		 * @param {EntryOptions | undefined} options the entry's options
		 * @param {Dependency[]} dependencies its dependencies
		 * @param {Dependency[]} includeDependencies its included dependencies
		 * @returns {EntryRecord} the record
		 */
		const record = (options, dependencies, includeDependencies) => ({
			// a dynamic entry may hand back the same options, edited in place
			options: snapshotEntryOptions(options),
			modules: dependencies.map((dependency) =>
				moduleGraph.getModule(dependency)
			),
			includeModules: includeDependencies.map((dependency) =>
				moduleGraph.getModule(dependency)
			)
		});
		/** @type {Map<string | undefined, EntryRecord>} */
		const entries = new Map();
		const { globalEntry } = this;
		entries.set(
			undefined,
			record(
				undefined,
				globalEntry.dependencies,
				globalEntry.includeDependencies
			)
		);
		for (const [name, entry] of this.entries) {
			entries.set(
				name,
				record(entry.options, entry.dependencies, entry.includeDependencies)
			);
		}
		return entries;
	}

	/**
	 * Keep what this seal created for the next watch rebuild.
	 * @param {SealDiagnostics[]} diagnostics what creating, optimizing and naming chunks reported
	 * @param {Set<Module> | true} sizeReadModules the modules whose size chunk optimization read
	 * @param {Map<string | undefined, EntryRecord>} entries the entries as this seal started
	 * @returns {SealRecord} the record
	 */
	_createSealRecord(diagnostics, sizeReadModules, entries) {
		return {
			moduleGraph: this.moduleGraph,
			chunkGraph: this.chunkGraph,
			chunks: this.chunks,
			chunkGroups: this.chunkGroups,
			entrypoints: this.entrypoints,
			asyncEntrypoints: this.asyncEntrypoints,
			namedChunks: this.namedChunks,
			namedChunkGroups: this.namedChunkGroups,
			entries,
			diagnostics,
			sizeReadModules,
			keepsGraphHashes: this._hasOnlyGraphHashKeepingTaps(),
			activity: this._sealReused ? this._sealActivity : undefined
		};
	}

	/**
	 * The previous build's seal, when this rebuild changed nothing its chunks depend on.
	 * Imports must stay as active as they were, and a size chunk optimization read must stay as it was.
	 * @param {Map<string | undefined, EntryRecord>} entries the entries as this seal starts
	 * @returns {SealRecord | undefined} the seal to reuse
	 */
	_findReusableSeal(entries) {
		const previous = this._previousSeal;
		const incremental = this._incremental;
		if (
			previous === undefined ||
			incremental === undefined ||
			!incremental.noStructuralChange ||
			incremental.restart ||
			// concatenation adds modules while chunks are optimized
			this.options.optimization.concatenateModules
		) {
			return;
		}
		if (!this._hasOnlyRepeatableSealTaps()) return;
		if (entries.size !== previous.entries.size) return;
		/**
		 * Whether two lists hold the same modules in the same order.
		 * @param {(Module | null)[]} a a list
		 * @param {(Module | null)[]} b another list
		 * @returns {boolean} true, when they match
		 */
		const isSameModules = (a, b) =>
			a.length === b.length && a.every((module, i) => module === b[i]);
		for (const [name, { options, modules, includeModules }] of entries) {
			const before = previous.entries.get(name);
			if (
				before === undefined ||
				!isSameEntryOptions(before.options, options) ||
				// an entry module runs at startup, an included one does not
				!isSameModules(before.modules, modules) ||
				!isSameModules(before.includeModules, includeModules)
			) {
				return;
			}
		}
		const { moduleGraph } = this;
		const previousGraph = previous.moduleGraph;
		const { sizeReadModules } = previous;
		const { rebuiltModules } = incremental;
		/** @type {RuntimeSpec[]} */
		const runtimes = [];
		// WHY: the previous build's record is read once and owned by this check, so
		// while the new record keeps its layout it is written over in place: a
		// rebuild that changes nothing allocates no new record.
		const recorded = previous.activity;
		/** @type {SealActivity} */
		let activity = recorded !== undefined ? recorded : [];
		let written = 0;
		/**
		 * Stop writing over the previous record, once the new one's layout differs.
		 * @returns {void}
		 */
		const copyActivity = () => {
			if (activity === recorded) activity = activity.slice(0, written);
		};
		/**
		 * Record a connection's target and state in every runtime of `runtimes`, for the next rebuild.
		 * @param {ModuleGraphConnection} connection the connection now
		 * @returns {void}
		 */
		const recordActivity = (connection) => {
			activity[written++] = connection.dependency;
			activity[written++] = connection.module;
			for (let i = 0; i < runtimes.length; i++) {
				activity[written++] = connection.getActiveState(runtimes[i]);
			}
		};
		/**
		 * Whether a connection reaches the module the previous build's did, as active, in every runtime of `runtimes`.
		 * @param {ModuleGraphConnection | undefined} connection the connection now
		 * @param {ModuleGraphConnection | undefined} previousConnection the connection in the previous build
		 * @returns {boolean} true, when nothing changed
		 */
		const isSameActivity = (connection, previousConnection) => {
			if (connection === undefined || previousConnection === undefined) {
				return connection === previousConnection;
			}
			if (connection.module !== previousConnection.module) return false;
			// asks the previous graph first, as a module holds the last graph that asked
			// for its side effects; an unconditional state is the same in every runtime
			if (
				runtimes.length > 0 &&
				!connection.conditional &&
				!previousConnection.conditional
			) {
				return (
					previousConnection.getActiveState(undefined) ===
					connection.getActiveState(undefined)
				);
			}
			for (let i = 0; i < runtimes.length; i++) {
				if (
					previousConnection.getActiveState(runtimes[i]) !==
					connection.getActiveState(runtimes[i])
				) {
					return false;
				}
			}
			return true;
		};
		// reused for every module, so comparing allocates no iterator per connection
		/** @type {ModuleGraphConnection[]} */
		const previousList = [];
		/**
		 * Whether a kept module's connections are as active as in the previous graph, recording them.
		 * @param {Module} module a module make did not build again
		 * @param {ReadonlySet<ModuleGraphConnection>} connections its connections now
		 * @returns {boolean} true, when nothing changed
		 */
		const isSameKeptModule = (module, connections) => {
			const previousConnections = getOutgoingConnectionSet(
				previousGraph,
				module
			);
			if (connections.size !== previousConnections.size) return false;
			if (runtimes.length === 0) return true;
			previousList.length = 0;
			for (const connection of previousConnections) {
				previousList.push(connection);
			}
			// both graphs add a kept module's connections in the same order
			let index = 0;
			for (const connection of connections) {
				/** @type {ModuleGraphConnection | undefined} */
				let previousConnection = previousList[index++];
				if (
					previousConnection === undefined ||
					previousConnection.dependency !== connection.dependency ||
					previousConnection.module !== connection.module
				) {
					previousConnection = undefined;
					for (const candidate of previousConnections) {
						if (
							candidate.dependency === connection.dependency &&
							candidate.module === connection.module
						) {
							previousConnection = candidate;
							break;
						}
					}
				}
				if (!isSameActivity(connection, previousConnection)) return false;
				recordActivity(connection);
			}
			return true;
		};
		// WHY: the previous graph's connections sit cold in memory and reading them
		// cost most of this walk; a rebuild that reused the seal recorded them as
		// they were when compared, in one array read here in module order.
		// a change after that comparison leaves a module's record stale
		const rewired = previousGraph._rewiredSinceSealCheck;
		let useRecorded = recorded !== undefined;
		let position = 0;
		// where `compareKeptConnection` reads the module's record, set per module
		let keptEntry = 0;
		let keptFirst = 0;
		let keptEnd = 0;
		let keptStride = 0;
		let keptMismatch = false;
		/**
		 * Compare a kept module's connection with its slot in the recorded activity, flagging a mismatch.
		 * @param {ModuleGraphConnection} connection a connection of the module now
		 * @returns {void}
		 */
		const compareKeptConnection = (connection) => {
			if (keptMismatch) return;
			const list = /** @type {SealActivity} */ (recorded);
			let found = keptEntry;
			keptEntry += keptStride;
			if (
				list[found] !== connection.dependency ||
				list[found + 1] !== connection.module
			) {
				found = -1;
				for (let i = keptFirst; i < keptEnd; i += keptStride) {
					if (
						list[i] === connection.dependency &&
						list[i + 1] === connection.module
					) {
						found = i;
						break;
					}
				}
				if (found < 0) {
					keptMismatch = true;
					return;
				}
				copyActivity();
			}
			for (let i = 0; i < runtimes.length; i++) {
				if (connection.getActiveState(runtimes[i]) !== list[found + 2 + i]) {
					keptMismatch = true;
					return;
				}
			}
			// in place, the slots already hold what matched
			if (activity === recorded) {
				written = keptEntry;
			} else {
				for (let i = found; i < found + keptStride; i++) {
					activity.push(list[i]);
				}
			}
		};
		// a star re-export's activity reads many exports: cache them while comparing
		previousGraph.freeze();
		try {
			// a rebuilt module's exports can change which imports anywhere are active
			for (const module of this.modules) {
				runtimes.length = 0;
				if (useRecorded) {
					const list = /** @type {SealActivity} */ (recorded);
					if (list[position] === module) {
						const runtimeCount = /** @type {number} */ (list[position + 1]);
						position += 2;
						for (let i = 0; i < runtimeCount; i++) {
							runtimes.push(/** @type {RuntimeSpec} */ (list[position++]));
						}
					} else {
						useRecorded = false;
						copyActivity();
					}
				}
				if (!useRecorded) {
					for (const runtime of previous.chunkGraph.getModuleRuntimes(module)) {
						runtimes.push(runtime);
					}
				}
				const connections = getOutgoingConnectionSet(moduleGraph, module);
				if (activity === recorded) {
					// the header read above is the one this module records
					written = position;
				} else {
					activity.push(module, runtimes.length);
					for (let i = 0; i < runtimes.length; i++) activity.push(runtimes[i]);
					activity.push(connections.size);
					written = activity.length;
				}
				const stride = 2 + runtimes.length;
				let first = position;
				if (useRecorded) {
					const count = /** @type {number} */ (
						/** @type {SealActivity} */ (recorded)[position++]
					);
					first = position;
					position += runtimes.length > 0 ? count * stride : 0;
					if (connections.size !== count) return;
					if (activity === recorded) written++;
				}
				const rebuilt = rebuiltModules.get(module);
				if (rebuilt === undefined) {
					if (
						!useRecorded ||
						connectionActivity.has(module) ||
						(rewired !== undefined && rewired.has(module))
					) {
						if (!isSameKeptModule(module, connections)) return;
						continue;
					}
					if (runtimes.length === 0) continue;
					keptEntry = first;
					keptFirst = first;
					keptEnd = position;
					keptStride = stride;
					// WHY: this walk runs once per rebuild, too rarely for V8 to optimize
					// away a `for...of` iterator result per connection; `forEach` allocates none
					connections.forEach(compareKeptConnection);
					if (keptMismatch) return;
					if (activity !== recorded) written = activity.length;
					continue;
				}
				if (
					connections.size !==
					getOutgoingConnectionSet(previousGraph, module).size
				) {
					return;
				}
				const dependencies = rebuilt.newDependencies;
				for (let i = 0; i < dependencies.length; i++) {
					if (
						!isSameActivity(
							moduleGraph.getConnection(dependencies[i]),
							previousGraph.getConnection(rebuilt.dependencies[i])
						)
					) {
						return;
					}
				}
				if (sizeReadModules === true || sizeReadModules.has(module)) {
					const types = module.getSourceTypes();
					if (types.size !== rebuilt.sizes.size) return;
					for (const type of types) {
						if (module.size(type) !== rebuilt.sizes.get(type)) return;
					}
				}
				if (runtimes.length > 0) {
					for (const connection of connections) recordActivity(connection);
				}
			}
			activity.length = written;
			this._sealActivity = activity;
			moduleGraph._rewiredSinceSealCheck = new Set();
			return previous;
		} finally {
			previousGraph.unfreeze();
		}
	}

	/**
	 * Copy the previous build's chunks, chunk groups, chunk graph and ids, leaving its own as its stats read them.
	 * Rebuilt modules' new async blocks take their old ones' chunk groups.
	 * @param {SealRecord} previous the seal to reuse
	 * @returns {void}
	 */
	_reuseSeal(previous) {
		const { moduleGraph, chunkGraph } = this;
		const previousGraph = previous.moduleGraph;
		/** @type {Map<Chunk, Chunk>} */
		const chunks = new Map();
		for (const chunk of previous.chunks) {
			const copy = new Chunk(chunk.name, this._backCompat);
			copy._copySealFrom(chunk);
			chunks.set(chunk, copy);
			this.chunks.add(copy);
		}
		/** @type {Map<ChunkGroup, ChunkGroup>} */
		const chunkGroups = new Map();
		for (const chunkGroup of previous.chunkGroups) {
			const copy =
				chunkGroup instanceof Entrypoint
					? new Entrypoint(chunkGroup.options, chunkGroup.isInitial())
					: new ChunkGroup(chunkGroup.options);
			const { _children, _parents, _asyncEntrypoints, _blocks } = copy;
			const dependOn = copy instanceof Entrypoint ? copy._dependOn : undefined;
			Object.assign(copy, chunkGroup);
			copy._children = _children;
			copy._parents = _parents;
			copy._asyncEntrypoints = _asyncEntrypoints;
			copy._blocks = _blocks;
			copy.chunks = chunkGroup.chunks.map(
				(chunk) => /** @type {Chunk} */ (chunks.get(chunk))
			);
			for (const chunk of copy.chunks) chunk.addGroup(copy);
			copy.origins = chunkGroup.origins.map((origin) => ({ ...origin }));
			if (copy instanceof Entrypoint && dependOn !== undefined) {
				const entrypoint = /** @type {Entrypoint} */ (chunkGroup);
				copy._dependOn = dependOn;
				copy._runtimeChunk =
					entrypoint._runtimeChunk && chunks.get(entrypoint._runtimeChunk);
				copy._entrypointChunk =
					entrypoint._entrypointChunk &&
					chunks.get(entrypoint._entrypointChunk);
			}
			chunkGroups.set(chunkGroup, copy);
			this.chunkGroups.push(copy);
		}
		for (const [chunkGroup, copy] of chunkGroups) {
			for (const child of chunkGroup._children) {
				copy._children.add(/** @type {ChunkGroup} */ (chunkGroups.get(child)));
			}
			for (const parent of chunkGroup._parents) {
				copy._parents.add(/** @type {ChunkGroup} */ (chunkGroups.get(parent)));
			}
			for (const entrypoint of chunkGroup._asyncEntrypoints) {
				copy._asyncEntrypoints.add(
					/** @type {Entrypoint} */ (chunkGroups.get(entrypoint))
				);
			}
			if (copy instanceof Entrypoint) {
				for (const entrypoint of /** @type {Entrypoint} */ (chunkGroup)
					._dependOn) {
					copy._dependOn.add(
						/** @type {Entrypoint} */ (chunkGroups.get(entrypoint))
					);
				}
			}
		}
		for (const [name, entrypoint] of previous.entrypoints) {
			this.entrypoints.set(
				name,
				/** @type {Entrypoint} */ (chunkGroups.get(entrypoint))
			);
		}
		for (const entrypoint of previous.asyncEntrypoints) {
			this.asyncEntrypoints.push(
				/** @type {Entrypoint} */ (chunkGroups.get(entrypoint))
			);
		}
		for (const [name, chunk] of previous.namedChunks) {
			this.namedChunks.set(name, /** @type {Chunk} */ (chunks.get(chunk)));
		}
		for (const [name, chunkGroup] of previous.namedChunkGroups) {
			this.namedChunkGroups.set(
				name,
				/** @type {ChunkGroup} */ (chunkGroups.get(chunkGroup))
			);
		}
		chunkGraph._copyFrom(
			previous.chunkGraph,
			chunks,
			chunkGroups,
			this.modules
		);
		// `seal` already associated each module with this chunk graph
		for (const module of this.modules) {
			// order and depth live in the module graph, which each build forks
			moduleGraph._copyOrderFrom(previousGraph, module);
		}
		if (this._backCompat) {
			for (const chunk of this.chunks) {
				ChunkGraph.setChunkGraphForChunk(chunk, chunkGraph);
			}
		}
		const incremental = /** @type {Incremental} */ (this._incremental);
		for (const [module, before] of incremental.rebuiltModules) {
			const blocks = before.newBlocks;
			for (let i = 0; i < blocks.length; i++) {
				chunkGraph._replaceBlock(
					/** @type {AsyncDependenciesBlock} */ (before.blocks[i]),
					/** @type {AsyncDependenciesBlock} */ (blocks[i]),
					module
				);
			}
		}
	}

	/**
	 * Processes the provided callback.
	 * @param {Callback} callback signals when the call finishes
	 * @returns {void}
	 */
	seal(callback) {
		// WHY: by identity, as the seal sorts both lists; copied only where a tap
		// may ask for the additional seal that discards them.
		this._diagnosticsBeforeSeal = this.hooks.needAdditionalSeal.isUsed()
			? [[...this.errors], [...this.warnings]]
			: undefined;
		if (this._incremental !== undefined) this._incremental.capture();
		/**
		 * Processes the provided err.
		 * @param {WebpackError=} err err
		 * @returns {void}
		 */
		const finalCallback = (err) => {
			// a seal failing after an additional one began keeps what it set aside
			this._restoreDiscardedDiagnostics();
			this._stopQueues();
			// lazy barrel only acts during make; release its bookkeeping now
			this._lazyMake.clear();
			// unsafe-cache restore tables are only read during make; release them
			// so they stop pinning restored modules for the rest of the compilation
			this._restoredUnsafeCacheModuleEntries.clear();
			this._restoredUnsafeCacheEntries.clear();
			// a seal failing before module hashing would keep the previous build
			this._reusedChunkGraph = undefined;
			this.moduleGraph._rewiredSinceSealReuse = undefined;
			return callback(err);
		};

		// seal runs after make, so every module of the compilation is built
		const builtModules = /** @type {Set<Built>} */ (this.modules);

		if (this._backCompat) {
			for (const module of this.modules) {
				ChunkGraph.setChunkGraphForModule(module, this.chunkGraph);
			}
		}

		this._lazyMake.finishMake();
		this.hooks.seal.call();

		this.logger.time("optimize dependencies");
		while (this.hooks.optimizeDependencies.call(builtModules)) {
			/* empty */
		}
		this.hooks.afterOptimizeDependencies.call(builtModules);
		this.logger.timeEnd("optimize dependencies");

		// the comparison and the seal share what the frozen graph caches
		this.moduleGraph.freeze("seal");
		// before `beforeChunks`, where a plugin may move entries into others
		const sealEntries = this._sealRecordWanted()
			? this._recordEntries()
			: undefined;
		this._sealActivity = undefined;
		const reusedSeal =
			sealEntries !== undefined
				? this._findReusableSeal(sealEntries)
				: undefined;
		this._previousSeal = undefined;
		// closures read only these, so a stack captured during this seal can't
		// keep the previous build's record alive
		const reusedDiagnostics =
			reusedSeal !== undefined ? reusedSeal.diagnostics : undefined;
		/** @type {SealDiagnostics[]} */
		const diagnostics = [];
		/**
		 * Collects what a seal phase the next rebuild may skip reports.
		 * @param {number} errors errors reported before the phase
		 * @param {number} warnings warnings reported before the phase
		 * @returns {void}
		 */
		const collectDiagnostics = (errors, warnings) => {
			const phase = {
				errors: this.errors.slice(errors),
				warnings: this.warnings.slice(warnings)
			};
			// an unformatted stack keeps its call sites, and with them this seal
			for (const error of phase.errors) error.stack = `${error.stack}`;
			for (const warning of phase.warnings) {
				warning.stack = `${warning.stack}`;
			}
			diagnostics.push(phase);
		};
		/**
		 * Reports again what a skipped seal phase reported in the reused seal.
		 * @param {number} index the phase
		 * @returns {void}
		 */
		const replayDiagnostics = (index) => {
			const { errors, warnings } = /** @type {SealDiagnostics[]} */ (
				reusedDiagnostics
			)[index];
			for (const error of errors) this.errors.push(error);
			for (const warning of warnings) this.warnings.push(warning);
		};
		let errorCount = this.errors.length;
		let warningCount = this.warnings.length;
		if (reusedSeal !== undefined) {
			this.logger.time("create chunks");
			this.logger.log("Reusing the chunk graph");
			this._reuseSeal(reusedSeal);
			this._sealReused = true;
			// a tap only the previous build had may have shaped its graph hashes
			if (reusedSeal.keepsGraphHashes && this._hasOnlyGraphHashKeepingTaps()) {
				this._reusedChunkGraph = reusedSeal.chunkGraph;
				// WHY: the seal was compared as it stands now; a plugin may still retarget
				// a connection before modules hash, as in `shouldRecord`, which no tap
				// guard covers, and such a module's graph hash can't be copied.
				this.moduleGraph._rewiredSinceSealReuse = new Set();
			}
			replayDiagnostics(0);
			for (const phase of reusedSeal.diagnostics) diagnostics.push(phase);
		} else {
			if (this._sealRecordWanted()) this._sizeReadModules = new Set();
			this.logger.time("create chunks");
			if (this.hooks.beforeChunks.isUsed()) {
				// a tap may still change the graph
				this.moduleGraph.unfreeze();
				this.hooks.beforeChunks.call();
				this.moduleGraph.freeze("seal");
			}
			/** @type {Map<Entrypoint, Module[]>} */
			const chunkGraphInit = new Map();
			for (const [name, { dependencies, includeDependencies, options }] of this
				.entries) {
				const chunk = this.addChunk(name);
				if (options.filename) {
					chunk.filenameTemplate = options.filename;
				}
				const entrypoint = new Entrypoint(options);
				if (!options.dependOn && !options.runtime) {
					entrypoint.setRuntimeChunk(chunk);
				}
				entrypoint.setEntrypointChunk(chunk);
				this.namedChunkGroups.set(name, entrypoint);
				this.entrypoints.set(name, entrypoint);
				this.chunkGroups.push(entrypoint);

				if (entrypoint.pushChunk(chunk)) {
					chunk.addGroup(entrypoint);
				}

				/** @type {Set<Module>} */
				const entryModules = new Set();
				for (const dep of this.globalEntry.dependencies.length > 0
					? getRuntimeEntryPlugin().getOrderedDependencies(
							this.globalEntry.dependencies,
							dependencies
						)
					: dependencies) {
					entrypoint.addOrigin(
						null,
						{ name },
						/** @type {Dependency & { request: string }} */
						(dep).request
					);

					const module = this.moduleGraph.getModule(dep);
					if (module) {
						this.chunkGraph.connectChunkAndEntryModule(
							chunk,
							module,
							entrypoint
						);
						entryModules.add(module);
						const modulesList = chunkGraphInit.get(entrypoint);
						if (modulesList === undefined) {
							chunkGraphInit.set(entrypoint, [module]);
						} else {
							modulesList.push(module);
						}
					}
				}

				this.assignDepths(entryModules);

				/**
				 * Returns sorted deps.
				 * @param {Dependency[]} deps deps
				 * @returns {Module[]} sorted deps
				 */
				const mapAndSort = (deps) =>
					/** @type {Module[]} */
					(
						deps.map((dep) => this.moduleGraph.getModule(dep)).filter(Boolean)
					).sort(compareModulesByIdentifier);
				const includedModules = [
					...mapAndSort(this.globalEntry.includeDependencies),
					...mapAndSort(includeDependencies)
				];

				let modulesList = chunkGraphInit.get(entrypoint);
				if (modulesList === undefined) {
					chunkGraphInit.set(entrypoint, (modulesList = []));
				}
				for (const module of includedModules) {
					this.assignDepths([module]);
					modulesList.push(module);
				}
			}
			/** @type {Set<Chunk>} */
			const runtimeChunks = new Set();
			outer: for (const [
				name,
				{
					options: { dependOn, runtime }
				}
			] of this.entries) {
				if (dependOn && runtime) {
					const entry = /** @type {Entrypoint} */ (this.entrypoints.get(name));
					this.errors.push(
						new (getEntrypointDependOnRuntimeError())(
							name,
							entry.getEntrypointChunk()
						)
					);
				}
				if (dependOn) {
					const entry = /** @type {Entrypoint} */ (this.entrypoints.get(name));
					const referencedChunks = entry
						.getEntrypointChunk()
						.getAllReferencedChunks();
					for (const dep of dependOn) {
						const dependency = this.entrypoints.get(dep);
						if (!dependency) {
							throw new Error(
								`Entry ${name} depends on ${dep}, but this entry was not found`
							);
						}
						if (referencedChunks.has(dependency.getEntrypointChunk())) {
							const entryChunk = entry.getEntrypointChunk();
							this.errors.push(
								new (getCircularDependOnError())(name, dep, entryChunk)
							);
							entry.setRuntimeChunk(entryChunk);
							continue outer;
						}

						entry.addDependOn(dependency);

						if (dependency.addChild(entry)) {
							entry.addParent(dependency);
						}
					}
				} else if (runtime) {
					const entry = /** @type {Entrypoint} */ (this.entrypoints.get(name));
					let chunk = this.namedChunks.get(runtime);
					if (chunk) {
						if (!runtimeChunks.has(chunk)) {
							/** @type {Chunk} */
							const entryChunk = entry.getEntrypointChunk();
							this.errors.push(
								new (getEntrypointAsRuntimeError())(name, runtime, entryChunk)
							);
							entry.setRuntimeChunk(entryChunk);
							continue;
						}
					} else {
						chunk = this.addChunk(runtime);
						chunk.preventIntegration = true;
						runtimeChunks.add(chunk);
					}
					entry.unshiftChunk(chunk);
					chunk.addGroup(entry);
					entry.setRuntimeChunk(chunk);
				}
			}
			// WHY: a runtime chunk takes its options from one entrypoint, so only a
			// build with several can share one; most builds and child compilers have one.
			if (this.entrypoints.size > 1) {
				for (const entry of this.entrypoints.values()) {
					const runtimeChunk = /** @type {Chunk} */ (entry.getRuntimeChunk());
					const owner = /** @type {EntryOptions} */ (
						runtimeChunk.getEntryOptions()
					);
					if (owner === entry.options) continue;
					const ignored = getIgnoredRuntimeEntryOptions(
						entry.options,
						owner,
						this.outputOptions
					);
					if (ignored !== undefined) {
						this.warnings.push(
							new (getConflictingEntryRuntimeOptionsWarning())(
								/** @type {string} */ (entry.name),
								/** @type {string} */ (owner.name),
								runtimeChunk,
								ignored
							)
						);
					}
				}
			}

			buildChunkGraph(this, chunkGraphInit);
			collectDiagnostics(errorCount, warningCount);
		}

		this._lazyMake.checkMissingModules(this.chunkGraph);

		this.hooks.afterChunks.call(this.chunks);
		this.logger.timeEnd("create chunks");

		this.logger.time("optimize");
		this.hooks.optimize.call();

		while (this.hooks.optimizeModules.call(builtModules)) {
			/* empty */
		}
		this.hooks.afterOptimizeModules.call(builtModules);

		if (reusedSeal !== undefined) {
			replayDiagnostics(1);
		} else {
			errorCount = this.errors.length;
			warningCount = this.warnings.length;
			while (this.hooks.optimizeChunks.call(this.chunks, this.chunkGroups)) {
				/* empty */
			}
			this.hooks.afterOptimizeChunks.call(this.chunks, this.chunkGroups);
			collectDiagnostics(errorCount, warningCount);
		}
		const sizeReadModules = reusedSeal
			? reusedSeal.sizeReadModules
			: this._sizeReadModules;
		this._sizeReadModules = undefined;

		this.hooks.optimizeTree.callAsync(this.chunks, builtModules, (err) => {
			if (err) {
				return finalCallback(
					makeWebpackError(err, "Compilation.hooks.optimizeTree")
				);
			}

			this.hooks.afterOptimizeTree.call(this.chunks, builtModules);

			this.hooks.optimizeChunkModules.callAsync(
				this.chunks,
				builtModules,
				(err) => {
					if (err) {
						return finalCallback(
							makeWebpackError(err, "Compilation.hooks.optimizeChunkModules")
						);
					}

					this.hooks.afterOptimizeChunkModules.call(this.chunks, builtModules);

					const shouldRecord = this.hooks.shouldRecord.call() !== false;

					if (this._sealReused) {
						// the reused modules and chunks keep their ids
						replayDiagnostics(2);
					} else {
						errorCount = this.errors.length;
						warningCount = this.warnings.length;
						this.hooks.reviveModules.call(
							builtModules,
							/** @type {Records} */
							(this.records)
						);
						this.hooks.beforeModuleIds.call(builtModules);
						this.hooks.moduleIds.call(builtModules);
						this.hooks.optimizeModuleIds.call(builtModules);
						this.hooks.afterOptimizeModuleIds.call(builtModules);

						this.hooks.reviveChunks.call(
							this.chunks,
							/** @type {Records} */
							(this.records)
						);
						this.hooks.beforeChunkIds.call(this.chunks);
						this.hooks.chunkIds.call(this.chunks);
						this.hooks.optimizeChunkIds.call(this.chunks);
						this.hooks.afterOptimizeChunkIds.call(this.chunks);
						collectDiagnostics(errorCount, warningCount);
					}

					this.assignRuntimeIds();

					this.sortItemsWithChunkIds();

					if (shouldRecord) {
						this.hooks.recordModules.call(
							builtModules,
							/** @type {Records} */
							(this.records)
						);
						this.hooks.recordChunks.call(
							this.chunks,
							/** @type {Records} */
							(this.records)
						);
					}

					this.hooks.optimizeCodeGeneration.call(builtModules);

					this.hooks.beforeModuleHash.call();

					// after optimizeCodeGeneration, which mangles export names, and
					// beforeModuleHash, which moves the bindings of a module library
					this.logger.time("compute affected modules with chunk graph");
					this._computeAffectedModulesWithChunkGraph();
					this.logger.timeEnd("compute affected modules with chunk graph");
					this.logger.timeEnd("optimize");

					this.logger.time("module hashing");
					this.createModuleHashes();
					this._reusedChunkGraph = undefined;
					this.moduleGraph._rewiredSinceSealReuse = undefined;
					this.hooks.afterModuleHash.call();
					this.logger.timeEnd("module hashing");

					this.logger.time("code generation");
					this.hooks.beforeCodeGeneration.call();
					this.codeGeneration((err) => {
						if (err) {
							return finalCallback(err);
						}
						this.hooks.afterCodeGeneration.call();
						this.logger.timeEnd("code generation");

						this.logger.time("runtime requirements");
						this.hooks.beforeRuntimeRequirements.call();
						this.processRuntimeRequirements();
						this._attachPendingRuntimeModules((err) => {
							if (err) {
								return finalCallback(err);
							}
							this.hooks.afterRuntimeRequirements.call();
							this.logger.timeEnd("runtime requirements");

							this.logger.time("hashing");
							this.hooks.beforeHash.call();
							const codeGenerationJobs = this.createHash();
							this.hooks.afterHash.call();
							this.logger.timeEnd("hashing");

							this._runCodeGenerationJobs(codeGenerationJobs, (err) => {
								if (err) {
									return finalCallback(err);
								}

								if (shouldRecord) {
									this.logger.time("record hash");
									this.hooks.recordHash.call(
										/** @type {Records} */
										(this.records)
									);
									this.logger.timeEnd("record hash");
								}

								this.logger.time("module assets");
								this.clearAssets();

								this.hooks.beforeModuleAssets.call();
								this.createModuleAssets();
								this.logger.timeEnd("module assets");

								const cont = () => {
									this.logger.time("process assets");
									this.hooks.processAssets.callAsync(this.assets, (err) => {
										if (err) {
											return finalCallback(
												makeWebpackError(err, "Compilation.hooks.processAssets")
											);
										}
										this.hooks.afterProcessAssets.call(this.assets);
										this.logger.timeEnd("process assets");
										this.assets =
											/** @type {CompilationAssets} */
											(
												this._backCompat
													? soonFrozenObjectDeprecation(
															this.assets,
															"Compilation.assets",
															"DEP_WEBPACK_COMPILATION_ASSETS",
															`BREAKING CHANGE: No more changes should happen to Compilation.assets after sealing the Compilation.
		Do changes to assets earlier, e. g. in Compilation.hooks.processAssets.
		Make sure to select an appropriate stage from Compilation.PROCESS_ASSETS_STAGE_*.`
														)
													: Object.freeze(this.assets)
											);

										this.summarizeDependencies();
										if (shouldRecord) {
											this.hooks.record.call(
												this,
												/** @type {Records} */
												(this.records)
											);
										}

										this._restoreDiscardedDiagnostics();
										if (this.hooks.needAdditionalSeal.call()) {
											this.unseal();
											return this.seal(callback);
										}
										return this.hooks.afterSeal.callAsync((err) => {
											if (err) {
												return finalCallback(
													makeWebpackError(err, "Compilation.hooks.afterSeal")
												);
											}
											this.fileSystemInfo.logStatistics();
											if (
												sizeReadModules !== undefined &&
												diagnostics.length === 3 &&
												this._sealRecordWanted() &&
												// a tap only this build had may have shaped its chunks
												this._hasOnlyRepeatableSealTaps()
											) {
												this._sealRecord = this._createSealRecord(
													diagnostics,
													sizeReadModules,
													/** @type {Map<string | undefined, EntryRecord>} */
													(sealEntries)
												);
											}
											this._sealActivity = undefined;
											finalCallback();
										});
									});
								};

								this.logger.time("create chunk assets");
								if (this.hooks.shouldGenerateChunkAssets.call() !== false) {
									this.hooks.beforeChunkAssets.call();
									this.createChunkAssets((err) => {
										this.logger.timeEnd("create chunk assets");
										if (err) {
											return finalCallback(err);
										}
										cont();
									});
								} else {
									this.logger.timeEnd("create chunk assets");
									cont();
								}
							});
						});
					});
				}
			);
		});
	}

	/**
	 * Report dependency errors and warnings.
	 * @param {Module} module module to report from
	 * @param {DependenciesBlock[]} blocks blocks to report from
	 * @returns {boolean} true, when it has warnings or errors
	 */
	reportDependencyErrorsAndWarnings(module, blocks) {
		let hasProblems = false;
		for (const block of blocks) {
			const dependencies = block.dependencies;

			for (const d of dependencies) {
				const warnings = d.getWarnings(this.moduleGraph);
				for (const w of warnings || []) {
					// A consolidated dependency (e.g. CssIcssExportDependency) carries
					// per-item locations on the error itself; fall back to the
					// dependency loc for the usual one-loc-per-dependency case.
					const warning = new (getModuleDependencyWarning())(
						module,
						w,
						w.loc || d.loc
					);
					this.warnings.push(warning);
					hasProblems = true;
				}
				const errors = d.getErrors(this.moduleGraph);
				for (const e of errors || []) {
					const error = new (getModuleDependencyError())(
						module,
						e,
						e.loc || d.loc
					);
					this.errors.push(error);
					hasProblems = true;
				}
			}

			if (this.reportDependencyErrorsAndWarnings(module, block.blocks)) {
				hasProblems = true;
			}
		}
		return hasProblems;
	}

	/**
	 * Generates code and runtime requirements for this module.
	 * @param {Callback} callback callback
	 */
	codeGeneration(callback) {
		const { chunkGraph } = this;
		this.codeGenerationResults = new CodeGenerationResults(
			this.options.output.hashFunction
		);
		/** @type {CodeGenerationJobs} */
		const jobs = [];
		/** @type {Module} */
		let jobModule;
		/**
		 * Adds the job of the current module in its only runtime.
		 * @param {RuntimeSpec} runtime the runtime
		 * @returns {void}
		 */
		const addJob = (runtime) => {
			const hash = chunkGraph.getModuleHash(jobModule, runtime);
			jobs.push({ module: jobModule, hash, runtime, runtimes: [runtime] });
		};
		for (const module of this.modules) {
			const runtimes = chunkGraph.getModuleRuntimes(module);
			if (runtimes.size === 1) {
				// without the iterator `for...of` allocates per module in this once-per-build walk
				jobModule = module;
				runtimes.forEach(addJob);
			} else if (runtimes.size > 1) {
				/** @type {Map<string, { runtimes: RuntimeSpec[] }>} */
				const map = new Map();
				for (const runtime of runtimes) {
					const hash = chunkGraph.getModuleHash(module, runtime);
					const job = map.get(hash);
					if (job === undefined) {
						const newJob = { module, hash, runtime, runtimes: [runtime] };
						jobs.push(newJob);
						map.set(hash, newJob);
					} else {
						job.runtimes.push(runtime);
					}
				}
			}
		}

		this._runCodeGenerationJobs(jobs, callback);
	}

	/**
	 * Offer source one language embeds in another to `renderEmbeddedSource`. The
	 * hook is async and generation is not, so the first pass returns the source
	 * untouched and records it; `_resolveEmbeddedSources` awaits the hook and
	 * generates those modules again, when the resolved source is waiting here.
	 * @param {Source} source the embedded source
	 * @param {EmbeddedSourceInfo} info what it is and where it is going
	 * @returns {Source} the resolved source, or `source` until it is resolved
	 */
	_resolveEmbeddedSource(source, info) {
		// Untapped, nothing can change: skip reading the text and the second pass.
		if (this.hooks.renderEmbeddedSource.taps.length === 0) return source;
		const text = /** @type {string} */ (source.source());
		// Everything the hook is handed is in the key: a tap answers per language
		// pair, so identical text offered as two of them is two questions.
		const key = `${info.type}\0${info.hostType}\0${info.as || ""}\0${text}`;
		const resolved = this._embeddedSources.get(info.module);
		if (resolved !== undefined) {
			const hit = resolved.get(key);
			if (hit !== undefined) return hit;
		}
		getOrInsert(this._pendingEmbeddedSources, info.module, () => new Map()).set(
			key,
			{ source, info, jobModule: this._generatingModule || info.module }
		);
		return source;
	}

	/**
	 * Whether source `module` embeds waits for `renderEmbeddedSource`, after which
	 * the module generating it is generated again.
	 * @param {Module} module the module holding the embedded source
	 * @returns {boolean} true, when its embedded source waits to be resolved
	 */
	_isEmbeddedSourcePending(module) {
		return this._pendingEmbeddedSources.has(module);
	}

	/**
	 * Run `renderEmbeddedSource` over everything the last pass recorded, then
	 * generate those modules again so the resolved source is the one embedded.
	 * @private
	 * @param {CodeGenerationJobs} jobs the jobs the last pass ran
	 * @param {Callback} callback callback
	 * @returns {void}
	 */
	_resolveEmbeddedSources(jobs, callback) {
		if (this._pendingEmbeddedSources.size === 0) return callback();
		/** @type {{ key: string, source: Source, info: EmbeddedSourceInfo, jobModule: Module }[]} */
		const pending = [];
		for (const byKey of this._pendingEmbeddedSources.values()) {
			for (const [key, entry] of byKey) {
				pending.push({ key, ...entry });
			}
		}
		this._pendingEmbeddedSources.clear();
		asyncLib.each(
			pending,
			({ key, source, info }, cb) => {
				this.hooks.renderEmbeddedSource.callAsync(
					source,
					info,
					/**
					 * @param {(Error | null)=} err error
					 * @param {Source=} result the resolved source
					 * @returns {void}
					 */
					(err, result) => {
						if (err) return cb(err);
						getOrInsert(
							this._embeddedSources,
							info.module,
							() => new Map()
						).set(key, result || source);
						cb();
					}
				);
			},
			(/** @type {Error | null | undefined} */ err) => {
				if (err) return callback(/** @type {WebpackError} */ (err));
				const affected = new Set(pending.map(({ jobModule }) => jobModule));
				// A module referencing one of these may have copied what it generated
				// into its own code (an analyzable `new URL`), so it goes again after.
				/** @type {Set<Module>} */
				const referencing = new Set();
				for (const { info } of pending) {
					for (const connection of this.moduleGraph.getIncomingConnections(
						info.module
					)) {
						const { originModule } = connection;
						if (originModule !== null && !affected.has(originModule)) {
							referencing.add(originModule);
						}
					}
				}

				const redo = [
					...jobs.filter(({ module }) => affected.has(module)),
					// A referencing module concatenated into another is generated as
					// part of it, so the job to redo is the concatenated module's.
					...jobs.filter(({ module }) => {
						if (affected.has(module)) return false;
						if (referencing.has(module)) return true;
						if (module.getRootModule() === module) return false;
						for (const inner of module.getSourceModules()) {
							if (referencing.has(inner)) return true;
						}
						return false;
					})
				];
				// Generated directly rather than through the codegen cache: the module
				// hash is unchanged, so the cache would hand back the first pass again.
				const results =
					/** @type {CodeGenerationResults} */
					(this.codeGenerationResults);
				const cacheEnabled = this._codeGenerationCache.isEnabled();
				/** @type {{ module: Module, hash: string, runtimes: RuntimeSpec[], result: CodeGenerationResult }[]} */
				const toStore = [];
				for (const { module, hash, runtime, runtimes } of redo) {
					/** @type {CodeGenerationResult} */
					let result;
					let failed = false;
					this.runtimeTemplate.beginAnalyzableDemand();
					try {
						this._generatingModule = module;
						result = /** @type {Built} */ (module).codeGeneration({
							chunkGraph: this.chunkGraph,
							moduleGraph: this.moduleGraph,
							dependencyTemplates: this.dependencyTemplates,
							runtimeTemplate: this.runtimeTemplate,
							runtime,
							runtimes,
							codeGenerationResults: results,
							compilation: this
						});
					} catch (err) {
						// Reported and carried on with, as the first pass does: a throw
						// here would leave the build with no error to show for it.
						this.errors.push(
							new (getCodeGenerationError())(module, toError(err))
						);
						result = {
							sources: new Map(),
							runtimeRequirements: null,
							data: undefined
						};
						failed = true;
					} finally {
						this._generatingModule = undefined;
					}
					withAnalyzableDemand(
						result,
						this.runtimeTemplate.finishAnalyzableDemand()
					);
					if (cacheEnabled && !failed) {
						// The first pass's bailouts stay with the result, as a restored
						// module never records them again.
						const first = results.get(module, runtime);
						const bailouts = first.data && first.data.get("analyzableBailouts");
						if (bailouts !== undefined) {
							/** @type {CodeGenerationResultData} */
							const data = result.data || new Map();
							data.set("analyzableBailouts", bailouts);
							result.data = data;
						}
						toStore.push({ module, hash, runtimes, result });
						// the first pass is remembered until this one is stored
						const remembered = this._getRememberedCodeGenerations();
						if (remembered !== undefined) remembered.delete(module);
					}
					for (const r of runtimes) results.add(module, r, result);
				}
				// WHY: the cache still holds the first pass under the same hash; a
				// rebuild restoring it would never ask `renderEmbeddedSource` again.
				asyncLib.each(
					toStore,
					({ module, hash, runtimes, result }, cb) => {
						MultiItemCache.from(
							runtimes.map((runtime) =>
								this._codeGenerationCache.getItemCache(
									`${module.identifier()}|${getRuntimeKey(runtime)}`,
									`${hash}|${this.dependencyTemplates.getHash()}`
								)
							)
						).store(result, (err) => {
							if (!err) {
								this._rememberCodeGeneration(module, hash, runtimes, result);
							}
							cb(err);
						});
					},
					(err) => {
						if (err) return callback(/** @type {WebpackError} */ (err));
						// A tap that changed the source again is resolved on the next round.
						this._resolveEmbeddedSources(redo, callback);
					}
				);
			}
		);
	}

	/**
	 * Run code generation jobs.
	 * @private
	 * @param {CodeGenerationJobs} jobs code generation jobs
	 * @param {Callback} callback callback
	 * @returns {void}
	 */
	_runCodeGenerationJobs(jobs, callback) {
		if (jobs.length === 0) {
			return callback();
		}
		// `jobs` is reassigned per iteration; embedded source is resolved over all.
		// Untapped nothing is recorded, so the array is not held past its iteration.
		const allJobs =
			this.hooks.renderEmbeddedSource.taps.length === 0 ? undefined : jobs;
		let statModulesFromCache = 0;
		let statModulesGenerated = 0;
		const { chunkGraph, moduleGraph, dependencyTemplates, runtimeTemplate } =
			this;
		const results =
			/** @type {CodeGenerationResults} */
			(this.codeGenerationResults);
		/** @type {WebpackError[]} */
		const errors = [];
		/** @type {NotCodeGeneratedModules | undefined} */
		let notCodeGeneratedModules;
		// Modules in a cycle that left no module free, generated in the next iteration anyway.
		/** @type {Set<Module> | undefined} */
		let forcedModules;
		/**
		 * The modules that wait on themselves through the code generation dependencies of the not generated ones.
		 * @param {Set<Module>} pending modules whose code is not generated yet
		 * @returns {Set<Module>} the modules in a cycle
		 */
		const findCycles = (pending) => {
			/** @type {Set<Module>} */
			const inCycle = new Set();
			// Iterative Tarjan traversal. A finished component frees its stack indices.
			/** @type {Map<Module, number>} */
			const indices = new Map();
			/** @type {Module[]} */
			const component = [];
			/** @type {{ module: Module, index: number, low: number, next: number }[]} */
			const stack = [];

			/**
			 * @param {Module} module module to visit
			 * @returns {void}
			 */
			const visit = (module) => {
				const index = component.length;
				indices.set(module, index);
				component.push(module);
				stack.push({ module, index, low: index, next: 0 });
			};

			for (const start of pending) {
				if (indices.has(start)) continue;
				visit(start);
				while (stack.length > 0) {
					const frame = stack[stack.length - 1];
					const { module } = frame;
					const deps = module.codeGenerationDependencies;
					if (deps !== undefined && frame.next < deps.length) {
						const target = moduleGraph.getModule(deps[frame.next++]);
						if (!target || !pending.has(target)) continue;
						const targetIndex = indices.get(target);
						if (targetIndex === undefined) {
							visit(target);
						} else if (targetIndex >= 0) {
							if (target === module) inCycle.add(module);
							if (targetIndex < frame.low) frame.low = targetIndex;
						}
						continue;
					}
					stack.pop();
					if (frame.low === frame.index) {
						const cyclic = component.length > frame.index + 1;
						while (component.length > frame.index) {
							const member = /** @type {Module} */ (component.pop());
							indices.set(member, -1);
							if (cyclic) inCycle.add(member);
						}
					} else {
						const parent = stack[stack.length - 1];
						if (frame.low < parent.low) parent.low = frame.low;
					}
				}
			}
			return inCycle;
		};
		const runIteration = () => {
			const forced = forcedModules;
			forcedModules = undefined;
			/** @type {CodeGenerationJobs} */
			let delayedJobs = [];
			/** @type {Set<Module>} */
			let delayedModules = new Set();
			asyncLib.eachLimit(
				jobs,
				this.options.parallelism,
				(job, callback) => {
					const { module } = job;
					const { codeGenerationDependencies } = module;
					if (
						(forced === undefined || !forced.has(module)) &&
						codeGenerationDependencies !== undefined &&
						codeGenerationDependencies.some((dep) => {
							const referencedModule = moduleGraph.getModule(dep);
							// Nothing resolved it, so it is never code-generated and
							// waiting on it would stall instead of ordering anything.
							if (!referencedModule) return false;
							return (
								notCodeGeneratedModules === undefined ||
								notCodeGeneratedModules.has(referencedModule)
							);
						})
					) {
						delayedJobs.push(job);
						delayedModules.add(module);
						return callback();
					}
					const { hash, runtime, runtimes } = job;
					this._codeGenerationModule(
						module,
						runtime,
						runtimes,
						hash,
						dependencyTemplates,
						chunkGraph,
						moduleGraph,
						runtimeTemplate,
						errors,
						results,
						(err, codeGenerated) => {
							if (codeGenerated) statModulesGenerated++;
							else statModulesFromCache++;
							callback(err);
						}
					);
				},
				(/** @type {Error | null | undefined} */ err) => {
					if (err) return callback(/** @type {WebpackError} */ (err));
					if (delayedJobs.length > 0) {
						// A cycle never frees a module, so generate its modules and let templates report.
						if (delayedJobs.length === jobs.length) {
							forcedModules = findCycles(delayedModules);
						}
						jobs = delayedJobs;
						delayedJobs = [];
						notCodeGeneratedModules = delayedModules;
						delayedModules = new Set();
						return runIteration();
					}
					if (errors.length > 0) {
						errors.sort(
							compareSelect((err) => err.module, compareModulesByIdentifier)
						);
						for (const error of errors) {
							this.errors.push(error);
						}
					}
					this.logger.log(
						`${Math.round(
							(100 * statModulesGenerated) /
								(statModulesGenerated + statModulesFromCache)
						)}% code generated (${statModulesGenerated} generated, ${statModulesFromCache} from cache)`
					);
					this._resolveEmbeddedSources(allJobs || jobs, (err) => {
						this._embeddedSources.clear();
						this._pendingEmbeddedSources.clear();
						callback(err);
					});
				}
			);
		};
		runIteration();
	}

	/**
	 * Code generation module.
	 * @param {Module} module module
	 * @param {RuntimeSpec} runtime runtime
	 * @param {RuntimeSpec[]} runtimes runtimes
	 * @param {string} hash hash
	 * @param {DependencyTemplates} dependencyTemplates dependencyTemplates
	 * @param {ChunkGraph} chunkGraph chunkGraph
	 * @param {ModuleGraph} moduleGraph moduleGraph
	 * @param {RuntimeTemplate} runtimeTemplate runtimeTemplate
	 * @param {WebpackError[]} errors errors
	 * @param {CodeGenerationResults} results results
	 * @param {(err?: WebpackError | null, result?: boolean) => void} callback callback
	 * @returns {void}
	 */
	_codeGenerationModule(
		module,
		runtime,
		runtimes,
		hash,
		dependencyTemplates,
		chunkGraph,
		moduleGraph,
		runtimeTemplate,
		errors,
		results,
		callback
	) {
		const cacheEnabled = this._codeGenerationCache.isEnabled();
		/** @type {string | undefined} */
		let templatesHash;
		// WHY: most modules of a rebuild end here, so this path allocates nothing
		if (cacheEnabled) {
			templatesHash = dependencyTemplates.getHash();
			const remembered = this._getRememberedCodeGenerations();
			const entry =
				remembered !== undefined ? remembered.get(module) : undefined;
			if (
				entry !== undefined &&
				entry.hash === hash &&
				entry.templatesHash === templatesHash &&
				isForRuntimes(entry, runtimes)
			) {
				restoreCodeGeneration(
					module,
					runtimes,
					runtimeTemplate,
					results,
					entry.result
				);
				return callback(null, false);
			}
		}
		const context = {
			chunkGraph,
			moduleGraph,
			dependencyTemplates,
			runtimeTemplate,
			runtime,
			runtimes,
			codeGenerationResults: results,
			compilation: this
		};
		// without a cache backend, skip building the cache keys - the module
		// identifier strings are large (concatenated modules join all inner ids)
		if (!cacheEnabled) {
			return this._runCodeGeneration(module, context, (err, result) => {
				if (err) {
					errors.push(new (getCodeGenerationError())(module, toError(err)));
					result = {
						sources: new Map(),
						runtimeRequirements: null,
						data: undefined
					};
				}
				for (const runtime of runtimes) {
					results.add(
						module,
						runtime,
						/** @type {CodeGenerationResult} */ (result)
					);
				}
				callback(null, true);
			});
		}
		const cache = MultiItemCache.from(
			runtimes.map((runtime) =>
				this._codeGenerationCache.getItemCache(
					`${module.identifier()}|${getRuntimeKey(runtime)}`,
					`${hash}|${templatesHash}`
				)
			)
		);
		cache.get(
			(err, /** @type {CodeGenerationResult | undefined} */ cachedResult) => {
				if (err) return callback(/** @type {WebpackError} */ (err));
				if (cachedResult) {
					this._rememberCodeGeneration(module, hash, runtimes, cachedResult);
					restoreCodeGeneration(
						module,
						runtimes,
						runtimeTemplate,
						results,
						cachedResult
					);
					return callback(null, false);
				}
				this._runCodeGeneration(module, context, (err, result, bailouts) => {
					if (err) {
						errors.push(new (getCodeGenerationError())(module, toError(err)));
						/** @type {CodeGenerationResult} */
						const failed = {
							sources: new Map(),
							runtimeRequirements: null,
							data: undefined
						};
						// Not stored: a cache hit would replay it without the error
						for (const runtime of runtimes) {
							results.add(module, runtime, failed);
						}
						return callback(null, true);
					} else if (bailouts !== undefined) {
						// The bailouts travel with the result: a restored module never runs
						// the code generation that would record them again.
						const generated = /** @type {CodeGenerationResult} */ (result);
						/** @type {CodeGenerationResultData} */
						const data = generated.data || new Map();
						data.set("analyzableBailouts", bailouts);
						generated.data = data;
					}
					const generated = /** @type {CodeGenerationResult} */ (result);
					for (const runtime of runtimes) {
						results.add(module, runtime, generated);
					}
					cache.store(generated, (err) => {
						// a result the cache refused is generated again rather than reused
						if (!err) {
							this._rememberCodeGeneration(module, hash, runtimes, generated);
						}
						callback(/** @type {WebpackError} */ (err), true);
					});
				});
			}
		);
	}

	/**
	 * Returns the last code generation result of each module of this compiler.
	 * @private
	 * @returns {WeakMap<Module, RememberedCodeGeneration> | undefined} the remembered results, unless the cache keeps nothing in memory
	 */
	_getRememberedCodeGenerations() {
		if (!this._remembersCodeGenerations) return;
		let remembered = this._rememberedCodeGenerations;
		if (remembered === undefined) {
			remembered = rememberedCodeGenerations.get(this.compiler);
			if (remembered === undefined) {
				remembered = new WeakMap();
				rememberedCodeGenerations.set(this.compiler, remembered);
			}
			this._rememberedCodeGenerations = remembered;
		}
		return remembered;
	}

	/**
	 * Drops the remembered code generation results of this compiler, once it is closed.
	 * @returns {void}
	 */
	_releaseRememberedCodeGenerations() {
		rememberedCodeGenerations.delete(this.compiler);
		this._rememberedCodeGenerations = undefined;
	}

	/**
	 * Remembers a module's code generation result as the cache stores it.
	 * @private
	 * @param {Module} module the module
	 * @param {string} hash the module hash it was generated for
	 * @param {RuntimeSpec[]} runtimes the runtimes it was generated for
	 * @param {CodeGenerationResult} result the result
	 * @returns {void}
	 */
	_rememberCodeGeneration(module, hash, runtimes, result) {
		const remembered = this._getRememberedCodeGenerations();
		if (remembered === undefined) return;
		remembered.set(module, {
			hash,
			templatesHash: this.dependencyTemplates.getHash(),
			runtimeKeys: runtimes.map(getRuntimeKey),
			result
		});
	}

	/**
	 * Runs a module's code generation, which may defer its last part: a
	 * concatenated module waits for the scope parses it sent to threads. The
	 * deferred part runs in a bailout collection of its own, as other modules
	 * generate in between.
	 * @param {Module} module the module
	 * @param {CodeGenerationContext} context the context
	 * @param {(err: Error | null, result?: CodeGenerationResult, bailouts?: string[]) => void} callback called with the result and the bailouts it recorded
	 * @returns {void}
	 */
	_runCodeGeneration(module, context, callback) {
		const { runtimeTemplate } = context;
		/**
		 * @param {() => CodeGenerationResult | Promise<() => CodeGenerationResult>} fn the generation
		 * @param {AnalyzableDemand=} demand what an earlier part of it wrote
		 * @returns {[Error | null, (CodeGenerationResult | Promise<() => CodeGenerationResult>)?, (string[] | undefined)?]} its outcome
		 */
		const collect = (fn, demand) => {
			this._generatingModule = module;
			runtimeTemplate.beginAnalyzableBailouts(module);
			runtimeTemplate.beginAnalyzableDemand(demand);
			try {
				return [null, fn()];
			} catch (err) {
				return [toError(err)];
			} finally {
				this._generatingModule = undefined;
			}
		};
		this.codeGeneratedModules.add(module);
		const [err, result] = collect(() =>
			/** @type {Built} */ (module).deferrableCodeGeneration(context)
		);
		const demand = runtimeTemplate.finishAnalyzableDemand();
		const bailouts = runtimeTemplate.finishAnalyzableBailouts();
		if (err) return callback(err);
		if (result instanceof Promise) {
			result.then(
				(finish) => {
					const [err, finished] = collect(finish, demand);
					const allDemand = runtimeTemplate.finishAnalyzableDemand();
					const more = runtimeTemplate.finishAnalyzableBailouts();
					if (err) return callback(err);
					callback(
						null,
						withAnalyzableDemand(
							/** @type {CodeGenerationResult} */ (finished),
							allDemand
						),
						bailouts === undefined
							? more
							: more === undefined
								? bailouts
								: [...bailouts, ...more]
					);
				},
				(err) => callback(toError(err))
			);
			return;
		}
		callback(
			null,
			withAnalyzableDemand(
				/** @type {CodeGenerationResult} */ (result),
				demand
			),
			bailouts
		);
	}

	_getChunkGraphEntries() {
		/** @type {Set<Chunk>} */
		const treeEntries = new Set();
		for (const ep of this.entrypoints.values()) {
			const chunk = ep.getRuntimeChunk();
			if (chunk) treeEntries.add(chunk);
		}
		for (const ep of this.asyncEntrypoints) {
			const chunk = ep.getRuntimeChunk();
			if (chunk) treeEntries.add(chunk);
		}
		return treeEntries;
	}

	/**
	 * Process runtime requirements.
	 * @param {object} options options
	 * @param {ChunkGraph=} options.chunkGraph the chunk graph
	 * @param {Iterable<Module>=} options.modules modules
	 * @param {Iterable<Chunk>=} options.chunks chunks
	 * @param {CodeGenerationResults=} options.codeGenerationResults codeGenerationResults
	 * @param {Iterable<Chunk>=} options.chunkGraphEntries chunkGraphEntries
	 * @returns {void}
	 */
	processRuntimeRequirements({
		chunkGraph = this.chunkGraph,
		modules = this.modules,
		chunks = this.chunks,
		codeGenerationResults = /** @type {CodeGenerationResults} */ (
			this.codeGenerationResults
		),
		chunkGraphEntries = this._getChunkGraphEntries()
	} = {}) {
		const context = { chunkGraph, codeGenerationResults };
		const { moduleMemCaches2 } = this;
		this.logger.time("runtime requirements.modules");
		const additionalModuleRuntimeRequirements =
			this.hooks.additionalModuleRuntimeRequirements;
		const runtimeRequirementInModule = this.hooks.runtimeRequirementInModule;
		// Building the key per module would allocate and hash a new string each time
		/** @type {Map<RuntimeSpec, MemCacheKey<RuntimeRequirements | null>>} */
		const memCacheKeys = new Map();
		let interned = internedRuntimeRequirements.get(this.compiler);
		if (interned === undefined && !moduleMemCaches2) {
			interned = { set: undefined, next: undefined };
			internedRuntimeRequirements.set(this.compiler, interned);
		}
		// Build-time execution passes its own chunks and chunk graph
		const previousChunkUnions =
			moduleMemCaches2 && chunks === this.chunks
				? chunkRuntimeRequirementsCache.get(this.compiler) || new Map()
				: undefined;
		// WHY: this pass runs once per rebuild over every module, too rarely for V8 to
		// optimize away a `for...of` iterator result per runtime and requirement;
		// `forEach` with these callbacks, made once, allocates none
		/** @type {Built} */
		let currentModule;
		/** @type {MemCache | undefined} */
		let currentMemCache;
		/** @type {RuntimeRequirements} */
		let currentSet;
		/**
		 * Calls the hook of one runtime requirement of the current module.
		 * @param {string} r a runtime requirement
		 * @returns {void}
		 */
		const callRequirementHook = (r) => {
			const hook = runtimeRequirementInModule.get(r);
			if (hook !== undefined) hook.call(currentModule, currentSet, context);
		};
		/**
		 * Collects the runtime requirements of the current module in one runtime.
		 * @param {RuntimeSpec} runtime a runtime of the module
		 * @returns {void}
		 */
		const processModuleRuntime = (runtime) => {
			const module = currentModule;
			const memCache = currentMemCache;
			/** @type {MemCacheKey<RuntimeRequirements | null> | undefined} */
			let memCacheKey;
			if (memCache) {
				memCacheKey = memCacheKeys.get(runtime);
				if (memCacheKey === undefined) {
					memCacheKey = moduleRuntimeRequirementsKey(runtime);
					memCacheKeys.set(runtime, memCacheKey);
				}
				const cached = memCache.get(memCacheKey);
				if (cached !== undefined) {
					if (cached !== null) {
						chunkGraph.addModuleRuntimeRequirements(
							module,
							runtime,
							cached,
							false
						);
					}
					return;
				}
			}
			/** @type {RuntimeRequirements} */
			let set;
			const runtimeRequirements = codeGenerationResults.getRuntimeRequirements(
				module,
				runtime
			);
			if (runtimeRequirements && runtimeRequirements.size > 0) {
				set = new Set(runtimeRequirements);
			} else if (additionalModuleRuntimeRequirements.isUsed()) {
				set = new Set();
			} else {
				if (memCache) {
					memCache.set(
						/** @type {MemCacheKey<RuntimeRequirements | null>} */
						(memCacheKey),
						null
					);
				}
				return;
			}
			additionalModuleRuntimeRequirements.call(module, set, context);

			// also visits what a hook adds, as `for...of` would
			currentSet = set;
			set.forEach(callRequirementHook);
			if (set.size === 0) {
				if (memCache) {
					memCache.set(
						/** @type {MemCacheKey<RuntimeRequirements | null>} */
						(memCacheKey),
						null
					);
				}
			} else if (memCache) {
				memCache.set(
					/** @type {MemCacheKey<RuntimeRequirements | null>} */
					(memCacheKey),
					set
				);
				chunkGraph.addModuleRuntimeRequirements(module, runtime, set, false);
			} else if (interned !== undefined) {
				chunkGraph.addModuleRuntimeRequirements(
					module,
					runtime,
					internRuntimeRequirements(interned, set),
					false
				);
			} else {
				chunkGraph.addModuleRuntimeRequirements(module, runtime, set);
			}
		};
		// runtime requirements are collected after code generation
		for (const module of /** @type {Iterable<Built>} */ (modules)) {
			if (chunkGraph.getNumberOfModuleChunks(module) > 0) {
				currentModule = module;
				currentMemCache = moduleMemCaches2 && moduleMemCaches2.get(module);
				chunkGraph.getModuleRuntimes(module).forEach(processModuleRuntime);
			}
		}
		this.logger.timeEnd("runtime requirements.modules");

		this.logger.time("runtime requirements.chunks");
		/** @type {Map<ChunkId, ChunkRuntimeRequirementsEntry> | undefined} */
		let chunkUnions;
		if (previousChunkUnions !== undefined) {
			chunkUnions = new Map();
			chunkRuntimeRequirementsCache.set(this.compiler, chunkUnions);
		}
		/** @type {RuntimeRequirements} */
		let chunkSet;
		/**
		 * Adds a module's runtime requirement to the chunk's.
		 * @param {string} r a runtime requirement
		 * @returns {void}
		 */
		const addToChunkSet = (r) => {
			chunkSet.add(r);
		};
		for (const chunk of chunks) {
			const chunkModules = chunkGraph.getChunkModulesIterable(chunk);
			/** @type {RuntimeRequirements | undefined} */
			let set;
			/** @type {string | undefined} */
			let runtimeKey;
			if (chunkUnions !== undefined && chunk.id !== null) {
				runtimeKey = getRuntimeKey(chunk.runtime);
			}
			if (runtimeKey !== undefined) {
				const entry =
					/** @type {Map<ChunkId, ChunkRuntimeRequirementsEntry>} */
					(previousChunkUnions).get(/** @type {ChunkId} */ (chunk.id));
				if (
					entry !== undefined &&
					entry.runtimeKey === runtimeKey &&
					hasSameModuleRequirements(chunkGraph, chunk, entry)
				) {
					/** @type {Map<ChunkId, ChunkRuntimeRequirementsEntry>} */
					(chunkUnions).set(/** @type {ChunkId} */ (chunk.id), entry);
					set = new Set(entry.union);
				}
			}
			if (set === undefined) {
				set = new Set();
				chunkSet = set;
				/** @type {Module[] | undefined} */
				const modules = runtimeKey !== undefined ? [] : undefined;
				/** @type {ReadOnlyRuntimeRequirements[] | undefined} */
				const requirements = runtimeKey !== undefined ? [] : undefined;
				/** @type {number[] | undefined} */
				const sizes = runtimeKey !== undefined ? [] : undefined;
				// modules share interned sets: adding one a second time adds nothing
				/** @type {Set<ReadOnlyRuntimeRequirements> | undefined} */
				const added = interned !== undefined ? new Set() : undefined;
				for (const module of chunkModules) {
					const runtimeRequirements = chunkGraph.getModuleRuntimeRequirements(
						module,
						chunk.runtime
					);
					if (added === undefined) {
						runtimeRequirements.forEach(addToChunkSet);
					} else if (!added.has(runtimeRequirements)) {
						added.add(runtimeRequirements);
						runtimeRequirements.forEach(addToChunkSet);
					}
					if (modules !== undefined) {
						modules.push(module);
						/** @type {ReadOnlyRuntimeRequirements[]} */
						(requirements).push(runtimeRequirements);
						/** @type {number[]} */
						(sizes).push(runtimeRequirements.size);
					}
				}
				if (modules !== undefined) {
					/** @type {Map<ChunkId, ChunkRuntimeRequirementsEntry>} */
					(chunkUnions).set(/** @type {ChunkId} */ (chunk.id), {
						runtimeKey: /** @type {string} */ (runtimeKey),
						modules,
						requirements: /** @type {ReadOnlyRuntimeRequirements[]} */ (
							requirements
						),
						sizes: /** @type {number[]} */ (sizes),
						union: new Set(set)
					});
				}
			}
			this.hooks.additionalChunkRuntimeRequirements.call(chunk, set, context);

			for (const r of set) {
				this.hooks.runtimeRequirementInChunk.for(r).call(chunk, set, context);
			}

			chunkGraph.addChunkRuntimeRequirements(chunk, set);
		}
		this.logger.timeEnd("runtime requirements.chunks");

		this.logger.time("runtime requirements.entries");
		for (const treeEntry of chunkGraphEntries) {
			/** @type {RuntimeRequirements} */
			const set = new Set();
			for (const chunk of treeEntry.getAllReferencedChunks()) {
				const runtimeRequirements =
					chunkGraph.getChunkRuntimeRequirements(chunk);
				for (const r of runtimeRequirements) set.add(r);
			}

			this.hooks.additionalTreeRuntimeRequirements.call(
				treeEntry,
				set,
				context
			);

			for (const r of set) {
				this.hooks.runtimeRequirementInTree
					.for(r)
					.call(treeEntry, set, context);
			}

			chunkGraph.addTreeRuntimeRequirements(treeEntry, set);
		}
		this.logger.timeEnd("runtime requirements.entries");
	}

	/**
	 * Queues a runtime module whose implementation is loaded on demand, for
	 * `_attachPendingRuntimeModules` to await and build once the requirement pass
	 * is over. `runtimeRequirementInTree` is a sync hook, so a tap cannot await
	 * the load itself; anything the tap reads off the requirement set must be
	 * captured before queueing, since `create` runs later.
	 * @template T
	 * @param {Chunk} chunk target chunk
	 * @param {() => Promise<T>} load resolves the runtime module implementation
	 * @param {(loaded: T) => RuntimeModule} create builds the runtime module from it
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	addLazyRuntimeModule(chunk, load, create, chunkGraph = this.chunkGraph) {
		if (this._pendingRuntimeModules === undefined) {
			this._pendingRuntimeModules = [];
		}
		this._pendingRuntimeModules.push({
			chunk,
			load: () => load().then((loaded) => () => create(loaded)),
			chunkGraph
		});
	}

	/**
	 * Awaits and attaches everything `addLazyRuntimeModule` queued. The only
	 * place a deferred runtime module implementation is loaded.
	 * @param {Callback} callback signals when the call finishes
	 * @returns {void}
	 */
	_attachPendingRuntimeModules(callback) {
		const pending = this._pendingRuntimeModules;
		if (pending === undefined) return callback(null);
		this._pendingRuntimeModules = undefined;
		Promise.all(pending.map(({ load }) => load()))
			.then((creates) => {
				for (let i = 0; i < pending.length; i++) {
					const { chunk, chunkGraph } = pending[i];
					this.addRuntimeModule(chunk, creates[i](), chunkGraph);
				}
			})
			// a `runtimeModule` tap may have queued more
			.then(() => this._attachPendingRuntimeModules(callback), callback);
	}

	// TODO in the next major release: make chunkGraph argument non-optional
	/**
	 * Adds runtime module.
	 * @param {Chunk} chunk target chunk
	 * @param {RuntimeModule} module runtime module
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	addRuntimeModule(chunk, module, chunkGraph = this.chunkGraph) {
		// Deprecated ModuleGraph association
		if (this._backCompat) {
			ModuleGraph.setModuleGraphForModule(module, this.moduleGraph);
		}

		// add it to the list
		this.modules.add(module);
		this._modules.set(module.identifier(), module);

		// connect to the chunk graph
		chunkGraph.connectChunkAndModule(chunk, module);
		chunkGraph.connectChunkAndRuntimeModule(chunk, module);

		// attach runtime module, which may settle the hashes it depends on
		module.attach(this, chunk, chunkGraph);
		if (module.fullHash) {
			chunkGraph.addFullHashModuleToChunk(chunk, module);
		} else if (module.dependentHash) {
			chunkGraph.addDependentHashModuleToChunk(chunk, module);
		}

		// Setup internals
		const exportsInfo = this.moduleGraph.getExportsInfo(module);
		exportsInfo.setHasProvideInfo();
		if (typeof chunk.runtime === "string") {
			exportsInfo.setUsedForSideEffectsOnly(chunk.runtime);
		} else if (chunk.runtime === undefined) {
			exportsInfo.setUsedForSideEffectsOnly(undefined);
		} else {
			for (const runtime of chunk.runtime) {
				exportsInfo.setUsedForSideEffectsOnly(runtime);
			}
		}
		chunkGraph.addModuleRuntimeRequirements(
			module,
			chunk.runtime,
			new Set([RuntimeGlobals.requireScope])
		);

		// runtime modules don't need ids
		chunkGraph.setModuleId(module, "");

		// Call hook
		this.hooks.runtimeModule.call(module, chunk);
	}

	/**
	 * If `module` is passed, `loc` and `request` must also be passed.
	 * @param {string | ChunkGroupOptions} groupOptions options for the chunk group
	 * @param {Module=} module the module the references the chunk group
	 * @param {DependencyLocation=} loc the location from with the chunk group is referenced (inside of module)
	 * @param {string=} request the request from which the chunk group is referenced
	 * @returns {ChunkGroup} the new or existing chunk group
	 */
	addChunkInGroup(groupOptions, module, loc, request) {
		if (typeof groupOptions === "string") {
			groupOptions = { name: groupOptions };
		}
		const name = groupOptions.name;
		if (name) {
			const chunkGroup = this.namedChunkGroups.get(name);
			if (chunkGroup !== undefined) {
				if (module) {
					chunkGroup.addOrigin(
						module,
						/** @type {DependencyLocation} */
						(loc),
						/** @type {string} */
						(request)
					);
				}
				return chunkGroup;
			}
		}
		const chunkGroup = new ChunkGroup(groupOptions);
		if (module) {
			chunkGroup.addOrigin(
				module,
				/** @type {DependencyLocation} */
				(loc),
				/** @type {string} */
				(request)
			);
		}
		const chunk = this.addChunk(name);

		if (chunkGroup.pushChunk(chunk)) {
			chunk.addGroup(chunkGroup);
		}

		this.chunkGroups.push(chunkGroup);
		if (name) {
			this.namedChunkGroups.set(name, chunkGroup);
		}
		return chunkGroup;
	}

	/**
	 * Adds the provided async entrypoint to this chunk group.
	 * @param {EntryOptions} options options for the entrypoint
	 * @param {Module} module the module the references the chunk group
	 * @param {DependencyLocation} loc the location from with the chunk group is referenced (inside of module)
	 * @param {string} request the request from which the chunk group is referenced
	 * @returns {Entrypoint} the new or existing entrypoint
	 */
	addAsyncEntrypoint(options, module, loc, request) {
		const name = options.name;
		if (name) {
			const entrypoint = this.namedChunkGroups.get(name);
			if (entrypoint !== undefined && entrypoint.isEntrypoint()) {
				if (module) {
					entrypoint.addOrigin(module, loc, request);
				}
				return entrypoint;
			} else if (entrypoint) {
				throw new Error(
					`Cannot add an async entrypoint with the name '${name}', because there is already a chunk group with this name`
				);
			}
		}
		const chunk = this.addChunk(name);
		if (options.filename) {
			chunk.filenameTemplate = options.filename;
		}
		const entrypoint = new Entrypoint(options, false);
		entrypoint.setRuntimeChunk(chunk);
		entrypoint.setEntrypointChunk(chunk);
		if (name) {
			this.namedChunkGroups.set(name, entrypoint);
		}
		this.chunkGroups.push(entrypoint);
		this.asyncEntrypoints.push(entrypoint);
		if (entrypoint.pushChunk(chunk)) {
			chunk.addGroup(entrypoint);
		}
		if (module) {
			entrypoint.addOrigin(module, loc, request);
		}
		return entrypoint;
	}

	/**
	 * This method first looks to see if a name is provided for a new chunk,
	 * and first looks to see if any named chunks already exist and reuse that chunk instead.
	 * @param {ChunkName=} name optional chunk name to be provided
	 * @returns {Chunk} create a chunk (invoked during seal event)
	 */
	addChunk(name) {
		if (name) {
			const chunk = this.namedChunks.get(name);
			if (chunk !== undefined) {
				return chunk;
			}
		}
		const chunk = new Chunk(name, this._backCompat);
		this.chunks.add(chunk);
		if (this._backCompat) {
			ChunkGraph.setChunkGraphForChunk(chunk, this.chunkGraph);
		}
		if (name) {
			this.namedChunks.set(name, chunk);
		}
		return chunk;
	}

	/**
	 * Processes the provided module.
	 * @deprecated
	 * @param {Module} module module to assign depth
	 * @returns {void}
	 */
	assignDepth(module) {
		const moduleGraph = this.moduleGraph;

		const queue = new Set([module]);
		/** @type {number} */
		let depth;

		moduleGraph.setDepth(module, 0);

		/**
		 * Processes the provided module.
		 * @param {Module} module module for processing
		 * @returns {void}
		 */
		const processModule = (module) => {
			if (!moduleGraph.setDepthIfLower(module, depth)) return;
			queue.add(module);
		};

		for (module of queue) {
			queue.delete(module);
			depth = /** @type {number} */ (moduleGraph.getDepth(module)) + 1;

			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				const refModule = connection.module;
				if (refModule) {
					processModule(refModule);
				}
			}
		}
	}

	/**
	 * Assigns depth values to the provided modules.
	 * @param {Module[] | Set<Module>} modules modules to assign depth
	 * @returns {void}
	 */
	assignDepths(modules) {
		const moduleGraph = this.moduleGraph;

		/** @type {Set<Module>} */
		const queue = new Set(modules);
		// Track these in local variables so that queue only has one data type
		let nextDepthAt = queue.size;
		let depth = 0;

		let i = 0;
		for (const module of queue) {
			moduleGraph.setDepth(module, depth);
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				const refModule = connection.module;
				if (refModule) queue.add(refModule);
			}
			i++;
			// Since this is a breadth-first search, all modules added to the queue
			// while at depth N will be depth N+1
			if (i >= nextDepthAt) {
				depth++;
				nextDepthAt = queue.size;
			}
		}
	}

	/**
	 * Gets dependency referenced exports.
	 * @param {Dependency} dependency the dependency
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {ReferencedExports} referenced exports
	 */
	getDependencyReferencedExports(dependency, runtime) {
		const referencedExports = dependency.getReferencedExports(
			this.moduleGraph,
			runtime
		);
		return this.hooks.dependencyReferencedExports.call(
			referencedExports,
			dependency,
			runtime
		);
	}

	/**
	 * Removes reasons of dependency block.
	 * @param {Module} module module relationship for removal
	 * @param {DependenciesBlockLike} block dependencies block
	 * @returns {void}
	 */
	removeReasonsOfDependencyBlock(module, block) {
		for (const b of block.blocks || []) {
			this.removeReasonsOfDependencyBlock(module, b);
		}

		for (const dep of block.dependencies || []) {
			const originalModule = this.moduleGraph.getModule(dep);
			if (originalModule) {
				this.moduleGraph.removeConnection(dep);

				if (this.chunkGraph) {
					for (const chunk of this.chunkGraph.getModuleChunks(originalModule)) {
						this.patchChunksAfterReasonRemoval(originalModule, chunk);
					}
				}
			}
		}
	}

	/**
	 * Patch chunks after reason removal.
	 * @param {Module} module module to patch tie
	 * @param {Chunk} chunk chunk to patch tie
	 * @returns {void}
	 */
	patchChunksAfterReasonRemoval(module, chunk) {
		if (!module.hasReasons(this.moduleGraph, chunk.runtime)) {
			this.removeReasonsOfDependencyBlock(module, module);
		}
		if (
			!module.hasReasonForChunk(chunk, this.moduleGraph, this.chunkGraph) &&
			this.chunkGraph.isModuleInChunk(module, chunk)
		) {
			this.chunkGraph.disconnectChunkAndModule(chunk, module);
			this.removeChunkFromDependencies(module, chunk);
		}
	}

	/**
	 * Removes chunk from dependencies.
	 * @param {DependenciesBlock} block block tie for Chunk
	 * @param {Chunk} chunk chunk to remove from dep
	 * @returns {void}
	 */
	removeChunkFromDependencies(block, chunk) {
		/**
		 * Iterator dependency.
		 * @param {Dependency} d dependency to (maybe) patch up
		 */
		const iteratorDependency = (d) => {
			const depModule = this.moduleGraph.getModule(d);
			if (!depModule) {
				return;
			}
			this.patchChunksAfterReasonRemoval(depModule, chunk);
		};

		const blocks = block.blocks;
		for (const asyncBlock of blocks) {
			const chunkGroup =
				/** @type {ChunkGroup} */
				(this.chunkGraph.getBlockChunkGroup(asyncBlock));
			// Grab all chunks from the first Block's AsyncDepBlock
			const chunks = chunkGroup.chunks;
			// For each chunk in chunkGroup
			for (const iteratedChunk of chunks) {
				chunkGroup.removeChunk(iteratedChunk);
				// Recurse
				this.removeChunkFromDependencies(block, iteratedChunk);
			}
		}

		for (const dep of block.dependencies || []) iteratorDependency(dep);
	}

	assignRuntimeIds() {
		const { chunkGraph } = this;
		/**
		 * Process entrypoint.
		 * @param {Entrypoint} ep an entrypoint
		 */
		const processEntrypoint = (ep) => {
			const runtime = /** @type {string} */ (ep.options.runtime || ep.name);
			const chunk = /** @type {Chunk} */ (ep.getRuntimeChunk());
			chunkGraph.setRuntimeId(runtime, /** @type {ChunkId} */ (chunk.id));
		};
		for (const ep of this.entrypoints.values()) {
			processEntrypoint(ep);
		}
		for (const ep of this.asyncEntrypoints) {
			processEntrypoint(ep);
		}
	}

	sortItemsWithChunkIds() {
		for (const chunkGroup of this.chunkGroups) {
			chunkGroup.sortItems();
		}

		this.errors.sort(compareErrors);
		this.warnings.sort(compareErrors);
		// `hints` is sorted where stats read it - producers tap `afterSeal` and
		// `afterEmit`, so they append after this point.
		this.children.sort(byNameOrHash);
	}

	summarizeDependencies() {
		for (const child of this.children) {
			this.fileDependencies.addAll(child.fileDependencies);
			this.contextDependencies.addAll(child.contextDependencies);
			this.missingDependencies.addAll(child.missingDependencies);
			this.buildDependencies.addAll(child.buildDependencies);
			this.optionalBuildDependencies.addAll(child.optionalBuildDependencies);
		}

		if (!this.compiler.watchMode) {
			for (const module of this.modules) {
				module.addCacheDependencies(
					this.fileDependencies,
					this.contextDependencies,
					this.missingDependencies,
					this.buildDependencies
				);
			}
			return;
		}

		const { addCacheDependencies } = require("./module/NormalModule").prototype;

		let summary = summarizedDependenciesCache.get(this.compiler);
		// Kept again only once complete, so a throw leaves no half-updated counts
		summarizedDependenciesCache.delete(this.compiler);
		const generation = summary === undefined ? 0 : summary.generation + 1;
		/** @type {CacheDependenciesRecord[]} */
		const added = [];
		/** @type {CacheDependenciesRecord[]} */
		const removed = [];
		let full = summary === undefined;
		let seen = 0;
		let newModules = 0;
		/** @type {Map<Module, SummarizedDependenciesEntry>} */
		const modules = summary === undefined ? new Map() : summary.modules;
		for (const module of this.modules) {
			const buildInfo = /** @type {NormalModuleBuildInfo} */ (module.buildInfo);
			// Only a snapshot is immutable, unlike the build info's dependency sets
			if (
				module.addCacheDependencies !== addCacheDependencies ||
				buildInfo.snapshot === undefined ||
				buildInfo.snapshot === null
			) {
				module.addCacheDependencies(
					this.fileDependencies,
					this.contextDependencies,
					this.missingDependencies,
					this.buildDependencies
				);
				continue;
			}
			const entry = modules.get(module);
			if (entry === undefined) {
				modules.set(module, {
					buildInfo,
					snapshot: buildInfo.snapshot,
					record: undefined,
					generation
				});
				newModules++;
				if (!full) added.push(recordCacheDependencies(module));
				continue;
			}
			seen++;
			entry.generation = generation;
			if (
				entry.buildInfo === buildInfo &&
				entry.snapshot === buildInfo.snapshot
			) {
				continue;
			}
			if (entry.record === undefined) {
				full = true;
			} else if (!full) {
				removed.push(entry.record);
				added.push(recordCacheDependencies(module));
			}
			entry.buildInfo = buildInfo;
			entry.snapshot = buildInfo.snapshot;
			entry.record = undefined;
		}
		if (!full && seen !== modules.size - newModules) {
			for (const [module, entry] of modules) {
				if (entry.generation === generation) continue;
				modules.delete(module);
				if (entry.record !== undefined) {
					removed.push(entry.record);
				} else if (entry.buildInfo === module.buildInfo) {
					removed.push(recordCacheDependencies(module));
				} else {
					full = true;
				}
			}
		}
		if (full) {
			for (const [module, entry] of modules) {
				if (entry.generation !== generation) modules.delete(module);
			}
			/** @type {Map<string, number>[]} */
			const counts = [new Map(), new Map(), new Map(), new Map()];
			const changedKinds = [false, false, false, false];
			for (const module of modules.keys()) {
				countCacheDependencies(
					counts,
					recordCacheDependencies(module),
					1,
					changedKinds
				);
			}
			summary = {
				modules,
				counts,
				union: counts.map((kindCounts) => new Set(kindCounts.keys())),
				generation
			};
		} else {
			const current = /** @type {SummarizedDependencies} */ (summary);
			current.generation = generation;
			const { counts } = current;
			const changedKinds = [false, false, false, false];
			// Adding first keeps a dependency both records hold from dropping to zero
			for (const record of added) {
				countCacheDependencies(counts, record, 1, changedKinds);
			}
			for (const record of removed) {
				countCacheDependencies(counts, record, -1, changedKinds);
			}
			for (let i = 0; i < changedKinds.length; i++) {
				if (changedKinds[i]) current.union[i] = new Set(counts[i].keys());
			}
		}
		summarizedDependenciesCache.set(
			this.compiler,
			/** @type {SummarizedDependencies} */ (summary)
		);
		const { union } = /** @type {SummarizedDependencies} */ (summary);
		this.fileDependencies.addAll(union[0]);
		this.contextDependencies.addAll(union[1]);
		this.missingDependencies.addAll(union[2]);
		this.buildDependencies.addAll(union[3]);
	}

	createModuleHashes() {
		let statModulesHashed = 0;
		let statModulesFromCache = 0;
		const { chunkGraph, runtimeTemplate, moduleMemCaches2 } = this;
		const { hashFunction, hashDigest, hashDigestLength } = this.options.output;
		/** @type {WebpackError[]} */
		const errors = [];
		if (this._sealRecordWanted()) {
			for (const module of this.modules) {
				chunkGraph._recordModuleExportsTypes(module);
			}
		}
		const previous = this._reusedChunkGraph;
		/** @type {Set<Module> | undefined} */
		let notCopied;
		// a plugin may tap these hooks during the seal, after it was reused
		if (previous !== undefined && this._hasOnlyGraphHashKeepingTaps()) {
			notCopied = this._copyUnchangedGraphHashes(previous);
			if (
				// an inlined export's hash reads the export chains and their writes
				this.options.optimization.inlineExports ||
				// a plugin's tap or interceptor may change a kept module's hash inputs
				this.hooks.stillValidModule.interceptors.length > 0 ||
				this.hooks.stillValidModule.taps.some(
					(tap) =>
						!getRequestKeepingTaps().has(
							/** @type {(module: Module) => void} */ (tap.fn)
						)
				)
			) {
				notCopied = undefined;
			}
		}
		let statModulesReused = 0;
		for (const module of this.modules) {
			const memCache = moduleMemCaches2 && moduleMemCaches2.get(module);
			if (
				notCopied !== undefined &&
				!memCache &&
				!notCopied.has(module) &&
				isRepeatableModuleHash(module, this.moduleGraph) &&
				chunkGraph._copyModuleHashes(
					/** @type {ChunkGraph} */ (previous),
					module,
					chunkGraphsWithFailedModuleHash.has(
						/** @type {ChunkGraph} */ (previous)
					)
						? FAILED_MODULE_HASH
						: undefined
				)
			) {
				statModulesReused++;
				continue;
			}
			for (const runtime of chunkGraph.getModuleRuntimes(module)) {
				const cacheKey = memCache ? moduleHashKey(runtime) : undefined;
				if (memCache) {
					const digest = memCache.get(
						/** @type {MemCacheKey<string>} */ (cacheKey)
					);
					if (digest !== undefined) {
						chunkGraph.setModuleHashes(
							module,
							runtime,
							digest,
							digest.slice(0, hashDigestLength)
						);
						statModulesFromCache++;
						continue;
					}
				}
				statModulesHashed++;
				const digest = this._createModuleHash(
					module,
					chunkGraph,
					runtime,
					hashFunction,
					runtimeTemplate,
					hashDigest,
					hashDigestLength,
					errors
				);
				if (memCache) {
					memCache.set(/** @type {MemCacheKey<string>} */ (cacheKey), digest);
				}
			}
		}
		if (errors.length > 0) {
			errors.sort(
				compareSelect((err) => err.module, compareModulesByIdentifier)
			);
			for (const error of errors) {
				this.errors.push(error);
			}
		}
		this.logger.log(
			`${statModulesHashed} modules hashed, ${statModulesFromCache} from cache (${
				Math.round(
					(100 * (statModulesHashed + statModulesFromCache)) / this.modules.size
				) / 100
			} variants per module in average)`
		);
		if (statModulesReused > 0) {
			this.logger.log(
				`${statModulesReused} module hashes reused from the previous build`
			);
		}
	}

	/**
	 * Copy the graph hashes with connections of modules whose inputs a rebuild reusing the seal kept, from the reused chunk graph.
	 * Ids, chunks and connection activity are as they were; such a hash reads its module's and its targets' exports.
	 * @param {ChunkGraph} previous the reused seal's chunk graph
	 * @returns {Set<Module>} the modules whose graph hashes were not copied, or were restored
	 */
	_copyUnchangedGraphHashes(previous) {
		const { chunkGraph, moduleGraph, builtModules } = this;
		const rewired = /** @type {Set<Module>} */ (
			moduleGraph._rewiredSinceSealReuse
		);
		// few modules change, so this set stays small where one of the copied would not
		/** @type {Set<Module>} */
		const notCopied = new Set();
		/** @type {Map<Module, RuntimeSpecMap<string, string>>} */
		const replaced = new Map();
		for (const module of this.modules) {
			if (
				builtModules.has(module) ||
				// a plugin changed its connections' activity, maybe through a hook no tap guard covers
				connectionActivity.has(module) ||
				rewired.has(module) ||
				!chunkGraph._copySameModuleGraphHashes(previous, module, replaced)
			) {
				notCopied.add(module);
			}
		}
		const changed = [...notCopied];
		// a module importing a changed one hashes it again, so walk their importers
		for (const module of changed) {
			for (const connection of moduleGraph.getIncomingConnections(module)) {
				const importer = connection.originModule;
				if (
					importer !== null &&
					!notCopied.has(importer) &&
					this.modules.has(importer)
				) {
					notCopied.add(importer);
					chunkGraph._restoreModuleGraphHashesWithConnections(
						importer,
						replaced
					);
				}
			}
		}
		this.logger.log(
			`${this.modules.size - notCopied.size} of ${this.modules.size} module graph hashes copied from the reused chunk graph`
		);
		return notCopied;
	}

	/**
	 * Create module hash.
	 * @private
	 * @param {Module} module module
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {RuntimeSpec} runtime runtime
	 * @param {HashFunction} hashFunction hash function
	 * @param {RuntimeTemplate} runtimeTemplate runtime template
	 * @param {HashDigest} hashDigest hash digest
	 * @param {HashDigestLength} hashDigestLength hash digest length
	 * @param {WebpackError[]} errors errors
	 * @returns {string} module hash digest
	 */
	_createModuleHash(
		module,
		chunkGraph,
		runtime,
		hashFunction,
		runtimeTemplate,
		hashDigest,
		hashDigestLength,
		errors
	) {
		/** @type {string} */
		let moduleHashDigest;
		try {
			const moduleHash = createHash(hashFunction);
			module.updateHash(moduleHash, {
				chunkGraph,
				runtime,
				runtimeTemplate
			});
			const referencedRuntimes = getReferencedRuntimesKey(
				module,
				runtime,
				this.moduleGraph,
				chunkGraph
			);
			if (referencedRuntimes !== "") moduleHash.update(referencedRuntimes);
			moduleHashDigest = moduleHash.digest(hashDigest);
		} catch (err) {
			// A diagnostic that already names its module says more than this wrapper
			// would, e.g. which runtime module's `generate()` threw.
			errors.push(
				WebpackError.isWebpackError(err) && err.module
					? err
					: new (getModuleHashingError())(module, /** @type {Error} */ (err))
			);
			moduleHashDigest = FAILED_MODULE_HASH;
			chunkGraphsWithFailedModuleHash.add(chunkGraph);
		}
		chunkGraph.setModuleHashes(
			module,
			runtime,
			moduleHashDigest,
			moduleHashDigest.slice(0, hashDigestLength)
		);
		return moduleHashDigest;
	}

	/**
	 * Returns the chunks whose hashes the output of a chunk reads, as declared through
	 * `hooks.chunkHashDependencies`; `createHash` hashes them before it.
	 * @param {Chunk} chunk the chunk
	 * @returns {ReadonlySet<Chunk>} the chunks it depends on
	 */
	getChunkHashDependencies(chunk) {
		if (this._chunkHashDependencies === undefined) {
			this._chunkHashDependencies = new Map();
		}
		let dependencies = this._chunkHashDependencies.get(chunk);
		if (dependencies === undefined) {
			/** @type {Set<Chunk>} */
			const declared = new Set();
			this.hooks.chunkHashDependencies.call(chunk, declared);
			declared.delete(chunk);
			// the hash reads them in this order, which must not follow module iteration
			dependencies =
				declared.size === 0
					? EMPTY_CHUNK_SET
					: new Set([...declared].sort(byId));
			this._chunkHashDependencies.set(chunk, dependencies);
		}
		return dependencies;
	}

	/**
	 * Sorts the chunks into the rounds `createHash` hashes them in, ordering each round
	 * outside the runtime one by declared hash dependencies and by id otherwise.
	 * Memoized until hashing ends, so code generation and `createHash` agree on it.
	 * @returns {ChunkHashOrder} the order
	 */
	_getChunkHashOrder() {
		if (this._chunkHashOrder !== undefined) return this._chunkHashOrder;
		const chunkGraph = this.chunkGraph;
		/** @type {Chunk[][]} */
		const rounds = [[], [], [], []];
		/** @type {Map<Chunk, number>} */
		const roundOf = new Map();
		for (const chunk of this.chunks) {
			const round = getChunkHashRound(chunk, chunkGraph);
			rounds[round].push(chunk);
			roundOf.set(chunk, round);
		}
		/** @type {Map<Chunk, number>} */
		const position = new Map();
		/** @type {WebpackError[]} */
		const warnings = [];
		/** @type {Chunk[]} */
		const path = [];
		/**
		 * Positions a chunk after the dependencies it has in its round.
		 * @param {Chunk} chunk the chunk
		 * @param {number} round its round
		 * @param {Chunk[]} ordered the round's chunks in order
		 * @returns {void}
		 */
		const visit = (chunk, round, ordered) => {
			if (position.has(chunk)) return;
			const index = path.indexOf(chunk);
			if (index !== -1) {
				const cycle = path.slice(index).sort(byId);
				const CircularChunkHashDependencyWarning =
					getCircularChunkHashDependencyWarning();
				warnings.push(new CircularChunkHashDependencyWarning(cycle));
				return;
			}
			path.push(chunk);
			for (const dependency of this.getChunkHashDependencies(chunk)) {
				const dependencyRound = /** @type {number} */ (roundOf.get(dependency));
				if (dependencyRound === round && round !== RUNTIME_HASH_ROUND) {
					visit(dependency, round, ordered);
				} else if (dependencyRound > round) {
					const UnreadableChunkHashWarning = getUnreadableChunkHashWarning();
					warnings.push(new UnreadableChunkHashWarning(chunk, dependency));
				}
			}
			path.pop();
			position.set(chunk, position.size);
			ordered.push(chunk);
		};
		for (let round = 0; round < rounds.length; round++) {
			/** @type {Chunk[]} */
			const ordered = [];
			for (const chunk of rounds[round].sort(byId)) {
				visit(chunk, round, ordered);
			}
			rounds[round] = ordered;
		}
		return (this._chunkHashOrder = { rounds, position, warnings });
	}

	createHash() {
		this.logger.time("hashing: initialize hash");
		const chunkGraph = this.chunkGraph;
		const runtimeTemplate = this.runtimeTemplate;
		const outputOptions = this.options.output;
		const hashFunction = outputOptions.hashFunction;
		const hashDigest = outputOptions.hashDigest;
		const hashDigestLength = outputOptions.hashDigestLength;
		const hash = createHash(hashFunction);
		if (outputOptions.hashSalt) {
			hash.update(outputOptions.hashSalt);
		}
		this.logger.timeEnd("hashing: initialize hash");
		if (this.children.length > 0) {
			this.logger.time("hashing: hash child compilations");
			for (const child of this.children) {
				hash.update(/** @type {string} */ (child.hash));
			}
			this.logger.timeEnd("hashing: hash child compilations");
		}
		if (this.warnings.length > 0) {
			this.logger.time("hashing: hash warnings");
			for (const warning of this.warnings) {
				hash.update(`${warning.message}`);
			}
			this.logger.timeEnd("hashing: hash warnings");
		}
		if (this.errors.length > 0) {
			this.logger.time("hashing: hash errors");
			for (const error of this.errors) {
				hash.update(`${error.message}`);
			}
			this.logger.timeEnd("hashing: hash errors");
		}
		// WHY: what a discarded seal reported comes back after the seal, unless
		// reported again by then, so the hash covers what isn't reported yet.
		if (this._discardedDiagnostics !== undefined) {
			const [errors, warnings] = this._discardedDiagnostics;
			for (const warning of getUnreportedDiagnostics(this.warnings, warnings)) {
				hash.update(`${warning.message}`);
			}
			for (const error of getUnreportedDiagnostics(this.errors, errors)) {
				hash.update(`${error.message}`);
			}
		}

		this.logger.time("hashing: sort chunks");
		const {
			rounds: [asyncChunks, initialChunks, unorderedRuntimeChunks, entryChunks],
			warnings: chunkHashWarnings
		} = this._getChunkHashOrder();

		/** @typedef {{ chunk: Chunk, referencedBy: RuntimeChunkInfo[], remaining: number }} RuntimeChunkInfo */
		/** @type {Map<Chunk, RuntimeChunkInfo>} */
		const runtimeChunksMap = new Map();
		for (const chunk of unorderedRuntimeChunks) {
			runtimeChunksMap.set(chunk, {
				chunk,
				referencedBy: [],
				remaining: 0
			});
		}
		let remaining = 0;
		for (const info of runtimeChunksMap.values()) {
			const others = new Set(
				[...info.chunk.getAllReferencedAsyncEntrypoints()].map(
					(e) => e.chunks[e.chunks.length - 1]
				)
			);
			for (const dependency of this.getChunkHashDependencies(info.chunk)) {
				others.add(dependency);
			}
			for (const other of others) {
				const otherInfo = runtimeChunksMap.get(other);
				// other may be a non-runtime chunk (e.g. worker chunk)
				// when you have a worker chunk in your app.js (new Worker(...)) and as a separate entry point
				if (otherInfo) {
					otherInfo.referencedBy.push(info);
					info.remaining++;
					remaining++;
				}
			}
		}
		/** @type {Chunk[]} */
		const runtimeChunks = [];
		for (const info of runtimeChunksMap.values()) {
			if (info.remaining === 0) {
				runtimeChunks.push(info.chunk);
			}
		}
		// If there are any references between chunks
		// make sure to follow these chains
		if (remaining > 0) {
			/** @type {Chunk[]} */
			const readyChunks = [];
			for (const chunk of runtimeChunks) {
				const hasFullHashModules =
					chunkGraph.getNumberOfChunkFullHashModules(chunk) !== 0;
				const info =
					/** @type {RuntimeChunkInfo} */
					(runtimeChunksMap.get(chunk));
				for (const otherInfo of info.referencedBy) {
					if (hasFullHashModules) {
						chunkGraph.upgradeDependentToFullHashModules(otherInfo.chunk);
					}
					remaining--;
					if (--otherInfo.remaining === 0) {
						readyChunks.push(otherInfo.chunk);
					}
				}
				if (readyChunks.length > 0) {
					// This ensures deterministic ordering, since referencedBy is non-deterministic
					readyChunks.sort(byId);
					for (const c of readyChunks) runtimeChunks.push(c);
					readyChunks.length = 0;
				}
			}
		}
		// If there are still remaining references we have cycles and want to create a warning
		if (remaining > 0) {
			/** @type {RuntimeChunkInfo[]} */
			const circularRuntimeChunkInfo = [];
			for (const info of runtimeChunksMap.values()) {
				if (info.remaining !== 0) {
					circularRuntimeChunkInfo.push(info);
				}
			}
			circularRuntimeChunkInfo.sort(compareSelect((i) => i.chunk, byId));
			const CircularRuntimeChunksWarning = getCircularRuntimeChunksWarning();
			this.warnings.push(
				new CircularRuntimeChunksWarning(
					circularRuntimeChunkInfo.map((info) => info.chunk)
				)
			);
			for (const i of circularRuntimeChunkInfo) runtimeChunks.push(i.chunk);
		}
		for (const warning of chunkHashWarnings) this.warnings.push(warning);
		this.logger.timeEnd("hashing: sort chunks");

		/** @type {Set<Chunk>} */
		const fullHashChunks = new Set();
		/** @type {CodeGenerationJobs} */
		const codeGenerationJobs = [];
		/** @type {Map<string, Map<Module, CodeGenerationJob>>} */
		const codeGenerationJobsMap = new Map();
		/** @type {WebpackError[]} */
		const errors = [];

		/**
		 * Processes the provided chunk.
		 * @param {Chunk} chunk chunk
		 */
		const processChunk = (chunk) => {
			// Last minute module hash generation for modules that depend on chunk hashes
			this.logger.time("hashing: hash runtime modules");
			const runtime = chunk.runtime;
			for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
				if (!chunkGraph.hasModuleHashes(module, runtime)) {
					const hash = this._createModuleHash(
						module,
						chunkGraph,
						runtime,
						hashFunction,
						runtimeTemplate,
						hashDigest,
						hashDigestLength,
						errors
					);
					let hashMap = codeGenerationJobsMap.get(hash);
					if (hashMap) {
						const moduleJob = hashMap.get(module);
						if (moduleJob) {
							moduleJob.runtimes.push(runtime);
							continue;
						}
					} else {
						hashMap = new Map();
						codeGenerationJobsMap.set(hash, hashMap);
					}
					const job = {
						module,
						hash,
						runtime,
						runtimes: [runtime]
					};
					hashMap.set(module, job);
					codeGenerationJobs.push(job);
				}
			}
			this.logger.timeAggregate("hashing: hash runtime modules");
			try {
				this.logger.time("hashing: hash chunks");
				const chunkHash = createHash(hashFunction);
				if (outputOptions.hashSalt) {
					chunkHash.update(outputOptions.hashSalt);
				}
				chunk.updateHash(chunkHash, chunkGraph);
				this.hooks.chunkHash.call(chunk, chunkHash, {
					chunkGraph,
					codeGenerationResults:
						/** @type {CodeGenerationResults} */
						(this.codeGenerationResults),
					moduleGraph: this.moduleGraph,
					runtimeTemplate: this.runtimeTemplate
				});
				const chunkHashDigest = chunkHash.digest(hashDigest);
				hash.update(chunkHashDigest);
				chunk.hash = chunkHashDigest;
				chunk.renderedHash = chunk.hash.slice(0, hashDigestLength);
				// A hash read from a chunk settled after the compilation hash moves then,
				// so this chunk settles after it too, once that hash is final.
				for (const dependency of this.getChunkHashDependencies(chunk)) {
					if (fullHashChunks.has(dependency)) {
						chunkGraph.attachFullHashModules(chunk, []);
						break;
					}
				}
				const fullHashModules =
					chunkGraph.getChunkFullHashModulesIterable(chunk);
				if (fullHashModules) {
					fullHashChunks.add(chunk);
				} else {
					this.hooks.contentHash.call(chunk);
				}
			} catch (err) {
				this.errors.push(new (getChunkRenderError())(chunk, "", toError(err)));
			}
			this.logger.timeAggregate("hashing: hash chunks");
		};
		for (const chunk of asyncChunks) processChunk(chunk);
		for (const chunk of initialChunks) processChunk(chunk);
		for (const chunk of runtimeChunks) processChunk(chunk);
		for (const chunk of entryChunks) processChunk(chunk);

		this.logger.timeAggregateEnd("hashing: hash runtime modules");
		this.logger.timeAggregateEnd("hashing: hash chunks");
		this.logger.time("hashing: hash digest");
		this.hooks.fullHash.call(hash);
		this.fullHash = hash.digest(hashDigest);
		this.hash = this.fullHash.slice(0, hashDigestLength);
		this.logger.timeEnd("hashing: hash digest");

		this.logger.time("hashing: process full hash modules");
		for (const chunk of fullHashChunks) {
			for (const module of /** @type {Iterable<RuntimeModule>} */ (
				chunkGraph.getChunkFullHashModulesIterable(chunk)
			)) {
				const oldHash = chunkGraph.getModuleHash(module, chunk.runtime);
				const moduleHashDigest = this._createModuleHash(
					module,
					chunkGraph,
					chunk.runtime,
					hashFunction,
					runtimeTemplate,
					hashDigest,
					hashDigestLength,
					errors
				);
				/** @type {CodeGenerationJob} */
				(
					/** @type {Map<Module, CodeGenerationJob>} */
					(codeGenerationJobsMap.get(oldHash)).get(module)
				).hash = moduleHashDigest;
			}
			const chunkHash = createHash(hashFunction);
			chunkHash.update(/** @type {string} */ (chunk.hash));
			chunkHash.update(this.hash);
			const chunkHashDigest = chunkHash.digest(hashDigest);
			chunk.hash = chunkHashDigest;
			chunk.renderedHash = chunk.hash.slice(0, hashDigestLength);
			this.hooks.contentHash.call(chunk);
		}
		this.logger.timeEnd("hashing: process full hash modules");
		// Only asked again by a module generated after hashing, which recomputes it.
		this._chunkHashDependencies = undefined;
		this._chunkHashOrder = undefined;

		if (errors.length > 0) {
			errors.sort(
				compareSelect((err) => err.module, compareModulesByIdentifier)
			);
			for (const error of errors) {
				this.errors.push(error);
			}
		}

		return codeGenerationJobs;
	}

	/**
	 * Processes the provided file.
	 * @param {string} file file name
	 * @param {Source} source asset source
	 * @param {AssetInfo} assetInfo extra asset information
	 * @returns {void}
	 */
	emitAsset(file, source, assetInfo = {}) {
		// A file may be attached to a chunk right after any emit (including the
		// re-emit path for assets shared across chunks in createChunkAssets), so
		// the lazily-built reverse index is stale after every emitAsset.
		this._assetToChunkIndex = undefined;
		this._assetToChunkAuxiliaryIndex = undefined;
		if (this.assets[file]) {
			if (!isSourceEqual(this.assets[file], source)) {
				this.errors.push(
					new (getConflictingAssetsError())(file, assetInfo.sourceFilename)
				);
				this.assets[file] = source;
				this._setAssetInfo(file, assetInfo);
				return;
			}
			const oldInfo = this.assetsInfo.get(file);
			const newInfo = { ...oldInfo, ...assetInfo };
			this._setAssetInfo(file, newInfo, oldInfo);
			return;
		}
		this.assets[file] = source;
		this._setAssetInfo(file, assetInfo, undefined);
	}

	/**
	 * Processes the provided file.
	 * @private
	 * @param {string} file file name
	 * @param {AssetInfo=} newInfo new asset information
	 * @param {AssetInfo=} oldInfo old asset information
	 */
	_setAssetInfo(file, newInfo, oldInfo = this.assetsInfo.get(file)) {
		if (newInfo === undefined) {
			this.assetsInfo.delete(file);
		} else {
			this.assetsInfo.set(file, newInfo);
		}
		const oldRelated = oldInfo && oldInfo.related;
		const newRelated = newInfo && newInfo.related;
		if (oldRelated) {
			for (const key of Object.keys(oldRelated)) {
				/**
				 * Processes the provided name.
				 * @param {string} name name
				 */
				const remove = (name) => {
					const relatedIn = this._assetsRelatedIn.get(name);
					if (relatedIn === undefined) return;
					const entry = relatedIn.get(key);
					if (entry === undefined) return;
					entry.delete(file);
					if (entry.size !== 0) return;
					relatedIn.delete(key);
					if (relatedIn.size === 0) this._assetsRelatedIn.delete(name);
				};
				const entry = oldRelated[key];
				if (Array.isArray(entry)) {
					for (const name of entry) {
						remove(name);
					}
				} else if (entry) {
					remove(entry);
				}
			}
		}
		if (newRelated) {
			for (const key of Object.keys(newRelated)) {
				/**
				 * Processes the provided name.
				 * @param {string} name name
				 */
				const add = (name) => {
					let relatedIn = this._assetsRelatedIn.get(name);
					if (relatedIn === undefined) {
						this._assetsRelatedIn.set(name, (relatedIn = new Map()));
					}
					let entry = relatedIn.get(key);
					if (entry === undefined) {
						relatedIn.set(key, (entry = new Set()));
					}
					entry.add(file);
				};
				const entry = newRelated[key];
				if (Array.isArray(entry)) {
					for (const name of entry) {
						add(name);
					}
				} else if (entry) {
					add(entry);
				}
			}
		}
	}

	/**
	 * Updates asset using the provided file.
	 * @param {string} file file name
	 * @param {Source | ((source: Source) => Source)} newSourceOrFunction new asset source or function converting old to new
	 * @param {(AssetInfo | ((assetInfo?: AssetInfo) => AssetInfo | undefined)) | undefined} assetInfoUpdateOrFunction new asset info or function converting old to new
	 */
	updateAsset(
		file,
		newSourceOrFunction,
		assetInfoUpdateOrFunction = undefined
	) {
		if (!this.assets[file]) {
			throw new Error(
				`Called Compilation.updateAsset for not existing filename ${file}`
			);
		}
		this.assets[file] =
			typeof newSourceOrFunction === "function"
				? newSourceOrFunction(this.assets[file])
				: newSourceOrFunction;
		if (assetInfoUpdateOrFunction !== undefined) {
			const oldInfo = this.assetsInfo.get(file) || EMPTY_ASSET_INFO;
			if (typeof assetInfoUpdateOrFunction === "function") {
				this._setAssetInfo(file, assetInfoUpdateOrFunction(oldInfo), oldInfo);
			} else {
				this._setAssetInfo(
					file,
					cachedCleverMerge(oldInfo, assetInfoUpdateOrFunction),
					oldInfo
				);
			}
		}
	}

	/**
	 * Processes the provided file.
	 * @param {string} file file name
	 * @param {string} newFile the new name of file
	 * @param {boolean=} overwrite replace another asset holding the name, for a caller that renamed that one onto it itself
	 */
	renameAsset(file, newFile, overwrite = false) {
		const source = this.assets[file];
		if (!source) {
			throw new Error(
				`Called Compilation.renameAsset for not existing filename ${file}`
			);
		}
		// The asset already holding the name is kept: renaming over it would lose it.
		const existing = this.assets[newFile];
		if (existing && !overwrite && !isSourceEqual(existing, source)) {
			const RenameAssetConflictError = getRenameAssetConflictError();
			this.errors.push(new RenameAssetConflictError(newFile));
			return;
		}
		const assetInfo = this.assetsInfo.get(file);
		// Update related in all other assets
		const relatedInInfo = this._assetsRelatedIn.get(file);
		for (const [key, assets] of relatedInInfo || []) {
			for (const name of assets) {
				const info = this.assetsInfo.get(name);
				if (!info) continue;
				const related = info.related;
				if (!related) continue;
				const entry = related[key];
				/** @type {string | string[]} */
				let newEntry;
				if (Array.isArray(entry)) {
					newEntry = entry.map((x) => (x === file ? newFile : x));
				} else if (entry === file) {
					newEntry = newFile;
				} else {
					continue;
				}
				this.assetsInfo.set(name, {
					...info,
					related: {
						...related,
						[key]: newEntry
					}
				});
			}
		}
		this._setAssetInfo(file, undefined, assetInfo);
		this._setAssetInfo(newFile, assetInfo);
		delete this.assets[file];
		this.assets[newFile] = source;
		this._buildAssetToChunkIndex();
		const index = /** @type {Map<string, Set<Chunk>>} */ (
			this._assetToChunkIndex
		);
		const auxiliaryIndex = /** @type {Map<string, Set<Chunk>>} */ (
			this._assetToChunkAuxiliaryIndex
		);
		const chunks = index.get(file);
		const auxiliaryChunks = auxiliaryIndex.get(file);
		if (chunks === undefined && auxiliaryChunks === undefined) {
			// Not tracked in either index: chunk sets may have been mutated
			// directly (bypassing emitAsset), so scan all chunks to stay correct.
			for (const chunk of this.chunks) {
				this._renameAssetInChunk(chunk, chunk.files, index, file, newFile);
				this._renameAssetInChunk(
					chunk,
					chunk.auxiliaryFiles,
					auxiliaryIndex,
					file,
					newFile
				);
			}
			return;
		}
		if (chunks !== undefined) {
			index.delete(file);
			for (const chunk of chunks) {
				this._renameAssetInChunk(chunk, chunk.files, index, file, newFile);
			}
		}
		if (auxiliaryChunks !== undefined) {
			auxiliaryIndex.delete(file);
			for (const chunk of auxiliaryChunks) {
				this._renameAssetInChunk(
					chunk,
					chunk.auxiliaryFiles,
					auxiliaryIndex,
					file,
					newFile
				);
			}
		}
	}

	// Lazily build the reverse index file -> chunks. emitAsset() invalidates
	// it, so chunk.files / chunk.auxiliaryFiles entries added alongside a newly
	// emitted asset are always picked up on the next rebuild.
	/**
	 * @private
	 * @returns {void}
	 */
	_buildAssetToChunkIndex() {
		if (this._assetToChunkIndex !== undefined) return;
		/** @type {Map<string, Set<Chunk>>} */
		const filesIndex = new Map();
		/** @type {Map<string, Set<Chunk>>} */
		const auxiliaryIndex = new Map();
		for (const chunk of this.chunks) {
			for (const file of chunk.files) {
				let set = filesIndex.get(file);
				if (set === undefined) filesIndex.set(file, (set = new Set()));
				set.add(chunk);
			}
			for (const file of chunk.auxiliaryFiles) {
				let set = auxiliaryIndex.get(file);
				if (set === undefined) auxiliaryIndex.set(file, (set = new Set()));
				set.add(chunk);
			}
		}
		this._assetToChunkIndex = filesIndex;
		this._assetToChunkAuxiliaryIndex = auxiliaryIndex;
	}

	/**
	 * @private
	 * @param {Chunk} chunk the chunk owning the set
	 * @param {Set<string>} set chunk.files or chunk.auxiliaryFiles
	 * @param {Map<string, Set<Chunk>>} index matching reverse index
	 * @param {string} file old file name
	 * @param {string} newFile new file name
	 * @returns {void}
	 */
	_renameAssetInChunk(chunk, set, index, file, newFile) {
		// Only carry the rename to chunks that actually held the old name.
		if (!set.delete(file)) return;
		set.add(newFile);
		let target = index.get(newFile);
		if (target === undefined) index.set(newFile, (target = new Set()));
		target.add(chunk);
	}

	/**
	 * Processes the provided file.
	 * @param {string} file file name
	 */
	deleteAsset(file) {
		if (!this.assets[file]) {
			return;
		}
		delete this.assets[file];
		const assetInfo = this.assetsInfo.get(file);
		this._setAssetInfo(file, undefined, assetInfo);
		const related = assetInfo && assetInfo.related;
		if (related) {
			for (const key of Object.keys(related)) {
				/**
				 * Checks used and delete.
				 * @param {string} file file
				 */
				const checkUsedAndDelete = (file) => {
					if (!this._assetsRelatedIn.has(file)) {
						this.deleteAsset(file);
					}
				};
				const items = related[key];
				if (Array.isArray(items)) {
					for (const file of items) {
						checkUsedAndDelete(file);
					}
				} else if (items) {
					checkUsedAndDelete(items);
				}
			}
		}
		this._buildAssetToChunkIndex();
		const index = /** @type {Map<string, Set<Chunk>>} */ (
			this._assetToChunkIndex
		);
		const auxiliaryIndex = /** @type {Map<string, Set<Chunk>>} */ (
			this._assetToChunkAuxiliaryIndex
		);
		const chunks = index.get(file);
		const auxiliaryChunks = auxiliaryIndex.get(file);
		if (chunks === undefined && auxiliaryChunks === undefined) {
			// Not tracked in either index: chunk sets may have been mutated
			// directly (bypassing emitAsset), so scan all chunks to stay correct.
			for (const chunk of this.chunks) {
				chunk.files.delete(file);
				chunk.auxiliaryFiles.delete(file);
			}
			return;
		}
		if (chunks !== undefined) {
			for (const chunk of chunks) chunk.files.delete(file);
			index.delete(file);
		}
		if (auxiliaryChunks !== undefined) {
			for (const chunk of auxiliaryChunks) chunk.auxiliaryFiles.delete(file);
			auxiliaryIndex.delete(file);
		}
	}

	getAssets() {
		/** @type {Readonly<Asset>[]} */
		const array = [];
		for (const assetName of Object.keys(this.assets)) {
			if (Object.prototype.hasOwnProperty.call(this.assets, assetName)) {
				array.push({
					name: assetName,
					source: this.assets[assetName],
					info: this.assetsInfo.get(assetName) || EMPTY_ASSET_INFO
				});
			}
		}
		return array;
	}

	/**
	 * Returns the asset or undefined when not found.
	 * @param {string} name the name of the asset
	 * @returns {Readonly<Asset> | undefined} the asset or undefined when not found
	 */
	getAsset(name) {
		if (!Object.prototype.hasOwnProperty.call(this.assets, name)) return;
		return {
			name,
			source: this.assets[name],
			info: this.assetsInfo.get(name) || EMPTY_ASSET_INFO
		};
	}

	clearAssets() {
		for (const chunk of this.chunks) {
			chunk.files.clear();
			chunk.auxiliaryFiles.clear();
		}
		this._assetToChunkIndex = undefined;
		this._assetToChunkAuxiliaryIndex = undefined;
	}

	createModuleAssets() {
		const { chunkGraph } = this;
		for (const module of /** @type {Set<Built>} */ (this.modules)) {
			const { buildInfo } = module;
			if (buildInfo.assets) {
				const assetsInfo = buildInfo.assetsInfo;
				for (const assetName of Object.keys(buildInfo.assets)) {
					const fileName = this.getPath(assetName, {
						chunkGraph: this.chunkGraph,
						module
					});
					for (const chunk of chunkGraph.getModuleChunksIterable(module)) {
						chunk.auxiliaryFiles.add(fileName);
					}
					this.emitAsset(
						fileName,
						buildInfo.assets[assetName],
						assetsInfo ? assetsInfo.get(assetName) : undefined
					);
					this.hooks.moduleAsset.call(module, fileName);
				}
			}
		}
	}

	/**
	 * Gets render manifest.
	 * @param {RenderManifestOptions} options options object
	 * @returns {RenderManifestEntry[]} manifest entries
	 */
	getRenderManifest(options) {
		return this.hooks.renderManifest.call([], options);
	}

	/**
	 * Warns once per name when a chunk name holding "?" or "#" was made filename-safe in a file.
	 * @param {Chunk} chunk the chunk
	 * @param {string} name its name
	 * @param {string} file a file it emitted
	 * @returns {void}
	 */
	_warnInvalidChunkName(chunk, name, file) {
		const safeName = toFilenameSafeName(name);
		if (!file.includes(safeName)) return;
		if (this._warnedChunkNames === undefined) {
			this._warnedChunkNames = new Set();
		}
		if (this._warnedChunkNames.has(name)) return;
		this._warnedChunkNames.add(name);
		this.warnings.push(new (getInvalidChunkNameWarning())(chunk, safeName));
	}

	/**
	 * Creates a chunk assets.
	 * @param {Callback} callback signals when the call finishes
	 * @returns {void}
	 */
	createChunkAssets(callback) {
		const outputOptions = this.options.output;
		/** @type {WeakMap<Source, CachedSource>} */
		const cachedSourceMap = new WeakMap();
		/** @type {Map<string, { hash: string, source: Source, chunk: Chunk }>} */
		const alreadyWrittenFiles = new Map();

		asyncLib.eachLimit(
			this.chunks,
			15,
			(chunk, callback) => {
				/** @type {RenderManifestEntry[]} */
				let manifest;
				try {
					manifest = this.getRenderManifest({
						chunk,
						hash: /** @type {string} */ (this.hash),
						fullHash: /** @type {string} */ (this.fullHash),
						outputOptions,
						codeGenerationResults:
							/** @type {CodeGenerationResults} */
							(this.codeGenerationResults),
						moduleTemplates: this.moduleTemplates,
						dependencyTemplates: this.dependencyTemplates,
						chunkGraph: this.chunkGraph,
						moduleGraph: this.moduleGraph,
						runtimeTemplate: this.runtimeTemplate
					});
				} catch (err) {
					this.errors.push(
						new (getChunkRenderError())(chunk, "", toError(err))
					);
					return callback();
				}
				asyncLib.each(
					manifest,
					(fileManifest, callback) => {
						const ident = fileManifest.identifier;
						const usedHash = /** @type {string} */ (fileManifest.hash);

						const assetCacheItem = this._assetsCache.getItemCache(
							ident,
							usedHash
						);

						assetCacheItem.get(
							(err, /** @type {Source | undefined} */ sourceFromCache) => {
								/** @type {RenderManifestEntryTemplated["filenameTemplate"]} */
								let filenameTemplate;
								/** @type {string} */
								let file;
								/** @type {AssetInfo} */
								let assetInfo;

								let inTry = true;
								/**
								 * Error and callback.
								 * @param {Error} err error
								 * @returns {void}
								 */
								const errorAndCallback = (err) => {
									const filename =
										file ||
										(typeof file === "string"
											? file
											: typeof filenameTemplate === "string"
												? filenameTemplate
												: "");

									this.errors.push(
										new (getChunkRenderError())(chunk, filename, toError(err))
									);
									inTry = false;
									return callback();
								};

								try {
									if ("filename" in fileManifest) {
										file = fileManifest.filename;
										assetInfo = fileManifest.info;
									} else {
										filenameTemplate = fileManifest.filenameTemplate;
										const pathAndInfo = getRenderManifestEntryPathWithInfo(
											this,
											fileManifest
										);
										file = pathAndInfo.path;
										assetInfo = fileManifest.info
											? {
													...pathAndInfo.info,
													...fileManifest.info
												}
											: pathAndInfo.info;
									}

									if (err) {
										return errorAndCallback(err);
									}

									let source = sourceFromCache;

									// check if the same filename was already written by another chunk
									const alreadyWritten = alreadyWrittenFiles.get(file);
									if (alreadyWritten !== undefined) {
										if (alreadyWritten.hash !== usedHash) {
											inTry = false;
											return callback(
												new (getConflictingChunkAssetsError())(
													file,
													alreadyWritten.chunk.id,
													chunk.id
												)
											);
										}
										source = alreadyWritten.source;
									} else if (!source) {
										// render the asset
										source = fileManifest.render();

										// Ensure that source is a cached source to avoid additional cost because of repeated access
										if (!(source instanceof CachedSource)) {
											const cacheEntry = cachedSourceMap.get(source);
											if (cacheEntry) {
												source = cacheEntry;
											} else {
												const cachedSource = new CachedSource(source);
												cachedSourceMap.set(source, cachedSource);
												source = cachedSource;
											}
										}
									}
									this.emitAsset(file, source, assetInfo);
									if (fileManifest.auxiliary) {
										chunk.auxiliaryFiles.add(file);
									} else {
										chunk.files.add(file);
										const name = chunk.name;
										if (name && (name.includes("?") || name.includes("#"))) {
											this._warnInvalidChunkName(chunk, name, file);
										}
									}
									this.hooks.chunkAsset.call(chunk, file);
									alreadyWrittenFiles.set(file, {
										hash: usedHash,
										source,
										chunk
									});
									if (source !== sourceFromCache) {
										assetCacheItem.store(source, (err) => {
											if (err) return errorAndCallback(err);
											inTry = false;
											return callback();
										});
									} else {
										inTry = false;
										callback();
									}
								} catch (err) {
									if (!inTry) throw err;
									errorAndCallback(/** @type {Error} */ (err));
								}
							}
						);
					},
					callback
				);
			},
			callback
		);
	}

	/**
	 * Returns interpolated path.
	 * @template {PathData} [T=PathData]
	 * @param {string | TemplatePathFn<T>} filename used to get asset path with hash
	 * @param {T=} data context data
	 * @returns {string} interpolated path
	 */
	getPath(filename, data = /** @type {T} */ ({})) {
		if (!data.hash) {
			data = {
				hash: this.hash,
				...data
			};
		}
		return this.getAssetPath(filename, data);
	}

	/**
	 * Gets path with info.
	 * @template {PathData} [T=PathData]
	 * @param {string | TemplatePathFn<T>} filename used to get asset path with hash
	 * @param {T=} data context data
	 * @returns {InterpolatedPathAndAssetInfo} interpolated path and asset info
	 */
	getPathWithInfo(filename, data = /** @type {T} */ ({})) {
		if (!data.hash) {
			data = {
				hash: this.hash,
				...data
			};
		}
		return this.getAssetPathWithInfo(filename, data);
	}

	/**
	 * Returns interpolated path.
	 * @template {PathData} [T=PathData]
	 * @param {string | TemplatePathFn<T>} filename used to get asset path with hash
	 * @param {T} data context data
	 * @returns {string} interpolated path
	 */
	getAssetPath(filename, data) {
		return this.hooks.assetPath.call(
			typeof filename === "function" ? filename(data) : filename,
			data,
			undefined
		);
	}

	/**
	 * Gets asset path with info.
	 * @template {PathData} [T=PathData]
	 * @param {string | TemplatePathFn<T>} filename used to get asset path with hash
	 * @param {T} data context data
	 * @returns {InterpolatedPathAndAssetInfo} interpolated path and asset info
	 */
	getAssetPathWithInfo(filename, data) {
		const assetInfo = {};
		// TODO webpack 5: refactor assetPath hook to receive { path, info } object
		const newPath = this.hooks.assetPath.call(
			typeof filename === "function" ? filename(data, assetInfo) : filename,
			data,
			assetInfo
		);
		return { path: newPath, info: assetInfo };
	}

	getWarnings() {
		return this.hooks.processWarnings.call(this.warnings);
	}

	getErrors() {
		return this.hooks.processErrors.call(this.errors);
	}

	/**
	 * This function allows you to run another instance of webpack inside of webpack however as
	 * a child with different settings and configurations (if desired) applied. It copies all hooks, plugins
	 * from parent (or top level compiler) and creates a child Compilation
	 * @param {string} name name of the child compiler
	 * @param {Partial<OutputOptions>=} outputOptions // Need to convert config schema to types for this
	 * @param {Plugins=} plugins webpack plugins that will be applied
	 * @returns {Compiler} creates a child Compiler instance
	 */
	createChildCompiler(name, outputOptions, plugins) {
		const idx = this.childrenCounters[name] || 0;
		this.childrenCounters[name] = idx + 1;
		return this.compiler.createChildCompiler(
			this,
			name,
			idx,
			outputOptions,
			plugins
		);
	}

	/**
	 * Processes the provided module. A caller names the type of its exports on
	 * the callback, as in `(err, result?: ExecuteModuleResult<MyExports> | null) => {}`;
	 * the method itself stays non-generic, so code replacing it keeps its types.
	 * @param {Module} module the module
	 * @param {ExecuteModuleOptions} options options
	 * @param {ExecuteModuleCallback} callback callback
	 */
	executeModule(module, options, callback) {
		if (this._incremental !== undefined) {
			this._incremental.executeModule(module);
		}
		// Aggregate all referenced modules and ensure they are ready
		const modules = new Set([module]);
		processAsyncTree(
			modules,
			10,
			(module, push, callback) => {
				/**
				 * @param {Error | null=} err error of building the module or its imports
				 * @returns {void}
				 */
				const onReady = (err) => {
					if (err) return callback(err);
					this._lazyMake.waitForRequested(module, () => {
						for (const { module: m } of this.moduleGraph.getOutgoingConnections(
							module
						)) {
							const size = modules.size;
							modules.add(m);
							if (modules.size !== size) push(m);
						}
						callback();
					});
				};
				if (
					this._incremental !== undefined &&
					this._incremental.buildForExecution(module, onReady)
				) {
					return;
				}
				this.buildQueue.waitFor(module, (err) => {
					if (err) return callback(err);
					this.processDependenciesQueue.waitFor(module, onReady);
				});
			},
			(err) => {
				if (err) return callback(/** @type {WebpackError} */ (err));
				// another importer requested more from a barrel after its turn
				if (this._lazyMake.hasConnectedMore(modules)) {
					return this.executeModule(module, options, callback);
				}
				// its module must not be stored with a result a dropped build ran
				if (this._incremental !== undefined && this._incremental.isReplaced()) {
					return callback(new (getQueueStoppedError())());
				}

				// Create new chunk graph, chunk and entrypoint for the build time execution
				const chunkGraph = new ChunkGraph(
					this.moduleGraph,
					this.options.output.hashFunction
				);
				chunkGraph.buildTimeExecution = true;
				const runtime = "build time";
				const { hashFunction, hashDigest, hashDigestLength } =
					this.options.output;
				const runtimeTemplate = this.runtimeTemplate;

				const chunk = new Chunk("build time chunk", this._backCompat);
				chunk.id = /** @type {ChunkId} */ (chunk.name);
				chunk.ids = [chunk.id];
				chunk.runtime = runtime;

				const entrypoint = new Entrypoint({
					runtime,
					chunkLoading: false,
					...options.entryOptions
				});
				chunkGraph.connectChunkAndEntryModule(chunk, module, entrypoint);
				if (entrypoint.pushChunk(chunk)) {
					chunk.addGroup(entrypoint);
				}
				entrypoint.setRuntimeChunk(chunk);
				entrypoint.setEntrypointChunk(chunk);

				const chunks = new Set([chunk]);

				// Assign ids to modules and modules to the chunk
				for (const module of modules) {
					const id = module.identifier();
					chunkGraph.setModuleId(module, id);
					chunkGraph.connectChunkAndModule(chunk, module);
				}

				// The loader reads `module` as JavaScript, a consumer only this chunk graph has.
				const sourceTypes = module.getSourceTypes();
				if (!sourceTypes.has(JAVASCRIPT_TYPE)) {
					chunkGraph.setChunkModuleSourceTypes(
						chunk,
						module,
						new Set([...sourceTypes, JAVASCRIPT_TYPE])
					);
				}

				/** @type {WebpackError[]} */
				const errors = [];

				// Hash modules
				for (const module of modules) {
					this._createModuleHash(
						module,
						chunkGraph,
						runtime,
						hashFunction,
						runtimeTemplate,
						hashDigest,
						hashDigestLength,
						errors
					);
				}

				const codeGenerationResults = new CodeGenerationResults(
					this.options.output.hashFunction
				);
				/**
				 * Processes the provided module.
				 * @param {Module} module the module
				 * @param {Callback} callback callback
				 * @returns {void}
				 */
				const codeGen = (module, callback) => {
					this._codeGenerationModule(
						module,
						runtime,
						[runtime],
						chunkGraph.getModuleHash(module, runtime),
						this.dependencyTemplates,
						chunkGraph,
						this.moduleGraph,
						runtimeTemplate,
						errors,
						codeGenerationResults,
						(err, _codeGenerated) => {
							callback(err);
						}
					);
				};

				const reportErrors = () => {
					if (errors.length > 0) {
						errors.sort(
							compareSelect((err) => err.module, compareModulesByIdentifier)
						);
						for (const error of errors) {
							this.errors.push(error);
						}
						errors.length = 0;
					}
				};

				/**
				 * Generates code for modules, each after the ones its `codeGenerationDependencies` read.
				 * @param {Module[]} pending modules whose code is not generated yet
				 * @param {Callback} callback callback
				 * @returns {void}
				 */
				const codeGenInOrder = (pending, callback) => {
					const pendingSet = new Set(pending);
					/** @type {Module[]} */
					const ready = [];
					/** @type {Module[]} */
					const delayed = [];
					for (const module of pending) {
						const { codeGenerationDependencies } = module;
						const waits =
							codeGenerationDependencies !== undefined &&
							codeGenerationDependencies.some((dep) => {
								const referencedModule = this.moduleGraph.getModule(dep);
								return (
									referencedModule !== null && pendingSet.has(referencedModule)
								);
							});
						(waits ? delayed : ready).push(module);
					}
					// A cycle never frees a module, so generate them all and let templates report.
					if (ready.length === 0) {
						return asyncLib.eachLimit(pending, 10, codeGen, callback);
					}
					asyncLib.eachLimit(ready, 10, codeGen, (err) => {
						if (err || delayed.length === 0) return callback(err);
						codeGenInOrder(delayed, callback);
					});
				};

				// Generate code for all aggregated modules
				codeGenInOrder([...modules], (err) => {
					if (err) return callback(err);
					reportErrors();

					// for backward-compat temporary set the chunk graph
					// TODO in the next major release: drop it
					const old = this.chunkGraph;
					this.chunkGraph = chunkGraph;
					this.processRuntimeRequirements({
						chunkGraph,
						modules,
						chunks,
						codeGenerationResults,
						chunkGraphEntries: chunks
					});
					// restored before the deferred attach so no concurrent `make`
					// task observes the build-time graph
					this.chunkGraph = old;
					this._attachPendingRuntimeModules((err) => {
						if (err) return callback(err);

						const runtimeModules =
							chunkGraph.getChunkRuntimeModulesIterable(chunk);

						// Hash runtime modules
						for (const module of runtimeModules) {
							modules.add(module);
							this._createModuleHash(
								module,
								chunkGraph,
								runtime,
								hashFunction,
								runtimeTemplate,
								hashDigest,
								hashDigestLength,
								errors
							);
						}

						// Generate code for all runtime modules
						asyncLib.eachLimit(runtimeModules, 10, codeGen, (err) => {
							if (err) return callback(err);
							reportErrors();

							/** @type {Map<Module, ExecuteModuleArgument>} */
							const moduleArgumentsMap = new Map();
							/** @type {Map<string, ExecuteModuleArgument>} */
							const moduleArgumentsById = new Map();

							/** @type {ExecuteModuleResult["fileDependencies"]} */
							const fileDependencies = new LazySet();
							/** @type {ExecuteModuleResult["contextDependencies"]} */
							const contextDependencies = new LazySet();
							/** @type {ExecuteModuleResult["missingDependencies"]} */
							const missingDependencies = new LazySet();
							/** @type {ExecuteModuleResult["buildDependencies"]} */
							const buildDependencies = new LazySet();

							/** @type {ExecuteModuleResult["assets"]} */
							const assets = new Map();

							let cacheable = true;
							/** @type {ExecuteModuleResult["notCacheableReasons"]} */
							const notCacheableReasons = [];

							/** @type {ExecuteModuleContext} */
							const context = {
								assets,
								__webpack_require__: undefined,
								chunk,
								chunkGraph
							};

							// Prepare execution
							asyncLib.eachLimit(
								modules,
								10,
								(module, callback) => {
									const codeGenerationResult = codeGenerationResults.get(
										module,
										runtime
									);
									/** @type {ExecuteModuleArgument} */
									const moduleArgument = {
										module,
										codeGenerationResult,
										moduleObject: undefined
									};
									moduleArgumentsMap.set(module, moduleArgument);
									moduleArgumentsById.set(module.identifier(), moduleArgument);
									module.addCacheDependencies(
										fileDependencies,
										contextDependencies,
										missingDependencies,
										buildDependencies
									);
									const buildInfo = /** @type {BuildInfo} */ (module.buildInfo);
									if (buildInfo.cacheable === false) {
										cacheable = false;
										const moduleDiagnostics = buildInfo.diagnostics;
										if (
											moduleDiagnostics !== undefined &&
											moduleDiagnostics.notCacheableReasons
										) {
											for (const reason of moduleDiagnostics.notCacheableReasons) {
												if (!notCacheableReasons.includes(reason)) {
													notCacheableReasons.push(reason);
												}
											}
										}
									}
									if (module.buildInfo && module.buildInfo.assets) {
										const { assets: moduleAssets, assetsInfo } =
											module.buildInfo;
										for (const assetName of Object.keys(moduleAssets)) {
											assets.set(assetName, {
												source: moduleAssets[assetName],
												info: assetsInfo ? assetsInfo.get(assetName) : undefined
											});
										}
									}
									this.hooks.prepareModuleExecution.callAsync(
										moduleArgument,
										context,
										callback
									);
								},
								(/** @type {Error | null | undefined} */ err) => {
									if (err) {
										return callback(/** @type {WebpackError} */ (err));
									}

									/** @type {ExecuteModuleExports} */
									let exports;
									try {
										const {
											strictModuleErrorHandling,
											strictModuleExceptionHandling
										} = this.options.output;

										/** @type {WebpackRequire} */
										const __webpack_require__ = (id) => {
											const cached = moduleCache[id];
											if (cached !== undefined) {
												if (cached.error) throw cached.error;
												return cached.exports;
											}
											const moduleArgument = moduleArgumentsById.get(id);
											return __webpack_require_module__(
												/** @type {ExecuteModuleArgument} */
												(moduleArgument),
												id
											);
										};
										const interceptModuleExecution = (__webpack_require__[
											/** @type {"i"} */
											(
												RuntimeGlobals.interceptModuleExecution.replace(
													`${RuntimeGlobals.require}.`,
													""
												)
											)
										] = /** @type {NonNullable<WebpackRequire["i"]>} */ ([]));
										const moduleCache = (__webpack_require__[
											/** @type {"c"} */ (
												RuntimeGlobals.moduleCache.replace(
													`${RuntimeGlobals.require}.`,
													""
												)
											)
										] = /** @type {NonNullable<WebpackRequire["c"]>} */ ({}));

										context.__webpack_require__ = __webpack_require__;

										/**
										 * Webpack require module.
										 * @param {ExecuteModuleArgument} moduleArgument the module argument
										 * @param {string=} id id
										 * @returns {ExecuteModuleExports} exports
										 */
										const __webpack_require_module__ = (moduleArgument, id) => {
											/** @type {ExecuteOptions} */
											const execOptions = {
												id,
												module: {
													id,
													exports: {},
													loaded: false,
													error: undefined
												},
												require: __webpack_require__
											};
											for (const handler of interceptModuleExecution) {
												handler(execOptions);
											}
											const module = moduleArgument.module;
											this.buildTimeExecutedModules.add(module);
											const moduleObject = execOptions.module;
											moduleArgument.moduleObject = moduleObject;
											try {
												if (id) moduleCache[id] = moduleObject;

												tryRunOrWebpackError(
													() =>
														this.hooks.executeModule.call(
															moduleArgument,
															context
														),
													"Compilation.hooks.executeModule"
												);
												moduleObject.loaded = true;
												return moduleObject.exports;
											} catch (execErr) {
												if (strictModuleExceptionHandling) {
													if (id) delete moduleCache[id];
												} else if (strictModuleErrorHandling) {
													moduleObject.error =
														/** @type {WebpackError} */
														(execErr);
												}
												if (!(/** @type {WebpackError} */ (execErr).module)) {
													/** @type {WebpackError} */
													(execErr).module = module;
												}
												throw execErr;
											}
										};

										for (const runtimeModule of chunkGraph.getChunkRuntimeModulesInOrder(
											chunk
										)) {
											__webpack_require_module__(
												/** @type {ExecuteModuleArgument} */
												(moduleArgumentsMap.get(runtimeModule))
											);
										}

										exports = __webpack_require__(module.identifier());
									} catch (execErr) {
										const ModuleExecutionError = getModuleExecutionError();
										return callback(
											new ModuleExecutionError(
												/** @type {WebpackError} */
												(execErr),
												this.requestShortener
											)
										);
									}

									callback(null, {
										exports,
										assets,
										cacheable,
										notCacheableReasons,
										fileDependencies,
										contextDependencies,
										missingDependencies,
										buildDependencies
									});
								}
							);
						});
					});
				});
			}
		);
	}

	checkConstraints() {
		const chunkGraph = this.chunkGraph;

		/** @type {Set<ModuleId>} */
		const usedIds = new Set();

		for (const module of this.modules) {
			if (module.is("runtime")) continue;
			const moduleId = chunkGraph.getModuleId(module);
			if (moduleId === null) continue;
			if (usedIds.has(moduleId)) {
				throw new Error(`checkConstraints: duplicate module id ${moduleId}`);
			}
			usedIds.add(moduleId);
		}

		for (const chunk of this.chunks) {
			for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
				if (!this.modules.has(module)) {
					throw new Error(
						"checkConstraints: module in chunk but not in compilation " +
							` ${chunk.debugId} ${module.debugId}`
					);
				}
			}
			for (const module of chunkGraph.getChunkEntryModulesIterable(chunk)) {
				if (!this.modules.has(module)) {
					throw new Error(
						"checkConstraints: entry module in chunk but not in compilation " +
							` ${chunk.debugId} ${module.debugId}`
					);
				}
			}
		}

		for (const chunkGroup of this.chunkGroups) {
			chunkGroup.checkConstraints();
		}
	}
}

/**
 * Defines the factorize module options type used by this module.
 * @typedef {object} FactorizeModuleOptions
 * @property {ModuleProfile=} currentProfile
 * @property {ModuleFactory} factory
 * @property {Dependency[]} dependencies
 * @property {boolean=} factoryResult return full ModuleFactoryResult instead of only module
 * @property {Module | null} originModule
 * @property {Partial<ModuleFactoryCreateDataContextInfo>=} contextInfo
 * @property {string=} context
 */

/**
 * Processes the provided factorize module option.
 * @param {FactorizeModuleOptions} options options object
 * @param {ModuleCallback | ModuleFactoryResultCallback} callback callback
 * @returns {void}
 */

// Hide from typescript
const compilationPrototype = Compilation.prototype;

// TODO in the next major release: remove
Object.defineProperties(compilationPrototype, {
	modifyHash: {
		writable: false,
		enumerable: false,
		configurable: false,
		value: () => {
			throw new Error(
				"Compilation.modifyHash was removed in favor of Compilation.hooks.fullHash"
			);
		}
	},
	cache: {
		enumerable: false,
		configurable: false,
		get: deprecate(
			/**
			 * Returns the cache.
			 * @this {Compilation} the compilation
			 * @returns {Cache} the cache
			 */
			function cache() {
				return this.compiler.cache;
			},
			"Compilation.cache was removed in favor of Compilation.getCache()",
			"DEP_WEBPACK_COMPILATION_CACHE"
		),
		set: deprecate(
			/**
			 * Handles the value callback for this hook.
			 * @param {Cache} _v value
			 */
			(_v) => {},
			"Compilation.cache was removed in favor of Compilation.getCache()",
			"DEP_WEBPACK_COMPILATION_CACHE"
		)
	}
});

/**
 * Add additional assets to the compilation.
 */
Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL = -2000;

/**
 * Basic preprocessing of assets.
 */
Compilation.PROCESS_ASSETS_STAGE_PRE_PROCESS = -1000;

/**
 * Derive new assets from existing assets.
 * Existing assets should not be treated as complete.
 */
Compilation.PROCESS_ASSETS_STAGE_DERIVED = -200;

/**
 * Add additional sections to existing assets, like a banner or initialization code.
 */
Compilation.PROCESS_ASSETS_STAGE_ADDITIONS = -100;

/**
 * Optimize existing assets in a general way.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE = 100;

/**
 * Optimize the count of existing assets, e. g. by merging them.
 * Only assets of the same type should be merged.
 * For assets of different types see PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_COUNT = 200;

/**
 * Optimize the compatibility of existing assets, e. g. add polyfills or vendor-prefixes.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_COMPATIBILITY = 300;

/**
 * Optimize the size of existing assets, e. g. by minimizing or omitting whitespace.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE = 400;

/**
 * Add development tooling to assets, e. g. by extracting a SourceMap.
 */
Compilation.PROCESS_ASSETS_STAGE_DEV_TOOLING = 500;

/**
 * Optimize the count of existing assets, e. g. by inlining assets of into other assets.
 * Only assets of different types should be inlined.
 * For assets of the same type see PROCESS_ASSETS_STAGE_OPTIMIZE_COUNT.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE = 700;

/**
 * Summarize the list of existing assets
 * e. g. creating an assets manifest of Service Workers.
 */
Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE = 1000;

/**
 * Optimize the hashes of the assets, e. g. by generating real hashes of the asset content.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_HASH = 2500;

/**
 * Optimize the transfer of existing assets, e. g. by preparing a compressed (gzip) file as separate asset.
 */
Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_TRANSFER = 3000;

/**
 * Analyse existing assets.
 */
Compilation.PROCESS_ASSETS_STAGE_ANALYSE = 4000;

/**
 * Creating assets for reporting purposes.
 */
Compilation.PROCESS_ASSETS_STAGE_REPORT = 5000;

module.exports = Compilation;
