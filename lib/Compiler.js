/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	AsyncParallelHook,
	AsyncSeriesHook,
	SyncBailHook,
	SyncHook
} = require("tapable");
const { SizeOnlySource } = require("webpack-sources");
const Compilation = require("./Compilation");
const Cache = require("./cache/Cache");
const CacheFacade = require("./cache/CacheFacade");
const ContextModuleFactory = require("./context/ContextModuleFactory");
const {
	PERMISSIONS_MASK,
	dirname,
	join,
	mkdirp,
	relative
} = require("./fs/fs");
const ChunkGraph = require("./graph/ChunkGraph");
const ModuleGraph = require("./graph/ModuleGraph");
const { Logger } = require("./logging/Logger");
const NormalModuleFactory = require("./module/NormalModuleFactory");
const ResolverFactory = require("./resolve/ResolverFactory");
const Stats = require("./stats/Stats");
const RequestShortener = require("./util/RequestShortener");
const asyncLib = require("./util/async");
const {
	PATH_SEPARATOR_REGEXP,
	WINDOWS_ABS_PATH_REGEXP,
	getTargetFile,
	isOutsideDirectory,
	makePathsRelative
} = require("./util/identifier");
const memoize = require("./util/memoize");
const { nextTick } = require("./util/nodeApi");
const parseJson = require("./util/parseJson");
const { isSourceEqual } = require("./util/source");
const { getWatchTimeInfo, setWatchTimeInfo } = require("./watch/WatchTimeInfo");
const webpack = require(".");

const getWatching = memoize(() => require("./watch/Watching"));

const getValidateSchema = memoize(() => require("./util/validateSchema"));

const getConcurrentCompilationError = memoize(() =>
	require("./errors/ConcurrentCompilationError")
);

const getAllowOutside = memoize(() => require("./output/allowOutside"));

const getChildCompilerCallbackError = memoize(() =>
	require("./errors/ChildCompilerCallbackError")
);
// errors a write fails with on opening the file, before it changes it
const OPEN_ERROR_CODES = new Set([
	"EACCES",
	"EEXIST",
	"EISDIR",
	"ELOOP",
	"EMFILE",
	"ENAMETOOLONG",
	"ENFILE",
	"ENOENT",
	"ENOTDIR",
	"EPERM",
	"EROFS",
	"ETXTBSY"
]);
const getAssetOutsideOutputPathError = memoize(() =>
	require("./errors/AssetOutsideOutputPathError")
);
const getAssetOutsideOutputPathWarning = memoize(() =>
	require("./errors/AssetOutsideOutputPathWarning")
);

/** @import { Source } from "webpack-sources" */
/** @import { Asset, AssetInfo, AssetSymlink } from "./Compilation.js" */
/** @import WebpackError from "./errors/WebpackError.js" */
/**
 * @import {
 * 	EntryNormalized as Entry,
 * 	OutputNormalized as OutputOptions,
 * 	WatchOptions,
 * 	WebpackOptionsNormalized as WebpackOptions,
 * 	Plugins
 * } from "../declarations/WebpackOptions.js"
 */
/** @import { WebpackPluginFunction, ErrorCallback, Callback as GenericCallback } from "./webpack.js" */
/** @import Chunk from "./graph/Chunk.js" */
/** @import Dependency from "./graph/Dependency.js" */
/**
 * @import {
 * 	ChunkHashes,
 * 	ChunkInjectedModuleIds,
 * 	ChunkModuleHashes,
 * 	ChunkModuleIds,
 * 	ChunkRetainedDependencyIds,
 * 	ChunkRuntime,
 * 	ChunkSiblingIds,
 * 	FullHashChunkModuleHashes,
 * 	HotIndex
 * } from "./hmr/HotModuleReplacementPlugin.js"
 */
/** @import Module, { BuildInfo } from "./module/Module.js" */
/** @import Watching from "./watch/Watching.js" */
/** @import { RecordsChunks, RecordsModules } from "./ids/RecordIdsPlugin.js" */
/** @import { PlatformTargetProperties } from "./config/target.js" */
/** @import { LoggingFunction } from "./logging/createConsoleLogger.js" */
/** @import { Args } from "./logging/Logger.js" */
/** @import { SplitData } from "./optimize/AggressiveSplittingPlugin.js" */
/**
 * @import {
 * 	IStats,
 * 	InputFileSystem,
 * 	IntermediateFileSystem,
 * 	JsonValue,
 * 	OutputFileSystem,
 * 	TimeInfoEntries,
 * 	WatchFileSystem
 * } from "./fs/fs.js"
 */
/** @import { Schema, ValidationErrorConfiguration } from "schema-utils" */
/** @import { PrecompiledCheck, ValidatedValue } from "./util/validateSchema.js" */

/**
 * Defines the compilation params type used by this module.
 * @typedef {object} CompilationParams
 * @property {NormalModuleFactory} normalModuleFactory
 * @property {ContextModuleFactory} contextModuleFactory
 */

/**
 * Defines the callback type used by this module.
 * @template T
 * @template [R=void]
 * @typedef {GenericCallback<T, R>} Callback
 */

/**
 * Defines the run as child callback callback.
 * @callback RunAsChildCallback
 * @param {Error | null} err
 * @param {Chunk[]=} entries
 * @param {Compilation=} compilation
 * @returns {void}
 */

/**
 * Defines the known records type used by this module.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownRecords { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownRecords
 * @property {SplitData[]=} aggressiveSplits
 * @property {RecordsChunks=} chunks
 * @property {RecordsModules=} modules
 * @property {Record<string, string>=} hashedModuleIds the short ids `deterministic` gave modules, by module name
 * @property {string=} hash
 * @property {HotIndex=} hotIndex
 * @property {string=} hotContentHash
 * @property {FullHashChunkModuleHashes=} fullHashChunkModuleHashes
 * @property {ChunkModuleHashes=} chunkModuleHashes
 * @property {ChunkHashes=} chunkHashes
 * @property {ChunkRuntime=} chunkRuntime
 * @property {ChunkModuleIds=} chunkModuleIds
 * @property {ChunkSiblingIds=} chunkSiblingIds
 * @property {ChunkInjectedModuleIds=} chunkInjectedModuleIds
 * @property {ChunkRetainedDependencyIds=} chunkRetainedDependencyIds
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownRecords`
// types-coverage-ignore any: a plugin may set a field `KnownRecords` does not declare until then
/** @typedef {KnownRecords & Record<string, KnownRecords[]> & Record<string, EXPECTED_ANY>} Records */

/**
 * Defines the asset emitted info type used by this module.
 * @typedef {object} AssetEmittedInfo
 * @property {Buffer} content
 * @property {Source} source
 * @property {Compilation} compilation
 * @property {string} outputPath
 * @property {string} targetPath
 */

/** @typedef {{ sizeOnlySource: SizeOnlySource | undefined, writtenTo: Map<string, number> }} CacheEntry */
/** @typedef {{ path: string, source: Source, size: number | undefined, waiting: ({ cacheEntry: CacheEntry, file: string }[] | undefined), symlink?: boolean }} SimilarEntry */

/** @typedef {WeakMap<Dependency, Module>} WeakReferences */
/** @import WeakTupleMap, { TupleElement } from "./util/WeakTupleMap.js" */
/** @import Worker, { WorkerOptions, WorkerDefaultModule } from "./worker/Worker.js" */
/** @import WorkerFarm from "./worker/WorkerFarm.js" */
/** @import WorkerPool from "./worker/WorkerPool.js" */

/**
 * A key element whose value in a module's memo cache has type `V`; one cast at the key's declaration makes every read and write of it checked.
 * `V` sits in a tuple so that `Required`, which tells a typed key from a plain one, keeps an `undefined` it allows.
 * @template V
 * @typedef {TupleElement & { readonly __memCacheValue?: [V] }} MemCacheKey
 */

/**
 * The type a memo cache holds under a key: its `MemCacheKey` value, else `V`, which the call infers.
 * @template K, V
 * @typedef {Required<K> extends { readonly __memCacheValue: [infer W] } ? W : V} MemCacheValue
 */

// types-coverage-ignore unknown: a plain key holds any value, and a call may name the key's type alone
/** @typedef {unknown} MemCachePlainValue what a memo cache holds under a plain key when the call names no type */

/**
 * A module's memo cache: reads and writes under a `MemCacheKey<V>` are typed `V`, `provide` by what its function returns.
 * A plain key takes any value, and `get` infers `V` from what reads it. `provide` reads the key's type from the key given, not from its function:
 * `[R][R extends R ? 0 : never]` is `R` where TypeScript does not infer `R`, as `NoInfer` does in TypeScript 5.4 and later.
 * @typedef {{
 * get<K extends TupleElement, V = MemCachePlainValue>(key: K, ...rest: TupleElement[]): MemCacheValue<K, V> | undefined,
 * set<K extends TupleElement, V = MemCachePlainValue>(key: K, ...restAndValue: [...TupleElement[], MemCacheValue<K, V>]): void,
 * provide<K extends TupleElement, V, R extends TupleElement[] = TupleElement[]>(key: K, ...restAndCompute: [...R, (key: K, ...rest: [R][R extends R ? 0 : never]) => MemCacheValue<K, V>]): MemCacheValue<K, V>,
 * cachedProvide<This, V, A extends TupleElement[] = TupleElement[]>(compute: (thisArg: This, ...key: [A][A extends A ? 0 : never]) => V, thisArg: This, args: A): V,
 * } & Pick<WeakTupleMap<TupleElement[], never>, "has" | "delete" | "clear">} MemCache
 */
/** @typedef {{ buildInfo: BuildInfo, references: WeakReferences | undefined, lazyRequests: string | undefined, memCache: MemCache }} ModuleMemCachesItem */

/**
 * Checks whether this object is sorted.
 * @template T
 * @param {T[]} array an array
 * @returns {boolean} true, if the array is sorted
 */
const isSorted = (array) => {
	for (let i = 1; i < array.length; i++) {
		if (array[i - 1] > array[i]) return false;
	}
	return true;
};

/**
 * Returns the object with properties sorted by property name.
 * @template {Record<string, unknown>} T
 * @param {T} obj an object
 * @param {(keyof T)[]} keys the keys of the object
 * @returns {T} the object with properties sorted by property name
 */
const sortObject = (obj, keys) => {
	const o = /** @type {T} */ ({});
	for (const k of keys.sort()) {
		o[k] = obj[k];
	}
	return o;
};

/**
 * Returns true, if the filename contains any hash.
 * @param {string} filename filename
 * @param {string | string[] | undefined} hashes list of hashes
 * @returns {boolean} true, if the filename contains any hash
 */
const includesHash = (filename, hashes) => {
	if (!hashes) return false;
	if (Array.isArray(hashes)) {
		return hashes.some((hash) => filename.includes(hash));
	}
	return filename.includes(hashes);
};

// only reached by `watch()`, so a one-shot build never loads the watcher

class Compiler {
	/**
	 * Creates an instance of Compiler.
	 * @param {string} context the compilation path
	 * @param {WebpackOptions} options options
	 */
	constructor(context, options = /** @type {WebpackOptions} */ ({})) {
		this.hooks = Object.freeze({
			/** @type {SyncHook<[]>} */
			initialize: new SyncHook([]),

			/** @type {SyncBailHook<[Compilation], boolean | void>} */
			shouldEmit: new SyncBailHook(["compilation"]),
			/** @type {AsyncSeriesHook<[Stats]>} */
			done: new AsyncSeriesHook(["stats"]),
			/** @type {SyncHook<[Stats]>} */
			afterDone: new SyncHook(["stats"]),
			/** @type {AsyncSeriesHook<[]>} */
			additionalPass: new AsyncSeriesHook([]),
			/** @type {AsyncSeriesHook<[Compiler]>} */
			beforeRun: new AsyncSeriesHook(["compiler"]),
			/** @type {AsyncSeriesHook<[Compiler]>} */
			run: new AsyncSeriesHook(["compiler"]),
			/** @type {AsyncSeriesHook<[Compilation]>} */
			emit: new AsyncSeriesHook(["compilation"]),
			/** @type {AsyncSeriesHook<[string, AssetEmittedInfo]>} */
			assetEmitted: new AsyncSeriesHook(["file", "info"]),
			/** @type {AsyncSeriesHook<[Compilation]>} */
			afterEmit: new AsyncSeriesHook(["compilation"]),

			/** @type {SyncHook<[Compilation, CompilationParams]>} */
			thisCompilation: new SyncHook(["compilation", "params"]),
			/** @type {SyncHook<[Compilation, CompilationParams]>} */
			compilation: new SyncHook(["compilation", "params"]),
			/** @type {SyncHook<[NormalModuleFactory]>} */
			normalModuleFactory: new SyncHook(["normalModuleFactory"]),
			/** @type {SyncHook<[ContextModuleFactory]>}  */
			contextModuleFactory: new SyncHook(["contextModuleFactory"]),

			/** @type {AsyncSeriesHook<[CompilationParams]>} */
			beforeCompile: new AsyncSeriesHook(["params"]),
			/** @type {SyncHook<[CompilationParams]>} */
			compile: new SyncHook(["params"]),
			/** @type {AsyncParallelHook<[Compilation]>} */
			make: new AsyncParallelHook(["compilation"]),
			/** @type {AsyncParallelHook<[Compilation]>} */
			finishMake: new AsyncSeriesHook(["compilation"]),
			/** @type {AsyncSeriesHook<[Compilation]>} */
			afterCompile: new AsyncSeriesHook(["compilation"]),

			/**
			 * @type {AsyncSeriesHook<[]>}
			 * @since 5.67.0
			 */
			readRecords: new AsyncSeriesHook([]),
			/**
			 * @type {AsyncSeriesHook<[]>}
			 * @since 5.67.0
			 */
			emitRecords: new AsyncSeriesHook([]),

			/** @type {AsyncSeriesHook<[Compiler]>} */
			watchRun: new AsyncSeriesHook(["compiler"]),
			/** @type {SyncHook<[Error]>} */
			failed: new SyncHook(["error"]),
			/** @type {SyncHook<[string | null, number]>} */
			invalid: new SyncHook(["filename", "changeTime"]),
			/** @type {SyncHook<[]>} */
			watchClose: new SyncHook([]),
			/**
			 * @type {AsyncSeriesHook<[]>}
			 * @since 5.17.0
			 */
			shutdown: new AsyncSeriesHook([]),

			/** @type {SyncBailHook<[string, string, Args | undefined], true | void>} */
			infrastructureLog: new SyncBailHook(["origin", "type", "args"]),

			// TODO the following hooks are weirdly located here
			// TODO move them for webpack 5
			/**
			 * @type {SyncHook<[]>}
			 * @since 5.106.0
			 */
			validate: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			environment: new SyncHook([]),
			/** @type {SyncHook<[]>} */
			afterEnvironment: new SyncHook([]),
			/** @type {SyncHook<[Compiler]>} */
			afterPlugins: new SyncHook(["compiler"]),
			/** @type {SyncHook<[Compiler]>} */
			afterResolvers: new SyncHook(["compiler"]),
			/** @type {SyncBailHook<[string, Entry], boolean | void>} */
			entryOption: new SyncBailHook(["context", "entry"])
		});

		this.webpack = webpack;

		/** @type {string | undefined} */
		this.name = undefined;
		/** @type {Compilation | undefined} */
		this.parentCompilation = undefined;
		/** @type {Compiler} */
		this.root = this;
		// TODO in the next major release: remove `outputPath`, `recordsInputPath` and `recordsOutputPath`
		/**
		 * @deprecated use `compiler.root.options.output.path` instead
		 * @type {string}
		 */
		this.outputPath = "";
		/** @type {Watching | undefined} */
		this.watching = undefined;

		/** @type {OutputFileSystem | null} */
		this.outputFileSystem = null;
		/** @type {IntermediateFileSystem | null} */
		this.intermediateFileSystem = null;
		/** @type {InputFileSystem | null} */
		this.inputFileSystem = null;
		/** @type {WatchFileSystem | null} */
		this.watchFileSystem = null;

		/**
		 * @deprecated use `compiler.options.recordsInputPath` instead
		 * @type {string | null}
		 */
		this.recordsInputPath = null;
		/**
		 * @deprecated use `compiler.options.recordsOutputPath` instead
		 * @type {string | null}
		 */
		this.recordsOutputPath = null;
		/** @type {Records} */
		this.records = {};
		/** @type {Set<string | RegExp>} */
		this.managedPaths = new Set();
		/** @type {Set<string | RegExp>} */
		this.unmanagedPaths = new Set();
		/** @type {Set<string | RegExp>} */
		this.immutablePaths = new Set();

		/** @type {ReadonlySet<string> | undefined} */
		this.modifiedFiles = undefined;
		/** @type {ReadonlySet<string> | undefined} */
		this.removedFiles = undefined;
		/** @type {TimeInfoEntries | undefined} */
		this.fileTimestamps = undefined;
		/** @type {TimeInfoEntries | undefined} */
		this.contextTimestamps = undefined;
		/** @type {number | undefined} */
		this.fsStartTime = undefined;

		/** @type {ResolverFactory} */
		this.resolverFactory = new ResolverFactory();

		/** @type {LoggingFunction | undefined} */
		this.infrastructureLogger = undefined;

		/** @type {WorkerFarm | undefined} */
		this._workerFarm = undefined;
		/** @type {ErrorCallback[] | undefined} */
		this._closeCallbacks = undefined;
		this._closed = false;

		/** @type {Readonly<PlatformTargetProperties>} */
		this.platform = {
			web: null,
			browser: null,
			webworker: null,
			node: null,
			deno: null,
			bun: null,
			nwjs: null,
			electron: null,
			universal: null
		};

		this.options = options;

		/** @type {string} */
		this.context = context;

		/** @type {RequestShortener} */
		this.requestShortener = new RequestShortener(context, this.root);

		/** @type {Cache} */
		this.cache = new Cache();

		/** @type {Map<Module, ModuleMemCachesItem> | undefined} */
		this.moduleMemCaches = undefined;

		/** @type {string} */
		this.compilerPath = "";

		/** @type {boolean} */
		this.running = false;

		/** @type {boolean} */
		this.idle = false;

		/** @type {boolean} */
		this.watchMode = false;

		/** @type {boolean} */
		this._backCompat = this.options.experiments.backCompat !== false;

		/** @type {Compilation | undefined} */
		this._lastCompilation = undefined;
		/** @type {NormalModuleFactory | undefined} */
		this._lastNormalModuleFactory = undefined;

		/**
		 * @private
		 * @type {WeakMap<Source, CacheEntry>}
		 */
		this._assetEmittingSourceCache = new WeakMap();
		/**
		 * @private
		 * @type {Map<string, number>}
		 */
		this._assetEmittingWrittenFiles = new Map();
		/**
		 * @private
		 * @type {Set<string>}
		 */
		this._assetEmittingPreviousFiles = new Set();
		/**
		 * @private
		 * @type {Set<string>}
		 */
		this._assetEmittingLinkedFiles = new Set();
		/**
		 * Targets this compiler created as a link, which no file content is cached for,
		 * by their lowercased path, so a case variant of one is found too.
		 * @private
		 * @type {Map<string, Set<string>>}
		 */
		this._assetEmittingSymlinks = new Map();
	}

	/**
	 * Returns the cache facade instance.
	 * @param {string} name cache name
	 * @returns {CacheFacade} the cache facade instance
	 */
	getCache(name) {
		return new CacheFacade(
			this.cache,
			`${this.compilerPath}${name}`,
			// a plugin can take a cache in `apply`, before the output defaults are set
			{ getHashFunction: () => this.options.output.hashFunction }
		);
	}

	/**
	 * Gets infrastructure logger.
	 * @param {string | (() => string)} name name of the logger, or function called once to get the logger name
	 * @returns {Logger} a logger with that name
	 */
	getInfrastructureLogger(name) {
		if (!name) {
			throw new TypeError(
				"Compiler.getInfrastructureLogger(name) called without a name"
			);
		}
		return new Logger(
			(type, args) => {
				if (typeof name === "function") {
					name = name();
					if (!name) {
						throw new TypeError(
							"Compiler.getInfrastructureLogger(name) called with a function not returning a name"
						);
					}
				}
				if (
					this.hooks.infrastructureLog.call(name, type, args) === undefined &&
					this.infrastructureLogger !== undefined
				) {
					this.infrastructureLogger(name, type, args);
				}
			},
			(childName) => {
				if (typeof name === "function") {
					if (typeof childName === "function") {
						return this.getInfrastructureLogger(() => {
							if (typeof name === "function") {
								name = name();
								if (!name) {
									throw new TypeError(
										"Compiler.getInfrastructureLogger(name) called with a function not returning a name"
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
					return this.getInfrastructureLogger(() => {
						if (typeof name === "function") {
							name = name();
							if (!name) {
								throw new TypeError(
									"Compiler.getInfrastructureLogger(name) called with a function not returning a name"
								);
							}
						}
						return `${name}/${childName}`;
					});
				}
				if (typeof childName === "function") {
					return this.getInfrastructureLogger(() => {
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
				return this.getInfrastructureLogger(`${name}/${childName}`);
			}
		);
	}

	// TODO in the next major release: solve this in a better way
	// e.g. move compilation specific info from Modules into ModuleGraph
	_cleanupLastCompilation() {
		if (this._lastCompilation !== undefined) {
			// a retained `Stats` of an earlier run must not keep the compiler's map
			this._lastCompilation._rememberedCodeGenerations = undefined;
			const incremental = this._lastCompilation._incremental;
			if (incremental !== undefined && incremental.canReuse()) {
				const kept = /** @type {Set<Module>} */ (incremental.modules);
				for (const module of this._lastCompilation.modules) {
					ChunkGraph.clearChunkGraphForModule(module);
					if (kept.has(module)) {
						module._cleanupParserForCache(true);
					} else {
						// the next build leaves it out, so nothing replaces its graph
						ModuleGraph.clearModuleGraphForModule(module);
						module.cleanupForCache();
					}
				}
				for (const chunk of this._lastCompilation.chunks) {
					ChunkGraph.clearChunkGraphForChunk(chunk);
				}
				// a child compilation starts from a fresh graph on every build
				for (const child of this._lastCompilation.children) {
					this._cleanupCompilationForCache(child);
				}
			} else {
				this._cleanupCompilationForCache(this._lastCompilation);
				this._lastCompilation = undefined;
			}
		}
	}

	/**
	 * Drops the graph references a finished compilation left on its modules and
	 * chunks. Recurses, because child compilations nest: a module only reached
	 * below the first level keeps its parser, generator and memoized
	 * `ModuleGraph`, which pins the whole stale compilation.
	 * @param {Compilation} compilation compilation to clean up
	 * @returns {void}
	 */
	_cleanupCompilationForCache(compilation) {
		for (const childCompilation of compilation.children) {
			this._cleanupCompilationForCache(childCompilation);
		}
		// a build that failed before seal still takes new modules; its own are
		// cleaned up below, so work it accepted would build against them
		compilation._stopQueues();
		for (const module of compilation.modules) {
			ChunkGraph.clearChunkGraphForModule(module);
			ModuleGraph.clearModuleGraphForModule(module);
			module.cleanupForCache();
		}
		for (const chunk of compilation.chunks) {
			ChunkGraph.clearChunkGraphForChunk(chunk);
		}
	}

	/**
	 * Drops what links the modules of the last compilation back to it once the
	 * compiler closes, keeping what a held Stats still reads (sizes, generators).
	 * @param {Compilation} compilation the last compilation
	 * @returns {void}
	 */
	_detachClosedCompilation(compilation) {
		for (const childCompilation of compilation.children) {
			this._detachClosedCompilation(childCompilation);
		}
		for (const module of compilation.modules) {
			ChunkGraph.clearChunkGraphForModule(module);
			ModuleGraph.clearModuleGraphForModule(module);
			module._cleanupParserForCache();
		}
		for (const chunk of compilation.chunks) {
			ChunkGraph.clearChunkGraphForChunk(chunk);
		}
	}

	// TODO in the next major release: solve this in a better way
	_cleanupLastNormalModuleFactory() {
		if (this._lastNormalModuleFactory !== undefined) {
			this._lastNormalModuleFactory.cleanupForCache();
			this._lastNormalModuleFactory = undefined;
		}
	}

	/**
	 * Release fields on a finished compilation that nothing reads after emit,
	 * so the heap can shrink while user code still holds the Stats reference.
	 * Recurses into child compilations. Stats output is preserved - only
	 * codeGen byproducts are dropped.
	 * @param {Compilation} compilation finished compilation to slim down
	 * @returns {void}
	 */
	_releaseUnusedCompilationData(compilation) {
		for (const child of compilation.children) {
			this._releaseUnusedCompilationData(child);
		}
		// Rendered source per (module × runtime) - used only during seal/emit,
		// never read by Stats, and not serialized to the persistent cache.
		if (compilation.codeGenerationResults !== undefined) {
			compilation.codeGenerationResults.map.clear();
		}
		// the compiler keeps the map for the next build until it closes
		compilation._rememberedCodeGenerations = undefined;
	}

	/**
	 * Returns a compiler watcher whose build results are read with `for await (const stats of watching)`.
	 * @overload
	 * @param {WatchOptions} watchOptions the watcher's options
	 * @returns {Watching} a compiler watcher
	 */
	/**
	 * Returns a compiler watcher.
	 * @overload
	 * @param {WatchOptions} watchOptions the watcher's options
	 * @param {Callback<Stats>} handler signals when the call finishes
	 * @returns {Watching | undefined} a compiler watcher
	 */
	/**
	 * Returns a compiler watcher.
	 * @param {WatchOptions} watchOptions the watcher's options
	 * @param {Callback<Stats>=} handler signals when the call finishes, without one the results are read with `for await (const stats of watching)`
	 * @returns {Watching | undefined} a compiler watcher
	 */
	watch(watchOptions, handler) {
		if (this.running) {
			const err = new (getConcurrentCompilationError())();
			if (!handler) throw err;
			handler(err);
			return;
		}

		// A build after close() opens the compiler again, so the next close()
		// runs the shutdown hooks and flushes the cache
		this._closed = false;
		if (this._workerFarm !== undefined) this._workerFarm.reopen();
		this.running = true;
		this.watchMode = true;
		const Watching = getWatching();
		this.watching = new Watching(this, watchOptions, handler);
		return this.watching;
	}

	/**
	 * Processes the provided stat.
	 * @param {Callback<Stats>} callback signals when the call finishes
	 * @returns {void}
	 */
	run(callback) {
		if (this.running) {
			callback(new (getConcurrentCompilationError())());
			return;
		}

		// A build after close() opens the compiler again, so the next close()
		// runs the shutdown hooks and flushes the cache
		this._closed = false;
		if (this._workerFarm !== undefined) this._workerFarm.reopen();
		/** @type {Logger | undefined} */
		let logger;
		let finished = false;

		/**
		 * Processes the provided err.
		 * @param {Error | null} err error
		 * @param {Stats=} stats stats
		 */
		const finalCallback = (err, stats) => {
			// a child shares its parent's cache, whose build may still be running:
			// only the cache's owner says when it is idle
			if (!this.isChild()) {
				if (logger) logger.time("beginIdle");
				this.idle = true;
				this.cache.beginIdle();
				if (logger) logger.timeEnd("beginIdle");
			}
			this.running = false;
			finished = true;
			if (err) {
				this.hooks.failed.call(err);
			}
			if (callback !== undefined) callback(err, stats);
			this.hooks.afterDone.call(/** @type {Stats} */ (stats));
		};

		const startTime = Date.now();

		this.running = true;

		/**
		 * Processes the provided err.
		 * @param {Error | null} err error
		 * @param {Compilation=} _compilation compilation
		 * @returns {void}
		 */
		const onCompiled = (err, _compilation) => {
			if (err) return finalCallback(err);

			const compilation = /** @type {Compilation} */ (_compilation);

			if (this.hooks.shouldEmit.call(compilation) === false) {
				compilation.startTime = startTime;
				compilation.endTime = Date.now();
				const stats = new Stats(compilation);
				this.hooks.done.callAsync(stats, (err) => {
					if (err) return finalCallback(err);
					return finalCallback(null, stats);
				});
				return;
			}

			nextTick(() => {
				logger = compilation.getLogger("webpack.Compiler");
				logger.time("emitAssets");
				this.emitAssets(compilation, (err) => {
					/** @type {Logger} */
					(logger).timeEnd("emitAssets");
					if (err) return finalCallback(err);

					if (compilation.hooks.needAdditionalPass.call()) {
						compilation.needAdditionalPass = true;

						compilation.startTime = startTime;
						compilation.endTime = Date.now();
						/** @type {Logger} */
						(logger).time("done hook");
						const stats = new Stats(compilation);
						this.hooks.done.callAsync(stats, (err) => {
							/** @type {Logger} */
							(logger).timeEnd("done hook");
							if (err) return finalCallback(err);

							this.hooks.additionalPass.callAsync((err) => {
								if (err) return finalCallback(err);
								this.compile(onCompiled);
							});
						});
						return;
					}

					/** @type {Logger} */
					(logger).time("emitRecords");
					this.emitRecords((err) => {
						/** @type {Logger} */
						(logger).timeEnd("emitRecords");
						if (err) return finalCallback(err);

						compilation.startTime = startTime;
						compilation.endTime = Date.now();
						/** @type {Logger} */
						(logger).time("done hook");
						const stats = new Stats(compilation);
						this.hooks.done.callAsync(stats, (err) => {
							/** @type {Logger} */
							(logger).timeEnd("done hook");
							if (err) return finalCallback(err);
							this.cache.storeBuildDependencies(
								compilation.buildDependencies,
								compilation.optionalBuildDependencies,
								(err) => {
									if (err) return finalCallback(err);
									return finalCallback(null, stats);
								}
							);
						});
					});
				});
			});
		};

		const run = () => {
			this.hooks.beforeRun.callAsync(this, (err) => {
				if (err) return finalCallback(err);

				this.hooks.run.callAsync(this, (err) => {
					if (err) return finalCallback(err);

					this.readRecords((err) => {
						if (err) return finalCallback(err);

						this.compile(onCompiled);
					});
				});
			});
		};

		try {
			if (this.idle) {
				this.cache.endIdle((err) => {
					if (err) return finalCallback(err);

					this.idle = false;
					run();
				});
			} else {
				run();
			}
		} catch (err) {
			// a tap threw before the build went async: the build is abandoned,
			// so the next run must not see it as still running; once this run
			// called back, `running` may be a newer run's
			if (!finished) this.running = false;
			throw err;
		}
	}

	/**
	 * Processes the provided run as child callback.
	 * @param {RunAsChildCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	runAsChild(callback) {
		const startTime = Date.now();

		/**
		 * Processes the provided err.
		 * @param {Error | null} err error
		 * @param {Chunk[]=} entries entries
		 * @param {Compilation=} compilation compilation
		 */
		const finalCallback = (err, entries, compilation) => {
			try {
				callback(err, entries, compilation);
			} catch (runAsChildErr) {
				const err = new (getChildCompilerCallbackError())(runAsChildErr);
				err.details = /** @type {Error} */ (runAsChildErr).stack;
				/** @type {Compilation} */
				(this.parentCompilation).errors.push(err);
			}
		};

		this.compile((err, _compilation) => {
			if (err) return finalCallback(err);

			const compilation = /** @type {Compilation} */ (_compilation);
			const parentCompilation = /** @type {Compilation} */ (
				this.parentCompilation
			);

			parentCompilation.children.push(compilation);

			for (const { name, source, info } of compilation.getAssets()) {
				parentCompilation.emitAsset(name, source, info);
			}

			/** @type {Chunk[]} */
			const entries = [];

			for (const ep of compilation.entrypoints.values()) {
				entries.push(...ep.chunks);
			}

			compilation.startTime = startTime;
			compilation.endTime = Date.now();

			return finalCallback(null, entries, compilation);
		});
	}

	purgeInputFileSystem() {
		if (this.inputFileSystem && this.inputFileSystem.purge) {
			this.inputFileSystem.purge();
		}
	}

	/**
	 * Processes the provided compilation.
	 * @param {Compilation} compilation the compilation
	 * @param {ErrorCallback} callback signals when the assets are emitted
	 * @returns {void}
	 */
	emitAssets(compilation, callback) {
		/** @type {string} */
		let outputPath;

		/**
		 * Processes the provided err.
		 * @param {Error=} err error
		 * @returns {void}
		 */
		const emitFiles = (err) => {
			if (err) return callback(err);

			const assets = compilation.getAssets();
			compilation.assets = { ...compilation.assets };
			/** @type {Map<string, SimilarEntry>} */
			const caseInsensitiveMap = new Map();
			/** @type {Set<string>} */
			const allTargetPaths = new Set();
			/** @type {undefined | ((dir: string, callback: (realDir: string | undefined, realAllowed: string[] | undefined) => void) => void)} */
			let realOutsideResolver;
			/**
			 * Resolves where a directory inside output.path really is, when links lead it out of it.
			 * @param {string} dir absolute path of the directory
			 * @param {(realDir: string | undefined, realAllowed: string[] | undefined) => void} callback the real directory only when it is outside, with the real allowed directories
			 * @returns {void}
			 */
			const resolveRealOutside = (dir, callback) => {
				if (realOutsideResolver === undefined) {
					realOutsideResolver = getAllowOutside().createRealOutsideResolver(
						/** @type {OutputFileSystem} */ (this.outputFileSystem),
						outputPath,
						compilation.options.output.allowOutside
					);
				}
				realOutsideResolver(dir, callback);
			};
			/**
			 * Returns the absolute path an asset is written to.
			 * @param {OutputFileSystem} fs the output file system
			 * @param {string} targetFile the target file
			 * @returns {string} the target path
			 */
			const getTargetPath = (fs, targetFile) =>
				// A Windows drive-absolute targetFile is written as-is; joining it onto
				// outputPath would produce an invalid path (e.g. C:\out\D:\file). A
				// leading "/" stays relative to outputPath (e.g. entry name "/dir/x").
				WINDOWS_ABS_PATH_REGEXP.test(targetFile)
					? targetFile
					: join(fs, outputPath, targetFile);
			/**
			 * Emits one asset.
			 * @param {Asset} asset the asset
			 * @param {(err?: Error | null) => void} callback signals when it is emitted
			 * @returns {void}
			 */
			const emitAsset = ({ name: file, source, info }, callback) => {
				const targetFile = getTargetFile(file);
				let immutable = info.immutable;
				if (targetFile !== file) {
					// We may remove the hash, which is in the query string
					// So we recheck if the file is immutable
					// This doesn't cover all cases, but immutable is only a performance optimization anyway
					immutable =
						immutable &&
						(includesHash(targetFile, info.contenthash) ||
							includesHash(targetFile, info.chunkhash) ||
							includesHash(targetFile, info.modulehash) ||
							includesHash(targetFile, info.fullhash));
				}

				// a file system throws on such a path rather than calling back
				if (targetFile.includes("\0")) {
					const AssetNameNullCharacterError = require("./errors/AssetNameNullCharacterError");

					compilation.errors.push(new AssetNameNullCharacterError(file));
					return callback();
				}

				const fs = /** @type {OutputFileSystem} */ (this.outputFileSystem);
				const targetPath = getTargetPath(fs, targetFile);

				// TODO in the next major release: default `output.allowOutside` to `false`
				const { allowOutside } = compilation.options.output;
				/**
				 * Reports the asset as written outside of output.path.
				 * @param {string} path where it lands, compared with `allowOutside`
				 * @param {string[]=} allowed the allowed directories `path` is compared with
				 * @returns {boolean} true, when it must not be written
				 */
				const refuseOutside = (path, allowed) => {
					if (allowOutside === undefined) {
						// still written, as before the option existed
						const AssetOutsideOutputPathWarning =
							getAssetOutsideOutputPathWarning();
						compilation.warnings.push(
							new AssetOutsideOutputPathWarning(file, outputPath)
						);
						return false;
					}
					if (
						getAllowOutside().isOutsideAllowed(
							fs,
							allowed && allowOutside !== false ? allowed : allowOutside,
							path
						)
					) {
						return false;
					}
					const AssetOutsideOutputPathError = getAssetOutsideOutputPathError();
					compilation.errors.push(
						new AssetOutsideOutputPathError(file, outputPath)
					);
					return true;
				};
				const leadsOutside =
					allowOutside !== true &&
					isOutsideDirectory(relative(fs, outputPath, targetPath));
				if (leadsOutside && refuseOutside(targetPath)) return callback();

				/**
				 * Creates the error for a target that only differs in casing or query from another.
				 * @param {string} other the target path already written
				 * @returns {WebpackError} the error
				 */
				const createSimilarFileError = (other) => {
					const SimilarAssetPathError = require("./errors/SimilarAssetPathError");

					return new SimilarAssetPathError(file, targetPath, other);
				};

				/**
				 * Processes the provided err.
				 * @param {Error=} err error
				 * @returns {void}
				 */
				const writeOut = (err) => {
					if (err) return callback(err);
					allTargetPaths.add(targetPath);

					// a link is created rather than written, and none of the content
					// caching below applies to one
					if (info.symlink) {
						const caseInsensitiveTargetPath = targetPath.toLowerCase();
						const similar = caseInsensitiveMap.get(caseInsensitiveTargetPath);
						if (similar !== undefined) {
							return callback(createSimilarFileError(similar.path));
						}
						caseInsensitiveMap.set(caseInsensitiveTargetPath, {
							path: targetPath,
							source,
							size: undefined,
							waiting: undefined,
							symlink: true
						});
						// a file written there before is gone, whatever its cache says
						let links = this._assetEmittingSymlinks.get(
							caseInsensitiveTargetPath
						);
						if (links === undefined) {
							links = new Set();
							this._assetEmittingSymlinks.set(caseInsensitiveTargetPath, links);
						}
						links.add(targetPath);
						return this._emitSymlink(
							compilation,
							{ file, source, outputPath, targetPath },
							info.symlink,
							callback
						);
					}

					// check if the target file has already been written by this Compiler
					const targetFileGeneration =
						this._assetEmittingWrittenFiles.get(targetPath);

					// create an cache entry for this Source if not already existing
					let cacheEntry = this._assetEmittingSourceCache.get(source);
					if (cacheEntry === undefined) {
						/** @type {CacheEntry["writtenTo"]} */
						const writtenTo = new Map();
						cacheEntry = { sizeOnlySource: undefined, writtenTo };
						this._assetEmittingSourceCache.set(source, cacheEntry);
					}

					/** @type {SimilarEntry | undefined} */
					let similarEntry;

					const checkSimilarFile = () => {
						const caseInsensitiveTargetPath = targetPath.toLowerCase();
						similarEntry = caseInsensitiveMap.get(caseInsensitiveTargetPath);
						if (similarEntry !== undefined) {
							const { path: other, source: otherSource } = similarEntry;
							// a link holds its target, not content a file can share
							if (!similarEntry.symlink && isSourceEqual(otherSource, source)) {
								// Size may or may not be available at this point.
								// If it's not available add to "waiting" list and it will be updated once available
								if (similarEntry.size !== undefined) {
									updateWithReplacementSource(similarEntry.size);
								} else {
									if (!similarEntry.waiting) similarEntry.waiting = [];
									similarEntry.waiting.push({ file, cacheEntry });
								}
								alreadyWritten();
							} else {
								callback(createSimilarFileError(other));
							}
							return true;
						}
						caseInsensitiveMap.set(
							caseInsensitiveTargetPath,
							(similarEntry = /** @type {SimilarEntry} */ ({
								path: targetPath,
								source,
								size: undefined,
								waiting: undefined
							}))
						);
						return false;
					};

					/**
					 * get the binary (Buffer) content from the Source
					 * @returns {Buffer} content for the source
					 */
					const getContent = () => {
						if (typeof source.buffer === "function") {
							return source.buffer();
						}
						const bufferOrString = source.source();
						if (Buffer.isBuffer(bufferOrString)) {
							return bufferOrString;
						}
						return Buffer.from(bufferOrString, "utf8");
					};

					const alreadyWritten = () => {
						// cache the information that the Source has been already been written to that location
						if (targetFileGeneration === undefined) {
							const newGeneration = 1;
							this._assetEmittingWrittenFiles.set(targetPath, newGeneration);
							cacheEntry.writtenTo.set(targetPath, newGeneration);
						} else {
							cacheEntry.writtenTo.set(targetPath, targetFileGeneration);
						}
						callback();
					};

					/**
					 * Write the file to output file system
					 * @param {Buffer} content content to be written
					 * @returns {void}
					 */
					const doWrite = (content) => {
						const outputFs = /** @type {OutputFileSystem} */ (
							this.outputFileSystem
						);
						outputFs.writeFile(targetPath, content, (err) => {
							// a later build keeps a hashed file unread, so one a failed write may
							// have cut short is removed, unless it failed opening it
							if (err) {
								if (
									!immutable ||
									!outputFs.unlink ||
									OPEN_ERROR_CODES.has(String(err.code))
								) {
									return callback(err);
								}
								return outputFs.unlink(targetPath, () => callback(err));
							}

							// set on what was just written, so a file the comparison above
							// left alone keeps what it already carries
							this._setAssetFileAttributes(targetPath, info, (err) => {
								if (err) return callback(err);

								// information marker that the asset has been emitted
								compilation.emittedAssets.add(file);

								// cache the information that the Source has been written to that location
								const newGeneration =
									targetFileGeneration === undefined
										? 1
										: targetFileGeneration + 1;
								cacheEntry.writtenTo.set(targetPath, newGeneration);
								this._assetEmittingWrittenFiles.set(targetPath, newGeneration);
								// a link replaced here is gone only once the file is written
								// only this spelling is replaced where case matters
								const links = this._assetEmittingSymlinks.get(
									targetPath.toLowerCase()
								);
								if (links !== undefined) {
									links.delete(targetPath);
									if (links.size === 0) {
										this._assetEmittingSymlinks.delete(
											targetPath.toLowerCase()
										);
									}
								}
								this.hooks.assetEmitted.callAsync(
									file,
									{
										content,
										source,
										outputPath,
										compilation,
										targetPath
									},
									callback
								);
							});
						});
					};

					/**
					 * Updates with replacement source.
					 * @param {number} size size
					 */
					const updateWithReplacementSource = (size) => {
						updateFileWithReplacementSource(file, cacheEntry, size);
						/** @type {SimilarEntry} */
						(similarEntry).size = size;
						const { waiting } = /** @type {SimilarEntry} */ (similarEntry);
						if (waiting !== undefined) {
							for (const { file, cacheEntry } of waiting) {
								updateFileWithReplacementSource(file, cacheEntry, size);
							}
						}
					};

					/**
					 * Updates file with replacement source.
					 * @param {string} file file
					 * @param {CacheEntry} cacheEntry cache entry
					 * @param {number} size size
					 */
					const updateFileWithReplacementSource = (file, cacheEntry, size) => {
						// Create a replacement resource which only allows to ask for size
						// This allows to GC all memory allocated by the Source
						// (expect when the Source is stored in any other cache)
						if (!cacheEntry.sizeOnlySource) {
							cacheEntry.sizeOnlySource = new SizeOnlySource(size);
						}
						compilation.updateAsset(file, cacheEntry.sizeOnlySource, {
							size
						});
					};

					/**
					 * Keeps the file already on disk, giving it the permissions and times
					 * the asset carries - the build which wrote it may not have set them.
					 * Only the modification time is compared, as reading a file moves its
					 * access time.
					 * @param {IStats} stats stats of the file on disk
					 * @returns {void}
					 */
					const keepExistingFile = (stats) => {
						const differs =
							(info.mode !== undefined &&
								(stats.mode & PERMISSIONS_MASK) !== info.mode) ||
							(info.timestamps !== undefined &&
								// compared at the precision `utimes` wrote, as a `Date` drops
								// the sub-millisecond part a filesystem may report
								Math.trunc(stats.mtimeMs) !==
									Math.trunc(info.timestamps.mtime));
						if (!differs) return alreadyWritten();
						this._setAssetFileAttributes(targetPath, info, (err) => {
							if (err) return callback(err);
							alreadyWritten();
						});
					};

					/**
					 * Process existing file.
					 * @param {IStats} stats stats
					 * @returns {void}
					 */
					const processExistingFile = (stats) => {
						// skip emitting if it's already there and an immutable file
						if (immutable) {
							updateWithReplacementSource(stats.size);
							return keepExistingFile(stats);
						}

						const content = getContent();

						updateWithReplacementSource(content.length);

						// Skip rewriting content already on disk, which would move the
						// mtime and wake watchers. Size is compared first, as a cheap
						// negative match.
						if (content.length === stats.size) {
							compilation.comparedForEmitAssets.add(file);
							return /** @type {OutputFileSystem} */ (
								this.outputFileSystem
							).readFile(targetPath, (err, existingContent) => {
								if (
									err ||
									!content.equals(/** @type {Buffer} */ (existingContent))
								) {
									return doWrite(content);
								}
								return keepExistingFile(stats);
							});
						}

						return doWrite(content);
					};

					const processMissingFile = () => {
						const content = getContent();

						updateWithReplacementSource(content.length);

						return doWrite(content);
					};

					/**
					 * Reports again a file written through a link out of output.path
					 * that is left as it is, so it is not checked again.
					 * @returns {void}
					 */
					const reportLinkedFile = () => {
						if (
							allowOutside === undefined &&
							this._assetEmittingLinkedFiles.has(targetPath)
						) {
							refuseOutside(targetPath);
						}
					};

					/**
					 * Checks where the file leads when it is a link, as written through it,
					 * also for a file written before, which a link asset may have replaced since.
					 * @param {(stats: IStats | undefined, checked: boolean) => void} next called unless it must not be written, with the file's lstat when it is no link, and whether it was checked
					 * @returns {void}
					 */
					const checkLinkedFile = (next) => {
						// an allowed path can hold a link that leads further out
						if (
							allowOutside === true ||
							(leadsOutside && !Array.isArray(allowOutside))
						) {
							return next(undefined, false);
						}
						if (!fs.lstat || !fs.readlink) return next(undefined, false);
						// a file that is no link loads nothing more
						fs.lstat(targetPath, (err, stats) => {
							if (err || !(/** @type {IStats} */ (stats).isSymbolicLink())) {
								this._assetEmittingLinkedFiles.delete(targetPath);
								return next(err ? undefined : stats, true);
							}
							getAllowOutside().resolveLinkedFile(fs, targetPath, (linked) => {
								if (linked === undefined) return next(undefined, false);
								const linkedDir = dirname(fs, linked);
								resolveRealOutside(linkedDir, (realDir, realAllowed) => {
									if (
										realDir !== undefined &&
										refuseOutside(
											join(fs, realDir, relative(fs, linkedDir, linked)),
											realAllowed
										)
									) {
										return callback();
									}
									if (realDir === undefined) {
										this._assetEmittingLinkedFiles.delete(targetPath);
									} else {
										this._assetEmittingLinkedFiles.add(targetPath);
									}
									next(undefined, false);
								});
							});
						});
					};

					// a link created there is replaced, neither kept nor written through,
					// unless where it leads must not be written at all
					// keyed as the collision map is, so a case variant finds it too
					if (this._assetEmittingSymlinks.has(targetPath.toLowerCase())) {
						if (checkSimilarFile()) return;
						// writing while the link stays would write through it
						return checkLinkedFile((stats, noLink) => {
							// nothing is there, or a file that no link is anymore
							if (noLink) return processMissingFile();
							if (!fs.unlink) {
								return callback(
									new Error(
										`Can't replace the link at '${targetPath}': the output file system can't remove it`
									)
								);
							}
							fs.unlink(targetPath, (err) => {
								if (err && err.code !== "ENOENT") return callback(err);
								processMissingFile();
							});
						});
					}

					// if the target file has already been written
					if (targetFileGeneration !== undefined) {
						// check if the Source has been written to this target file
						const writtenGeneration = cacheEntry.writtenTo.get(targetPath);
						if (writtenGeneration === targetFileGeneration) {
							// if yes, we may skip writing the file
							// if it's already there
							// (we assume one doesn't modify files while the Compiler is running, other then removing them)

							if (this._assetEmittingPreviousFiles.has(targetPath)) {
								// another asset of this build can claim the same file
								if (checkSimilarFile()) return;
								const sizeOnlySource = /** @type {SizeOnlySource} */ (
									cacheEntry.sizeOnlySource
								);

								// We assume that assets from the last compilation say intact on disk (they are not removed)
								updateWithReplacementSource(sizeOnlySource.size());

								reportLinkedFile();
								return callback();
							}
							// Settings immutable will make it accept file content without comparing when file exist
							immutable = true;
						} else if (!immutable) {
							if (checkSimilarFile()) return;
							// We wrote to this file before which has very likely a different content
							// skip comparing and assume content is different for performance
							// This case happens often during watch mode.
							return checkLinkedFile(() => processMissingFile());
						}
					}

					if (checkSimilarFile()) return;
					if (this.options.output.compareBeforeEmit) {
						checkLinkedFile((fileStats, checked) => {
							// lstat and stat agree on a file that is no link, or is missing
							if (checked) {
								return fileStats !== undefined && fileStats.isFile()
									? processExistingFile(fileStats)
									: processMissingFile();
							}
							/** @type {OutputFileSystem} */
							(this.outputFileSystem).stat(targetPath, (err, stats) => {
								const exists = !err && /** @type {IStats} */ (stats).isFile();

								if (exists) {
									processExistingFile(/** @type {IStats} */ (stats));
								} else {
									processMissingFile();
								}
							});
						});
					} else {
						checkLinkedFile(() => processMissingFile());
					}
				};

				if (/\/|\\/.test(targetFile)) {
					const dir = dirname(fs, targetPath);
					// an allowed directory can hold a link that leads further out
					if (
						allowOutside === true ||
						(leadsOutside && !Array.isArray(allowOutside))
					) {
						return mkdirp(fs, dir, writeOut);
					}
					// a link inside output.path can lead the file out of it
					resolveRealOutside(dir, (realDir, realAllowed) => {
						if (
							realDir !== undefined &&
							refuseOutside(
								join(fs, realDir, relative(fs, dir, targetPath)),
								realAllowed
							)
						) {
							return callback();
						}
						mkdirp(fs, dir, writeOut);
					});
				} else {
					writeOut();
				}
			};
			/**
			 * Finishes the emit.
			 * @param {Error | null | undefined} err error
			 * @returns {void}
			 */
			const finish = (err) => {
				// Clear map to free up memory
				caseInsensitiveMap.clear();
				if (err) {
					this._assetEmittingPreviousFiles.clear();
					return callback(err);
				}

				this._assetEmittingPreviousFiles = allTargetPaths;

				this.hooks.afterEmit.callAsync(compilation, (err) => {
					if (err) return callback(err);

					return callback(null);
				});
			};
			// a link is created first: a file below it is checked once it exists,
			// and a real path resolved before it is resolved again
			const links = assets.filter((asset) => asset.info.symlink);
			const files =
				links.length === 0
					? assets
					: assets.filter((asset) => !asset.info.symlink);
			/**
			 * Emits the assets that are no links.
			 * @returns {void}
			 */
			const emitRest = () => asyncLib.eachLimit(files, 15, emitAsset, finish);
			if (links.length === 0) return emitRest();
			// one at a time, shallowest first: a link below another is checked
			// once that one exists, with nothing resolved before it was created
			const fs = /** @type {OutputFileSystem} */ (this.outputFileSystem);
			/** @type {Map<Asset, number>} */
			const depths = new Map();
			for (const asset of links) {
				const targetPath = getTargetPath(fs, getTargetFile(asset.name));
				depths.set(asset, targetPath.split(PATH_SEPARATOR_REGEXP).length);
			}
			links.sort(
				(a, b) =>
					/** @type {number} */ (depths.get(a)) -
					/** @type {number} */ (depths.get(b))
			);
			asyncLib.eachLimit(
				links,
				1,
				(asset, callback) => {
					realOutsideResolver = undefined;
					emitAsset(asset, callback);
				},
				(err) => {
					if (err) return finish(err);
					realOutsideResolver = undefined;
					emitRest();
				}
			);
		};

		this.hooks.emit.callAsync(compilation, (err) => {
			if (err) return callback(err);
			outputPath = compilation.getPath(compilation.options.output.path, {});
			mkdirp(
				/** @type {OutputFileSystem} */ (this.outputFileSystem),
				outputPath,
				emitFiles
			);
		});
	}

	/**
	 * Gives the file an asset was written to the permissions and the times the
	 * asset carries. A symbolic link never carries either, as both follow it to
	 * its target.
	 * @private
	 * @param {string} targetPath absolute path of the file
	 * @param {AssetInfo} info info of the asset
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	_setAssetFileAttributes(targetPath, info, callback) {
		const { mode, timestamps } = info;
		if (mode === undefined && timestamps === undefined) return callback(null);
		const fs = /** @type {OutputFileSystem} */ (this.outputFileSystem);

		/**
		 * @param {(Error | null)=} err error of the step before
		 * @returns {void}
		 */
		const setTimestamps = (err) => {
			if (err) return callback(err);
			if (timestamps === undefined) return callback(null);
			if (!fs.utimes) {
				const AssetTimestampsNotSupportedError = require("./errors/AssetTimestampsNotSupportedError");

				return callback(new AssetTimestampsNotSupportedError(targetPath));
			}
			fs.utimes(
				targetPath,
				new Date(timestamps.atime),
				new Date(timestamps.mtime),
				(err = null) => callback(err)
			);
		};

		if (mode === undefined) return setTimestamps();
		if (!fs.chmod) {
			const AssetModeNotSupportedError = require("./errors/AssetModeNotSupportedError");

			return callback(new AssetModeNotSupportedError(targetPath));
		}
		fs.chmod(targetPath, mode, setTimestamps);
	}

	/**
	 * Creates an asset which is a symbolic link, replacing whatever else is at
	 * its path. An existing link already pointing there is left alone, so a watch
	 * rebuild does not touch it.
	 * @private
	 * @param {Compilation} compilation the compilation
	 * @param {object} asset the asset which is a link
	 * @param {string} asset.file the filename of the asset
	 * @param {Source} asset.source content of the asset, which is what the link points at
	 * @param {string} asset.outputPath absolute path the assets are emitted into
	 * @param {string} asset.targetPath absolute path the link is created at
	 * @param {AssetSymlink} symlink what the link points at
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	_emitSymlink(compilation, asset, symlink, callback) {
		const { file, source, outputPath, targetPath } = asset;
		const fs = /** @type {OutputFileSystem} */ (this.outputFileSystem);
		if (!fs.symlink) {
			const AssetSymlinkNotSupportedError = require("./errors/AssetSymlinkNotSupportedError");

			return callback(new AssetSymlinkNotSupportedError(file));
		}
		const { target, isDirectory } = symlink;

		const created = () => {
			compilation.emittedAssets.add(file);
			this.hooks.assetEmitted.callAsync(
				file,
				{
					content: Buffer.from(target, "utf8"),
					source,
					outputPath,
					compilation,
					targetPath
				},
				callback
			);
		};

		const create = () => {
			/** @type {NonNullable<OutputFileSystem["symlink"]>} */
			(fs.symlink)(target, targetPath, isDirectory ? "dir" : "file", (err) => {
				if (err) return callback(err);
				created();
			});
		};

		const replace = () => {
			if (!fs.unlink) return create();
			fs.unlink(targetPath, () => create());
		};

		if (!fs.readlink) return replace();
		fs.readlink(targetPath, (err, existingTarget) => {
			if (!err && existingTarget === target) return callback(null);
			replace();
		});
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	emitRecords(callback) {
		// a child's records live inside its parent's, which the parent writes
		const recordsOutputPath = !this.isChild() && this.options.recordsOutputPath;
		if (this.hooks.emitRecords.isUsed()) {
			if (recordsOutputPath) {
				asyncLib.parallel(
					[
						(/** @type {ErrorCallback} */ cb) =>
							this.hooks.emitRecords.callAsync(cb),
						this._emitRecords.bind(this)
					],
					(/** @type {Error | null | undefined} */ err) =>
						callback(/** @type {Error | null} */ (err))
				);
			} else {
				this.hooks.emitRecords.callAsync(callback);
			}
		} else if (recordsOutputPath) {
			this._emitRecords(callback);
		} else {
			callback(null);
		}
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	_emitRecords(callback) {
		const writeFile = () => {
			/** @type {OutputFileSystem} */
			(this.outputFileSystem).writeFile(
				/** @type {string} */ (this.options.recordsOutputPath),
				JSON.stringify(
					this.records,
					// the records file is JSON, so each value written is a JSON value
					(n, /** @type {JsonValue} */ value) => {
						if (
							typeof value === "object" &&
							value !== null &&
							!Array.isArray(value)
						) {
							const keys = Object.keys(value);
							if (!isSorted(keys)) {
								return sortObject(value, keys);
							}
						}
						return value;
					},
					2
				),
				callback
			);
		};

		const recordsOutputPathDirectory = dirname(
			/** @type {OutputFileSystem} */
			(this.outputFileSystem),
			/** @type {string} */
			(this.options.recordsOutputPath)
		);
		if (!recordsOutputPathDirectory) {
			return writeFile();
		}
		mkdirp(
			/** @type {OutputFileSystem} */ (this.outputFileSystem),
			recordsOutputPathDirectory,
			(err) => {
				if (err) return callback(err);
				writeFile();
			}
		);
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	readRecords(callback) {
		// a child gets its records from its parent's in `createChildCompiler`
		const recordsInputPath = !this.isChild() && this.options.recordsInputPath;
		if (this.hooks.readRecords.isUsed()) {
			if (recordsInputPath) {
				asyncLib.parallel(
					[
						(/** @type {ErrorCallback} */ cb) =>
							this.hooks.readRecords.callAsync(cb),
						this._readRecords.bind(this)
					],
					(/** @type {Error | null | undefined} */ err) =>
						callback(/** @type {Error | null} */ (err))
				);
			} else {
				if (!this.isChild()) this.records = {};
				this.hooks.readRecords.callAsync(callback);
			}
		} else if (recordsInputPath) {
			this._readRecords(callback);
		} else {
			if (!this.isChild()) this.records = {};
			callback(null);
		}
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the call finishes
	 * @returns {void}
	 */
	_readRecords(callback) {
		if (!this.options.recordsInputPath) {
			this.records = {};
			return callback(null);
		}
		/** @type {InputFileSystem} */
		(this.inputFileSystem).stat(this.options.recordsInputPath, (err) => {
			// It doesn't exist
			// We can ignore this.
			if (err) return callback(null);

			/** @type {InputFileSystem} */
			(this.inputFileSystem).readFile(
				/** @type {string} */
				(this.options.recordsInputPath),
				(err, content) => {
					if (err) return callback(err);

					try {
						this.records =
							/** @type {Records} */
							(parseJson(/** @type {Buffer} */ (content).toString("utf8")));
					} catch (parseErr) {
						return callback(
							new Error(
								`Cannot parse records: ${
									/** @type {Error} */ (parseErr).message
								}`
							)
						);
					}

					return callback(null);
				}
			);
		});
	}

	/**
	 * Creates a child compiler.
	 * @param {Compilation} compilation the compilation
	 * @param {string} compilerName the compiler's name
	 * @param {number} compilerIndex the compiler's index
	 * @param {Partial<OutputOptions>=} outputOptions the output options
	 * @param {Plugins=} plugins the plugins to apply
	 * @returns {Compiler} a child compiler
	 */
	createChildCompiler(
		compilation,
		compilerName,
		compilerIndex,
		outputOptions,
		plugins
	) {
		const childCompiler = new Compiler(this.context, {
			...this.options,
			output: {
				...this.options.output,
				...outputOptions
			}
		});
		childCompiler.name = compilerName;
		childCompiler.outputPath = this.outputPath;
		childCompiler.inputFileSystem = this.inputFileSystem;
		childCompiler.outputFileSystem = null;
		childCompiler.resolverFactory = this.resolverFactory;
		childCompiler.modifiedFiles = this.modifiedFiles;
		childCompiler.removedFiles = this.removedFiles;
		const { fileTimestamps, contextTimestamps } = getWatchTimeInfo(this);
		setWatchTimeInfo(childCompiler, fileTimestamps, contextTimestamps);
		childCompiler.fsStartTime = this.fsStartTime;
		childCompiler.cache = this.cache;
		childCompiler.compilerPath = `${this.compilerPath}${compilerName}|${compilerIndex}|`;
		childCompiler._backCompat = this._backCompat;

		const relativeCompilerName = makePathsRelative(
			this.context,
			compilerName,
			this.root
		);
		if (!this.records[relativeCompilerName]) {
			this.records[relativeCompilerName] = [];
		}
		if (this.records[relativeCompilerName][compilerIndex]) {
			childCompiler.records =
				/** @type {Records} */
				(this.records[relativeCompilerName][compilerIndex]);
		} else {
			/** @type {Records[]} */
			(this.records[relativeCompilerName]).push((childCompiler.records = {}));
		}

		childCompiler.parentCompilation = compilation;
		childCompiler.root = this.root;
		if (Array.isArray(plugins)) {
			for (const plugin of plugins) {
				if (typeof plugin === "function") {
					/** @type {WebpackPluginFunction} */
					(plugin).call(childCompiler, childCompiler);
				} else if (plugin) {
					plugin.apply(childCompiler);
				}
			}
		}
		for (const name in this.hooks) {
			if (
				![
					"make",
					"compile",
					"emit",
					"afterEmit",
					"invalid",
					"done",
					"thisCompilation"
				].includes(name) &&
				childCompiler.hooks[/** @type {keyof Compiler["hooks"]} */ (name)]
			) {
				childCompiler.hooks[
					/** @type {keyof Compiler["hooks"]} */
					(name)
				].taps = [
					...this.hooks[
						/** @type {keyof Compiler["hooks"]} */
						(name)
					].taps
				];
			}
		}

		compilation.hooks.childCompiler.call(
			childCompiler,
			compilerName,
			compilerIndex
		);

		return childCompiler;
	}

	isChild() {
		return Boolean(this.parentCompilation);
	}

	/**
	 * Creates a compilation.
	 * @param {CompilationParams} params the compilation parameters
	 * @returns {Compilation} compilation
	 */
	createCompilation(params) {
		this._cleanupLastCompilation();
		return (this._lastCompilation = new Compilation(this, params));
	}

	/**
	 * Returns the created compilation.
	 * @param {CompilationParams} params the compilation parameters
	 * @returns {Compilation} the created compilation
	 */
	newCompilation(params) {
		const compilation = this.createCompilation(params);
		compilation.name = this.name;
		compilation.records = this.records;
		this.hooks.thisCompilation.call(compilation, params);
		this.hooks.compilation.call(compilation, params);
		return compilation;
	}

	createNormalModuleFactory() {
		this._cleanupLastNormalModuleFactory();
		const normalModuleFactory = new NormalModuleFactory({
			context: this.options.context,
			fs: /** @type {InputFileSystem} */ (this.inputFileSystem),
			resolverFactory: this.resolverFactory,
			options: this.options.module,
			associatedObjectForCache: this.root
		});
		this._lastNormalModuleFactory = normalModuleFactory;
		this.hooks.normalModuleFactory.call(normalModuleFactory);
		return normalModuleFactory;
	}

	createContextModuleFactory() {
		const contextModuleFactory = new ContextModuleFactory(this.resolverFactory);
		this.hooks.contextModuleFactory.call(contextModuleFactory);
		return contextModuleFactory;
	}

	newCompilationParams() {
		const params = {
			normalModuleFactory: this.createNormalModuleFactory(),
			contextModuleFactory: this.createContextModuleFactory()
		};
		return params;
	}

	/**
	 * Processes the provided compilation.
	 * @param {Callback<Compilation>} callback signals when the compilation finishes
	 * @returns {void}
	 */
	compile(callback) {
		const params = this.newCompilationParams();
		this.hooks.beforeCompile.callAsync(params, (err) => {
			if (err) return callback(err);

			this.hooks.compile.call(params);

			const compilation = this.newCompilation(params);

			const logger = compilation.getLogger("webpack.Compiler");

			/**
			 * Replaces a compilation whose reused module graph can't match a fresh build with a fresh one.
			 * @returns {boolean} true, when a fresh compilation replaced it
			 */
			const restarted = () => {
				const incremental = compilation._incremental;
				if (incremental === undefined || !incremental.restart) return false;
				compilation._stopQueues();
				this.compile(callback);
				return true;
			};

			logger.time("make hook");
			/**
			 * @param {Error | null=} err error from the make hook
			 * @returns {void}
			 */
			const onMake = (err) => {
				logger.timeEnd("make hook");
				if (err) {
					// the build is abandoned: refuse what other entries still queue,
					// or it keeps building, and holds the compilation, after the callback
					compilation._stopQueues();
					return callback(err);
				}
				if (restarted()) return;

				logger.time("finish make hook");
				this.hooks.finishMake.callAsync(compilation, (err) => {
					logger.timeEnd("finish make hook");
					if (err) {
						if (compilation._incremental !== undefined) {
							compilation._incremental.releasePrevious();
						}
						return callback(err);
					}
					compilation._finishLazyMake((err) => {
						if (err) {
							// the build is abandoned, as when the make hook fails
							compilation._stopQueues();
							return callback(err);
						}
						if (compilation._incremental !== undefined) {
							compilation._incremental.finishMake();
							if (restarted()) return;
						}

						nextTick(() => {
							logger.time("finish compilation");
							compilation.finish((err) => {
								logger.timeEnd("finish compilation");
								if (err) return callback(err);

								logger.time("seal compilation");
								compilation.seal((err) => {
									logger.timeEnd("seal compilation");
									if (err) return callback(err);

									logger.time("afterCompile hook");
									this.hooks.afterCompile.callAsync(compilation, (err) => {
										logger.timeEnd("afterCompile hook");
										if (err) return callback(err);

										if (compilation._incremental !== undefined) {
											compilation._incremental.completeSeal();
										}
										return callback(null, compilation);
									});
								});
							});
						});
					});
				});
			};
			if (compilation._incremental !== undefined) {
				compilation._incremental.make(params.normalModuleFactory, onMake);
			} else {
				this.hooks.make.callAsync(compilation, onMake);
			}
		});
	}

	/**
	 * Returns the compiler's pool: threads with `experiments.threads`, otherwise calls run directly on the main thread, so callers keep one code path.
	 * @since 5.114.0
	 * @experimental
	 * @returns {WorkerPool} the pool
	 * @throws {Error} after `close()`
	 */
	getWorkerPool() {
		if (this.root !== this) return this.root.getWorkerPool();
		let farm = this._workerFarm;
		if (farm === undefined) {
			if (this._closed || this._closeCallbacks !== undefined) {
				throw new Error(
					"compiler.getWorkerPool() cannot create a pool after compiler.close()"
				);
			}
			farm = this._workerFarm = new (require("./worker/WorkerFarm"))(this);
		}
		const pool = farm.getPool();
		if (pool === undefined) {
			throw new Error(
				"compiler.getWorkerPool() cannot create a pool after compiler.close()"
			);
		}
		return pool;
	}

	/**
	 * Returns a worker bound to `workerPath`. The pool behind it is shared by the compiler and ended on close. Without `experiments.threads`, calls run directly on the main thread unless `options.numWorkers` asks for threads; without `worker_threads`, they always do.
	 * @since 5.113.0
	 * @experimental
	 * @template {Record<string, unknown>} [M=WorkerDefaultModule] exports of the worker module: any, only the ones a caller runs need to be functions
	 * @param {string | URL} workerPath absolute path or file URL of a CommonJS module
	 * @param {WorkerOptions=} options options
	 * @returns {Worker<M>} the worker
	 * @throws {Error} after `close()` when no worker was created before
	 */
	worker(workerPath, options) {
		if (this.root !== this) {
			return /** @type {Worker<M>} */ (this.root.worker(workerPath, options));
		}
		let farm = this._workerFarm;
		if (farm === undefined) {
			if (this._closed || this._closeCallbacks !== undefined) {
				throw new Error(
					"compiler.worker() cannot create a worker after compiler.close()"
				);
			}
			farm = this._workerFarm = new (require("./worker/WorkerFarm"))(this);
		}
		return /** @type {Worker<M>} */ (farm.getWorker(workerPath, options));
	}

	/**
	 * Processes the provided error callback.
	 * @param {ErrorCallback} callback signals when the compiler closes
	 * @returns {void}
	 */
	close(callback) {
		if (this.root === this && this._workerFarm !== undefined) {
			this._workerFarm.close();
		}
		if (this.watching) {
			// When there is still an active watching, close this first
			this.watching.close((_err) => {
				this.close(callback);
			});
			return;
		}
		if (this._closed) {
			callback(null);
			return;
		}
		if (this._closeCallbacks !== undefined) {
			this._closeCallbacks.push(callback);
			return;
		}
		/** @type {ErrorCallback[]} */
		const callbacks = [callback];
		this._closeCallbacks = callbacks;
		/**
		 * @param {Error | null | undefined} err error
		 * @returns {void}
		 */
		const done = (err) => {
			// a failed shutdown stays open, so the next close() retries it
			if (!err) this._closed = true;
			this._closeCallbacks = undefined;
			for (const closeCallback of callbacks) closeCallback(err || null);
		};
		const shutdown = () => {
			this.hooks.shutdown.callAsync((err) => {
				if (err) return done(err);
				// Defer a microtask so a close() made inside the run callback can't
				// release codeGenerationResults before afterDone fires on the same stack.
				const lastCompilation = this._lastCompilation;
				if (lastCompilation !== undefined) {
					Promise.resolve().then(() => {
						this._releaseUnusedCompilationData(lastCompilation);
						lastCompilation._releaseRememberedCodeGenerations();
					});
				}
				this._lastCompilation = undefined;
				this._lastNormalModuleFactory = undefined;
				this.cache.shutdown((err) => {
					// WHY: no next build cleans it up, and a module the unsafe cache keeps
					// would keep the compilation through its parser and graphs; the
					// persistent cache serializes these modules until it has shut down.
					if (lastCompilation !== undefined) {
						Promise.resolve().then(() => {
							if (!this.running) this._detachClosedCompilation(lastCompilation);
						});
					}
					done(err);
				});
			});
		};
		if (this.root === this && this._workerFarm !== undefined) {
			this._workerFarm.end().then(shutdown, shutdown);
			return;
		}
		shutdown();
	}

	/**
	 * Validates a value against a schema, skipping the schema when the precompiled check passes
	 * @template {ValidatedValue} T
	 * @param {Schema | (() => Schema)} schema schema, or a function returning it so a valid value never reads it
	 * @param {T} value value
	 * @param {(ValidationErrorConfiguration | PrecompiledCheck<T>)=} options name and data path of the errors, read from a schema titled `"<name> <baseDataPath>"` when not given; the check can take its place
	 * @param {PrecompiledCheck<T>=} check check precompiled from the schema with `schema-utils precompile`
	 * @returns {void}
	 */
	validate(schema, value, options, check) {
		// Avoid validation at all when disabled
		if (this.options.validate === false) {
			return;
		}

		getValidateSchema()(schema, value, options, check);
	}
}

module.exports = Compiler;
