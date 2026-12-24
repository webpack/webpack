/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const fs = require("fs");
const NativeModule = require("module");
const querystring = require("querystring");
const { types } = require("util");
const { serialize } = require("v8");
const { toError } = require("../errors/ErrorHelpers");
const WorkerJobCloneError = require("../errors/WorkerJobCloneError");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const createHash = require("../util/createHash");
const getSymbolDescription = require("../util/getSymbolDescription");
const { absolutify, contextify, parseResource } = require("../util/identifier");
const memoize = require("../util/memoize");
const parseJson = require("../util/parseJson");
const DeferredTransferResult = require("../worker/DeferredTransferResult");
const {
	asCloneable,
	cloneValue,
	decodeError,
	encodeError
} = require("../worker/protocol");
const { LOADER_STATE, LOADER_TIMING, runLoaders } = require("./LoaderRunner");

// Threads load this module to run loaders, so what only the main thread uses
// loads on first use
const getNormalModule = memoize(() => require("../module/NormalModule"));
const getUnhandledSchemeError = memoize(() =>
	require("../errors/UnhandledSchemeError")
);
const getWorkerPool = memoize(() => require("../worker/WorkerPool"));

// Structured clone ignores properties that shadow a view's native backing store.
const getTypedArrayBuffer =
	/** @type {(this: Uint8Array) => ArrayBufferLike} */ (
		/** @type {PropertyDescriptor} */ (
			Object.getOwnPropertyDescriptor(
				Object.getPrototypeOf(Uint8Array.prototype),
				"buffer"
			)
		).get
	);

/** @import { ImportModuleOptions } from "./LoaderPlugin.js" */
/** @import NormalModule, { AnyLoaderContext, LoaderItem, LoaderJobArgs } from "../module/NormalModule.js" */
/** @import { LoaderResultArgs } from "./LoaderRunner.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { CloneableObject, CloneableValue, EncodedError, RpcContext as LoaderContext } from "../worker/protocol.js" */
/** @import { RpcHandler } from "../worker/WorkerPool.js" */
/** @import { Logger, LogTypeEnum } from "../logging/Logger.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { ResolveOptionsWithDependencyType, ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import { RemoteOp, RemoteReply, RemoteValue } from "./remoteObjects.js" */
/** @import { Environment, HashFunction, RuleSetLoaderOptions, RuleSetRule, RuleSetUseItem } from "../../declarations/WebpackOptions.js" */
/** @import Compilation from "../Compilation.js" */
/** @import { PrecompiledCheck, ValidatedValue } from "../util/validateSchema.js" */
/** @typedef {WorkerLoaderResult & { sourceTransferred?: boolean }} TransferredLoaderResult */
/** @typedef {Exclude<RuleSetLoaderOptions, string>} LoaderOptions */
/** @import { Schema, ValidationErrorConfiguration } from "schema-utils" */
/** @import Hash from "../util/Hash.js" */
/** @typedef {typeof import("module") & { _nodeModulePaths: (context: string) => string[], new (id: string, parent: WorkerLoaderContext): NodeModuleInstance }} NodeModuleConstructor */
/** @typedef {import("module") & { paths: string[], filename: string, _compile: (code: string, filename: string) => void }} NodeModuleInstance */

/** @type {WeakMap<Compiler, Set<string>>} */
const mainThreadLoadersByCompiler = new WeakMap();

/** @type {WeakMap<Compiler, Set<string>>} */
const internalApiLoadersByCompiler = new WeakMap();

/** @type {WeakMap<Compiler, Set<string>>} */
const validatedOptionsByCompiler = new WeakMap();

/** At most this many loader schemas and options are remembered as valid */
const MAX_VALIDATED_OPTIONS = 64;

/**
 * Loader schemas and options a thread found valid, by root compiler, so later
 * threads skip compiling the schema again.
 * @param {Compiler} compiler the root compiler
 * @returns {Set<string>} keys from the threads
 */
const getValidatedOptions = (compiler) => {
	let keys = validatedOptionsByCompiler.get(compiler);
	if (keys === undefined) {
		keys = new Set();
		validatedOptionsByCompiler.set(compiler, keys);
	}
	return keys;
};

/**
 * Loaders already told about using webpack internals in a thread, by root
 * compiler, so the log says it once per loader.
 * @param {Compiler} compiler the root compiler
 * @returns {Set<string>} the loaders
 */
const getInternalApiLoaders = (compiler) => {
	let loaders = internalApiLoadersByCompiler.get(compiler);
	if (loaders === undefined) {
		loaders = new Set();
		internalApiLoadersByCompiler.set(compiler, loaders);
	}
	return loaders;
};

/**
 * Loaders that used their webpack objects in a way a thread cannot, by root
 * compiler, so the modules that use them build on the main thread from then on.
 * @param {Compiler} compiler the root compiler
 * @returns {Set<string>} the loaders
 */
const getMainThreadLoaders = (compiler) => {
	let loaders = mainThreadLoadersByCompiler.get(compiler);
	if (loaders === undefined) {
		loaders = new Set();
		mainThreadLoadersByCompiler.set(compiler, loaders);
	}
	return loaders;
};
/**
 * Module builds a loader job started through `loadModule` or `importModule`
 * and still waits on, by compilation: they build on the main thread, so the
 * pool never waits on its own capacity.
 * @type {WeakMap<Compilation, number>}
 */
const nestedBuilds = new WeakMap();

/**
 * @param {Compilation} compilation the compilation
 * @param {number} delta 1 when a nested build starts, -1 when it ends
 * @returns {void}
 */
const countNested = (compilation, delta) => {
	nestedBuilds.set(compilation, (nestedBuilds.get(compilation) || 0) + delta);
};

/**
 * The errors a clone keeps the class of; it turns any other one into an `Error`,
 * and keeps only an error's message and stack for certain.
 */
const CLONED_ERROR_NAMES = new Set([
	"Error",
	"EvalError",
	"RangeError",
	"ReferenceError",
	"SyntaxError",
	"TypeError",
	"URIError"
]);

/**
 * The built-ins a clone copies whole, by constructor name; a `Buffer` is not one.
 */
const CLONED_LEAF_NAMES = new Set([
	"Date",
	"ArrayBuffer",
	"SharedArrayBuffer",
	"DataView",
	"Int8Array",
	"Uint8Array",
	"Uint8ClampedArray",
	"Int16Array",
	"Uint16Array",
	"Int32Array",
	"Uint32Array",
	"Float32Array",
	"Float64Array",
	"BigInt64Array",
	"BigUint64Array",
	"Boolean",
	"Number",
	"String",
	"BigInt"
]);

/**
 * Whether a structured clone gives the thread the same value: a clone gives every
 * object its built-in prototype and drops what it doesn't copy.
 * @param {RemoteValue} value a module's exports
 * @param {Set<RemoteValue>=} seen objects already checked, as a clone keeps cycles
 * @returns {boolean} whether the clone keeps the value as it is
 */
const isClonedAsIs = (value, seen = new Set()) => {
	if (typeof value !== "object" || value === null || seen.has(value)) {
		return true;
	}
	seen.add(value);
	// Brand checks and names, not `instanceof`: exports come from another realm
	const prototype = Object.getPrototypeOf(value);
	const name =
		prototype !== null && typeof prototype.constructor === "function"
			? prototype.constructor.name
			: undefined;
	if (types.isNativeError(value)) {
		return (
			CLONED_ERROR_NAMES.has(name) &&
			Object.getOwnPropertyNames(value).every(
				(key) => key === "message" || key === "stack"
			)
		);
	}
	if (types.isRegExp(value)) {
		return name === "RegExp" && value.lastIndex === 0;
	}
	if (types.isMap(value)) {
		if (name !== "Map") return false;
		for (const [key, item] of /** @type {Map<RemoteValue, RemoteValue>} */ (
			value
		)) {
			if (!isClonedAsIs(key, seen) || !isClonedAsIs(item, seen)) return false;
		}
		return true;
	}
	if (types.isSet(value)) {
		if (name !== "Set") return false;
		for (const item of /** @type {Set<RemoteValue>} */ (value)) {
			if (!isClonedAsIs(item, seen)) return false;
		}
		return true;
	}
	if (
		Array.isArray(value)
			? name !== "Array"
			: name !== "Object" || Object.getPrototypeOf(prototype) !== null
	) {
		return CLONED_LEAF_NAMES.has(name);
	}
	// Reads getters as the clone does: an ES module's exports are getters
	for (const key of Object.keys(value)) {
		if (
			!isClonedAsIs(
				/** @type {Record<string, RemoteValue>} */ (value)[key],
				seen
			)
		) {
			return false;
		}
	}
	return true;
};

const getModuleWarning = memoize(() => require("../errors/ModuleWarning"));
const getUnsupportedLoaderThreadApiError = memoize(() =>
	require("../errors/UnsupportedLoaderThreadApiError")
);
/**
 * The remote-object subsystem, for the main thread to answer a thread's
 * operations on the job's real objects. Most threads builds never touch it:
 * their loaders stay off webpack's internals, so the module loads only when
 * the first one does.
 */
const getRemoteObjects = memoize(() => require("./remoteObjects"));

const getLoggerModule = memoize(() => require("../logging/Logger"));
// Uncached: the main thread purges its own cache on watch changes, never this one
const getThreadFileSystem = memoize(() => {
	const { CachedInputFileSystem } = require("enhanced-resolve");

	return new CachedInputFileSystem(require("graceful-fs"), 0);
});
const getValidatedLoaderOptions = memoize(() =>
	require("./validatedLoaderOptions")
);

/**
 * Resolves for a thread. The dependencies the resolver records go back with the
 * reply, failed lookups included, so the thread's loader context owns them:
 * `getDependencies()` sees them and `clearDependencies()` drops them.
 * @param {ResolverWithOptions} resolver the resolver
 * @param {string} context the directory to resolve from
 * @param {string} request the request
 * @returns {Promise<ResolveReply>} the reply
 */
const resolveForThread = (resolver, context, request) => {
	/** @type {string[]} */
	const fileDependencies = [];
	/** @type {string[]} */
	const contextDependencies = [];
	/** @type {string[]} */
	const missingDependencies = [];
	return new Promise((resolve) => {
		resolver.resolve(
			{},
			context,
			request,
			{
				fileDependencies: { add: (file) => fileDependencies.push(file) },
				contextDependencies: {
					add: (directory) => contextDependencies.push(directory)
				},
				missingDependencies: {
					add: (file) => missingDependencies.push(file)
				}
			},
			(err, result) => {
				resolve([
					err ? encodeError(toError(err)) : null,
					err || result === undefined ? null : result,
					fileDependencies,
					contextDependencies,
					missingDependencies
				]);
			}
		);
	});
};

/**
 * Whether a value copies to a thread as it is: primitives, and arrays and
 * plain objects of them. Anything else a plugin put on the loader context
 * stays on the main thread.
 * @param {RemoteValue} value a value a plugin put on the loader context
 * @param {Set<RemoteValue>} seen what this check already entered
 * @returns {boolean} true when the thread can have a copy
 */
const isPlainData = (value, seen = new Set()) => {
	if (value === null) return true;
	if (typeof value === "symbol" || typeof value === "function") return false;
	if (typeof value !== "object") return true;
	if (seen.has(value)) return false;
	const proto = Object.getPrototypeOf(value);
	if (!Array.isArray(value) && proto !== Object.prototype && proto !== null) {
		return false;
	}
	seen.add(value);
	for (const key of Reflect.ownKeys(value)) {
		if (
			typeof key === "symbol" ||
			!isPlainData(Reflect.get(value, key), seen)
		) {
			return false;
		}
	}
	return true;
};

/**
 * Sorts the main-thread loader context's keys for a thread, whose own context
 * lacks some of them: what plugins add, and whatever webpack adds later. Plain
 * data goes as a copy; for the rest the thread reads the main-thread context,
 * like `this._module`. Accessors are the loader runner's state, which the
 * thread's runner keeps itself.
 * @param {AnyLoaderContext} loaderContext the main-thread loader context
 * @returns {ContextKeysData} what the thread needs
 */
const describeContextKeys = (loaderContext) => {
	/** @type {CloneableObject} */
	const values = {};
	/** @type {string[]} */
	const names = [];
	/** @type {string[]} */
	const symbols = [];
	for (const key of Reflect.ownKeys(loaderContext)) {
		// The main thread's own runner's: the thread's runner keeps its own
		if (key === LOADER_STATE || key === LOADER_TIMING) continue;
		const descriptor = Reflect.getOwnPropertyDescriptor(loaderContext, key);
		if (descriptor === undefined || descriptor.get !== undefined) continue;
		if (typeof key === "symbol") {
			const description = getSymbolDescription(key);
			if (description !== undefined) symbols.push(description);
			continue;
		}
		/** @type {RemoteValue} */
		const value = descriptor.value;
		if (isPlainData(value)) {
			values[key] = asCloneable(value);
		} else {
			names.push(key);
		}
	}
	return { values, names, symbols };
};

/**
 * Runs the module's loader chain on a worker thread, or reports that the
 * caller must run it locally.
 * @param {NormalModule} module the module being built
 * @param {LoaderJobArgs} args the context `_doBuild` holds
 * @returns {boolean} true when the job was dispatched or will finish asynchronously; false when the chain must run locally
 */
const runLoaderJobInThread = (module, args) => {
	const {
		compilation,
		options,
		fs,
		hooks,
		loaderContext,
		resolver,
		finishLoaders
	} = args;

	const pool = compilation.compiler.getWorkerPool();
	if (
		pool.options.max === 0 ||
		!getWorkerPool().isThreadingAvailable() ||
		(nestedBuilds.get(compilation) || 0) > 0 ||
		getScheme(module.resource)
	) {
		return false;
	}
	if (module.loaders.some((loader) => loader.sourceTest !== undefined)) {
		return false;
	}
	const mainThreadLoaders = getMainThreadLoaders(compilation.compiler.root);
	if (module.loaders.some((loader) => mainThreadLoaders.has(loader.loader))) {
		return false;
	}

	const { CachedInputFileSystem } = require("enhanced-resolve");

	// An exact prototype, not `instanceof`: a subclass may override reads and
	// would silently be bypassed by the worker's own fs.
	if (
		Object.getPrototypeOf(fs) !== CachedInputFileSystem.prototype ||
		/** @type {{ fileSystem?: typeof import("graceful-fs") }} */ (fs)
			.fileSystem !== require("graceful-fs")
	) {
		return false;
	}
	// A hook may replace the context's file system after the check above. A
	// thread cannot use that object, so the chain must stay on the main thread.
	if (loaderContext.fs !== fs) {
		return false;
	}
	const resourceHook = hooks.readResource.for(getScheme(module.resource));
	// An interceptor observes or wraps the read; a thread bypasses it.
	if (
		resourceHook.interceptors.length > 0 ||
		resourceHook.taps.some((tap) => tap.name !== "FileUriPlugin")
	) {
		return false;
	}
	/** @type {Map<string, Logger>} */
	const loggers = new Map();
	// Created on the first access: most loaders never touch these objects
	/** @type {((op: RemoteOp) => RemoteReply) | undefined} */
	let remote;
	/**
	 * @template T
	 * @param {number} index loader index
	 * @param {() => T} fn call to attribute
	 * @returns {T} the call's result
	 */
	const withLoaderIndex = (index, fn) => {
		const previous = loaderContext.loaderIndex;
		loaderContext.loaderIndex = index;
		try {
			return fn();
		} finally {
			loaderContext.loaderIndex = previous;
		}
	};
	/**
	 * Writes what the loaders of the attempt that finished logged, as the main-thread loaders would have.
	 * @param {LoaderLogEntry[] | undefined} logs the thread's log entries, in order
	 * @returns {Error | undefined} what a `log` hook threw, which stops the replay as it would stop the loader
	 */
	const addLogs = (logs) => {
		if (logs === undefined) return;
		try {
			for (const [name, type, args, index] of logs) {
				const key = `${index}|${name}`;
				let logger = loggers.get(key);
				if (logger === undefined) {
					logger = withLoaderIndex(index, () => loaderContext.getLogger(name));
					loggers.set(key, logger);
				}
				getLoggerModule().writeLogEntry(logger, type, args);
			}
		} catch (error) {
			return toError(error);
		}
	};
	/**
	 * Adds the warnings and errors the attempt that finished emitted, as the main-thread loaders would have.
	 * @param {LoaderDiagnostic[] | undefined} diagnostics what the thread's loaders emitted
	 * @returns {void}
	 */
	const addDiagnostics = (diagnostics) => {
		if (diagnostics === undefined) return;
		for (const [kind, encoded, index] of diagnostics) {
			const error = decodeError(encoded);
			if (index === undefined) {
				// Only the source-map warning has no loader; the main thread adds
				// it module-level too, so keep the same attribution here.
				module.addWarning(new (getModuleWarning())(error));
			} else if (kind === "warning") {
				withLoaderIndex(index, () => loaderContext.emitWarning(error));
			} else {
				withLoaderIndex(index, () => loaderContext.emitError(error));
			}
		}
	};
	/**
	 * The thread's calls; each answers with what the thread-side context expects: resolved paths, sources, built module data.
	 * @type {RpcHandler}
	 */
	const handle = (method, args) => {
		switch (method) {
			case "internalApi": {
				const loader = module.loaders[/** @type {number} */ (args[1])];
				const name = loader ? loader.loader : "A loader";
				const noticed = getInternalApiLoaders(compilation.compiler.root);
				if (!noticed.has(name)) {
					noticed.add(name);
					compilation.compiler
						.getInfrastructureLogger("webpack.LoaderThreads")
						.info(
							`${name} uses webpack internals in a loader thread (\`this.${
								/** @type {string} */ (args[0])
							}\`). The build works: each access is a synchronous call to the main thread. But internals can be a problem for multi-threading, slowing the build or sending modules back to the main thread, so consider reporting it to the loader's authors, or set \`threads: false\` on its rule.`
						);
				}
				return undefined;
			}
			case "remote":
				if (remote === undefined) {
					remote = getRemoteObjects().createRemoteServer({
						module,
						compilation,
						compiler: compilation.compiler,
						loaderContext
					});
				}
				return remote(/** @type {RemoteOp} */ (args[0]));
			case "resolve":
				return resolveForThread(
					resolver,
					/** @type {string} */ (args[0]),
					/** @type {string} */ (args[1])
				);
			case "getResolve":
				return resolveForThread(
					args[0]
						? resolver.withOptions(
								/** @type {ResolveOptionsWithDependencyType} */ (args[0])
							)
						: resolver,
					/** @type {string} */ (args[1]),
					/** @type {string} */ (args[2])
				);
			case "loadModule":
				return new Promise((resolve, reject) => {
					countNested(compilation, 1);
					try {
						loaderContext.loadModule(
							/** @type {string} */ (args[0]),
							(
								/** @type {Error | null} */ err,
								/** @type {string | Buffer | undefined} */ source,
								/** @type {RawSourceMap | null | undefined} */ sourceMap
							) => {
								countNested(compilation, -1);
								if (err) reject(err);
								else resolve([source, sourceMap]);
							}
						);
					} catch (error) {
						countNested(compilation, -1);
						reject(error);
					}
				});
			case "importModule":
				countNested(compilation, 1);
				return new Promise((resolve, reject) => {
					try {
						loaderContext.importModule(
							/** @type {string} */ (args[0]),
							/** @type {ImportModuleOptions | undefined} */ (args[1]),
							(err, result) => {
								countNested(compilation, -1);
								if (err) {
									reject(err);
									return;
								}
								let clonedAsIs = false;
								try {
									clonedAsIs = isClonedAsIs(result);
								} catch (_err) {
									// A getter that throws runs again on the main thread
								}
								if (clonedAsIs) {
									resolve(result);
								} else {
									// The thread falls back, as for exports a clone refuses
									reject(
										new WorkerJobCloneError(
											"The exports of the imported module would change in a clone"
										)
									);
								}
							}
						);
					} catch (error) {
						countNested(compilation, -1);
						reject(error);
					}
				});
			case "readResource": {
				const resourcePath = /** @type {string} */ (args[0]);
				const scheme = getScheme(resourcePath);
				const resourceContext = /** @type {AnyLoaderContext} */ ({
					addDependency: (dependency) => {
						loaderContext.addDependency(dependency);
					},
					fs: loaderContext.fs,
					_module: undefined,
					resourcePath,
					resource: resourcePath
				});
				return new Promise((resolve, reject) => {
					hooks.readResource
						.for(scheme)
						.callAsync(resourceContext, (err, result) => {
							if (err) {
								reject(err);
							} else if (typeof result !== "string" && !result) {
								reject(
									new (getUnhandledSchemeError())(
										/** @type {string} */ (scheme),
										resourcePath
									)
								);
							} else {
								resolve(result);
							}
						});
				});
			}
			case "isValidatedOptions":
				return getValidatedOptions(compilation.compiler.root).has(
					/** @type {string} */ (args[0])
				);
			case "validatedOptions": {
				const keys = getValidatedOptions(compilation.compiler.root);
				if (keys.size < MAX_VALIDATED_OPTIONS) {
					keys.add(/** @type {string} */ (args[0]));
				}
				return undefined;
			}
		}
		throw new Error(`Unknown loader worker call: ${method}`);
	};
	const resource = parseResource(module.resource);
	const data = {
		resource: module.resource,
		resourcePath: resource.path,
		resourceQuery: resource.query,
		resourceFragment: resource.fragment,
		context: module.context,
		loaders: module.loaders,
		sourceMap: loaderContext.sourceMap,
		extractSourceMap: module.extractSourceMap,
		useSourceMap: module.useSourceMap,
		useSimpleSourceMap: module.useSimpleSourceMap,
		validate: options.validate,
		loader: options.loader,
		contextKeys: describeContextKeys(loaderContext),
		mode: loaderContext.mode,
		target: loaderContext.target,
		minimize: /** @type {{ minimize?: boolean }} */ (loaderContext).minimize,
		rootContext: options.context,
		environment: loaderContext.environment,
		hot: loaderContext.hot,
		compilation: {
			outputOptions: {
				hashFunction: compilation.options.output.hashFunction,
				hashDigest: compilation.options.output.hashDigest,
				hashDigestLength: compilation.options.output.hashDigestLength,
				hashSalt: compilation.options.output.hashSalt,
				uniqueName: compilation.options.output.uniqueName
			},
			options: { devtool: options.devtool },
			hash: compilation.hash,
			fullHash: compilation.fullHash
		}
	};
	// Plain data; `sourceTest` chains never get here, and a value that still fails to clone falls back below
	const job = asCloneable(data);
	pool
		.runJob(__filename, "runLoaders", [job], {
			rpc: handle,
			// threads that loaded these loaders take the job first
			affinity: module.loaders.map((item) => item.loader),
			onFallback: (error) => {
				compilation.compiler
					.getInfrastructureLogger("webpack.LoaderThreads")
					.error(
						`${error.message}; the loaders of ${module.resource} ran on the main thread instead`
					);
			}
		})
		.then(
			(result) => {
				const workerResult = /** @type {TransferredLoaderResult} */ (result);
				const loaderResult = Array.isArray(workerResult.result)
					? /** @type {LoaderResultArgs} */ (
							/** @type {(string | Uint8Array)[]} */ (workerResult.result).map(
								(value, index) =>
									value instanceof Uint8Array && !Buffer.isBuffer(value)
										? index === 0 && workerResult.sourceTransferred
											? Buffer.from(
													value.buffer,
													value.byteOffset,
													value.byteLength
												)
											: Buffer.from(value)
										: value
							)
						)
					: workerResult.result;
				const logError = addLogs(workerResult.logs);
				addDiagnostics(workerResult.diagnostics);
				if (logError !== undefined) {
					finishLoaders(logError, null);
					return;
				}
				finishLoaders(null, {
					result: loaderResult,
					cacheable: workerResult.cacheable,
					fileDependencies: workerResult.fileDependencies,
					contextDependencies: workerResult.contextDependencies,
					missingDependencies: workerResult.missingDependencies,
					buildDependencies: workerResult.buildDependencies,
					notCacheableReasons: workerResult.notCacheableReasons || []
				});
			},
			/**
			 * @template T
			 * @param {T} error what it rejected with
			 */
			(error) => {
				if (error instanceof WorkerJobCloneError) {
					args.runLocal(module, args);
					return;
				}
				const unsupported =
					/** @type {Error & { loaderThreadUnsupported?: boolean, loader?: string }} */ (
						error
					);
				if (unsupported && unsupported.loaderThreadUnsupported) {
					// The loader used its webpack objects in a way that cannot cross
					// threads: build this module on the main thread, and every later
					// one that uses the loader.
					const loader =
						unsupported.loader ||
						module.loaders.map((item) => item.loader).join("!");
					if (!mainThreadLoaders.has(loader)) {
						mainThreadLoaders.add(loader);
						compilation.compiler
							.getInfrastructureLogger("webpack.LoaderThreads")
							.warn(
								`${loader} runs on the main thread: ${unsupported.message}. Set \`threads: false\` on its rule to skip the attempt.`
							);
					}
					args.runLocal(module, args);
					return;
				}
				const failed =
					/** @type {Error & { diagnostics?: LoaderDiagnostic[], logs?: LoaderLogEntry[] }} */ (
						error
					);
				// The job's own error is the one to report
				addLogs(failed.logs);
				addDiagnostics(failed.diagnostics);
				finishLoaders(toError(error), null);
			}
		);
	return true;
};

const PLUGIN_NAME = "LoaderThreadsPlugin";

/**
 * Loaders the rules name, at most this many, are loaded into the first
 * thread while the main thread resolves the entries.
 */
const MAX_PRELOADED_LOADERS = 8;

/**
 * Collects the loader requests of rules that may run in a thread.
 * @param {(RuleSetRule | false | "" | 0 | "..." | null | undefined)[]} rules the rules
 * @param {Set<string>} loaders the loader requests found so far
 * @returns {Set<string>} the same set
 */
const collectLoaders = (rules, loaders) => {
	/**
	 * @param {RuleSetUseItem | false | "" | 0 | null | undefined} item a `use` item
	 * @returns {void}
	 */
	const add = (item) => {
		if (typeof item === "string") {
			loaders.add(item.split("?", 1)[0]);
		} else if (item && typeof item === "object" && item.loader) {
			loaders.add(item.loader.split("?", 1)[0]);
		}
	};
	for (const rule of rules) {
		if (!rule || typeof rule !== "object" || rule.threads === false) continue;
		if (typeof rule.loader === "string") add(rule.loader);
		const use = rule.use;
		if (Array.isArray(use)) {
			for (const item of use) add(item);
		} else if (typeof use !== "function") {
			add(use);
		}
		if (rule.rules) collectLoaders(rule.rules, loaders);
		if (rule.oneOf) collectLoaders(rule.oneOf, loaders);
	}
	return loaders;
};

/**
 * Whether a rule, or one nested in it, opts its modules into threads.
 * @param {(RuleSetRule | false | "" | 0 | "..." | null | undefined)[]} rules the rules
 * @returns {boolean} whether any rule sets `threads: true`
 */
const hasThreadedRule = (rules) => {
	for (const rule of rules) {
		if (!rule || typeof rule !== "object") continue;
		if (rule.threads === true) return true;
		if (rule.rules && hasThreadedRule(rule.rules)) return true;
		if (rule.oneOf && hasThreadedRule(rule.oneOf)) return true;
	}
	return false;
};

/**
 * Starts one thread and loads the loader worker and the loaders the rules
 * name into it; more threads only start when the loader jobs pay for them.
 * @param {Compiler} compiler the compiler
 * @param {(RuleSetRule | false | "" | 0 | "..." | null | undefined)[]} rules the module rules
 * @returns {void}
 */
const warmThread = (compiler, rules) => {
	const pool = compiler.getWorkerPool();
	if (pool.options.max === 0 || pool.ending || pool.stats.workers > 0) {
		return;
	}
	pool.warmup([__filename], 1).catch(() => {
		// The first loader job reports what fails to start
	});
	// The loaders the rules name, found as `resolveLoader` finds them
	const resolver = compiler.resolverFactory.get("loader");
	const requests = [...collectLoaders(rules, new Set())].slice(
		0,
		MAX_PRELOADED_LOADERS
	);
	for (const request of requests) {
		resolver.resolve({}, compiler.context, request, {}, (err, resolved) => {
			if (err || typeof resolved !== "string" || pool.ending) return;
			pool.warmup([resolved], 1).catch(() => {
				// A loader that fails to load fails its job later, with a proper error
			});
		});
	}
};

// --- The loader runner on a thread: `LoaderThreadsPlugin.runLoaders` ---

/**
 * A main-thread resolve: the error or the result, then the file, context and missing dependencies it recorded.
 * @typedef {[error: EncodedError | null, result: string | false | null, fileDependencies: string[], contextDependencies: string[], missingDependencies: string[]]} ResolveReply
 */

/**
 * @typedef {object} WorkerLoaderContext
 * @property {number} version
 * @property {(schema?: Schema, configuration?: ValidationErrorConfiguration, check?: PrecompiledCheck<ValidatedValue>) => LoaderOptions} getOptions
 * @property {(warning: Error | string) => void} emitWarning
 * @property {(error: Error | string) => void} emitError
 * @property {(name?: string) => import("../logging/Logger").Logger} getLogger
 * @property {(context: string, request: string, callback: (error: Error | null, result?: string) => void) => void} resolve
 * @property {(options?: import("../../declarations/WebpackOptions").ResolveOptions) => (context: string, request: string, callback?: (error: Error | null, result?: string) => void) => Promise<string> | void} getResolve
 * @property {(request: string, callback: (error: Error | null, source?: string | Buffer, sourceMap?: string | RawSourceMap | null) => void) => void} loadModule
 * @property {(request: string, options: ImportModuleOptions | undefined, callback?: (error: Error | null | undefined, result?: CloneableValue) => void) => Promise<CloneableValue> | void} importModule
 * @property {(code: string, filename: string) => NodeModuleInstance["exports"]} exec
 * @property {(filename: string) => void} addBuildDependency
 * @property {import("enhanced-resolve").CachedInputFileSystem} fs
 * @property {{ context: string }} options
 * @property {{ absolutify: (context: string, request: string) => string, contextify: (context: string, request: string) => string, createHash: (type?: HashFunction) => Hash }} utils
 * @property {true} webpack
 * @property {string=} mode
 * @property {boolean} sourceMap
 * @property {string=} target
 * @property {boolean=} minimize
 * @property {string} resourceQuery
 * @property {string} resourceFragment
 * @property {string} resourcePath
 * @property {Environment=} environment
 * @property {string} rootContext
 * @property {boolean=} hot
 * @property {string} context
 * @property {HashFunction} hashFunction
 * @property {string=} hashDigest
 * @property {number=} hashDigestLength
 * @property {string=} hashSalt
 * @property {Compilation} _compilation the main thread's compilation, through a synchronous proxy
 * @property {Compiler} _compiler the main thread's compiler, through a synchronous proxy
 * @property {NormalModule} _module the main thread's module, through a synchronous proxy
 * @property {AnyLoaderContext["emitFile"]} emitFile
 * @property {(file: string) => void} addDependency set by the loader runner
 * @property {(directory: string) => void} addContextDependency set by the loader runner
 * @property {(file: string) => void} addMissingDependency set by the loader runner
 * @property {LoaderItem[]} loaders
 * @property {number} loaderIndex
 */

/**
 * @typedef {object} WorkerOutputOptions
 * @property {HashFunction} hashFunction
 * @property {string=} hashDigest
 * @property {number=} hashDigestLength
 * @property {string=} hashSalt
 * @property {string=} uniqueName
 */

/**
 * @typedef {object} WorkerCompilation
 * @property {WorkerOutputOptions} outputOptions
 * @property {{ devtool?: string | false }} options
 * @property {string=} hash
 * @property {string=} fullHash
 */

/**
 * @typedef {object} WorkerLoaderResult
 * @property {LoaderResultArgs | undefined} result
 * @property {boolean} cacheable
 * @property {string[]} notCacheableReasons
 * @property {string[]} fileDependencies
 * @property {string[]} contextDependencies
 * @property {string[]} missingDependencies
 * @property {string[]} buildDependencies
 * @property {LoaderDiagnostic[]} diagnostics
 * @property {LoaderLogEntry[]} logs
 * @property {number=} loaderIndex
 */

/**
 * A warning or error a thread's loaders emitted, sent with the job's outcome so an attempt that falls back leaves none.
 * @typedef {[kind: "warning" | "error", error: EncodedError, loaderIndex: number | undefined]} LoaderDiagnostic
 */

/**
 * A log entry a thread's loaders wrote, sent with the job's outcome like a {@link LoaderDiagnostic}.
 * @typedef {[name: string, type: LogTypeEnum, args: CloneableValue[] | undefined, loaderIndex: number]} LoaderLogEntry
 */

/**
 * Gives the thread's loader context what the main-thread one has and it
 * lacks: a plugin's API, or a key webpack adds later. Plain data comes as
 * copies; anything else (functions, objects, symbol keys) is read through
 * the main-thread context, like `this._module`: a prototype answers keys
 * the thread's context does not have, so its own reads stay local.
 * @param {WorkerLoaderContext} loaderContext the thread's loader context
 * @param {ContextKeysData} keys what the main-thread context has
 * @param {AnyLoaderContext} mainContext a proxy for the main-thread context
 * @returns {void}
 */
const addContextKeys = (loaderContext, keys, mainContext) => {
	for (const key of Object.keys(keys.values)) {
		if (!Object.prototype.hasOwnProperty.call(loaderContext, key)) {
			Reflect.set(loaderContext, key, keys.values[key]);
		}
	}
	const names = new Set(
		keys.names.filter(
			(name) => !Object.prototype.hasOwnProperty.call(loaderContext, name)
		)
	);
	const symbols = new Set(keys.symbols);
	if (names.size === 0 && symbols.size === 0) return;
	/**
	 * @param {string | symbol} key a key missing on the context
	 * @returns {boolean} whether the main-thread context has it
	 */
	const isMainKey = (key) => {
		if (typeof key !== "symbol") return names.has(key);
		const description = getSymbolDescription(key);
		return description !== undefined && symbols.has(description);
	};
	/**
	 * Methods read through the main-thread context, bound to it: a loader calls
	 * them on its own context (`this.pluginFn()`), which the main thread cannot
	 * receive. One per key, so a method keeps its identity.
	 * @type {Map<string | symbol, (...args: RemoteValue[]) => RemoteValue>}
	 */
	const bound = new Map();
	/**
	 * @param {string | symbol} key a key the main-thread context has
	 * @returns {RemoteValue} its value, a method bound to that context
	 */
	const readMain = (key) => {
		/** @type {RemoteValue} */
		const value = Reflect.get(mainContext, key);
		if (typeof value !== "function") return value;
		let method = bound.get(key);
		if (method === undefined) {
			method = (...args) => Reflect.apply(value, mainContext, args);
			bound.set(key, method);
		}
		return method;
	};
	Object.setPrototypeOf(
		loaderContext,
		new Proxy(Object.prototype, {
			get: (target, key, receiver) =>
				isMainKey(key) ? readMain(key) : Reflect.get(target, key, receiver),
			has: (target, key) =>
				Reflect.has(isMainKey(key) ? mainContext : target, key)
		})
	);
};

/**
 * @typedef {object} ContextKeysData
 * @property {CloneableObject} values string keys holding plain data, copied to the thread
 * @property {string[]} names other string keys, read through the main-thread context
 * @property {string[]} symbols descriptions of symbol keys, read through the main-thread context
 */

/**
 * @typedef {object} LoaderWorkerData
 * @property {string} resource path + query of the resource
 * @property {string} resourcePath path of the resource
 * @property {string} resourceQuery query of the resource
 * @property {string} resourceFragment fragment of the resource
 * @property {string} context context directory for resolving
 * @property {LoaderItem[]} loaders loaders to run
 * @property {boolean} sourceMap whether source maps are enabled
 * @property {boolean} extractSourceMap whether to extract a source map from the resource
 * @property {boolean} useSourceMap whether the module uses source maps
 * @property {boolean} useSimpleSourceMap whether the module uses simple source maps
 * @property {boolean} validate whether loader options are validated
 * @property {import("../../declarations/WebpackOptions").Loader=} loader custom values available in the loader context
 * @property {ContextKeysData} contextKeys what the main-thread loader context has, for the keys the thread's lacks
 * @property {string=} mode mode
 * @property {string=} target target
 * @property {boolean=} minimize minimize
 * @property {string} rootContext root context
 * @property {Environment=} environment environment
 * @property {boolean=} hot hot
 * @property {WorkerCompilation} compilation compilation snapshot
 */

/**
 * Reads a resource and extracts its source map when asked.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @param {string} resourcePath the path to read, as the pitch phase left it
 * @param {LoaderDiagnostic[]} diagnostics receives a source map's warning
 * @returns {Promise<{ source: string | Buffer, map: RawSourceMap | string | undefined }>} the resource
 */
const readResource = async (context, data, resourcePath, diagnostics) => {
	// A pitch may leave a path with a scheme; only the main thread's
	// `readResource` taps can read that, as on the main-thread path
	const source = getScheme(resourcePath)
		? await context.callMain("readResource", [resourcePath]).then((result) => {
				const value = /** @type {string | Buffer} */ (result);
				return value instanceof Uint8Array && !Buffer.isBuffer(value)
					? Buffer.from(value)
					: value;
			})
		: await /** @type {Promise<Buffer>} */ (
				new Promise((resolve, reject) => {
					fs.readFile(resourcePath, (error, result) =>
						error ? reject(error) : resolve(result)
					);
				})
			);
	if (!data.extractSourceMap) return { source, map: undefined };

	const extractSourceMap = require("../module/extractSourceMap");

	if (!data.useSourceMap && !data.useSimpleSourceMap) {
		return {
			source: extractSourceMap.removeSourceMappingURL(source),
			map: undefined
		};
	}
	try {
		const result = await extractSourceMap(
			source,
			resourcePath,
			(resourcePath) =>
				/** @type {Promise<string | Buffer>} */ (
					context.callMain("readResource", [resourcePath]).then(
						(result) => {
							const value = /** @type {string | Buffer} */ (result);
							return value instanceof Uint8Array && !Buffer.isBuffer(value)
								? Buffer.from(value)
								: value;
						},
						/**
						 * @template T
						 * @param {T} error what it rejected with
						 */
						(error) => {
							throw new Error(
								`Failed to parse source map. ${toError(error).message}`
							);
						}
					)
				)
		);
		return { source: result.source, map: result.sourceMap };
	} catch (error) {
		diagnostics.push(["warning", encodeError(toError(error)), undefined]);
		return { source, map: undefined };
	}
};

/**
 * Reads and clears of the module's warnings and errors, which miss what a thread's
 * loader emitted until the job ends, so they move the module to the main thread.
 */
const MODULE_DIAGNOSTIC_READS = new Set([
	"_module.getWarnings",
	"_module.getNumberOfWarnings",
	"_module.getErrors",
	"_module.getNumberOfErrors",
	"_module.clearWarningsAndErrors"
]);

/**
 * The context thread-side loaders receive. It mirrors the subset thread-loader supports.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @returns {{ loaderContext: WorkerLoaderContext, buildDependencies: string[], state: { unsupported: (Error & { loader?: string }) | undefined, internal: boolean, diagnostics: LoaderDiagnostic[], logs: LoaderLogEntry[] } }} the loader context, and what the loader did that must run on the main thread
 */
const createLoaderContext = (context, data) => {
	/** @type {string[]} */
	const buildDependencies = [];
	/** @type {Map<string, import("../logging/Logger").Logger>} */
	const loggers = new Map();
	/** @type {{ unsupported: (Error & { loader?: string }) | undefined, internal: boolean, diagnostics: LoaderDiagnostic[], logs: LoaderLogEntry[] }} */
	const state = {
		unsupported: undefined,
		internal: false,
		diagnostics: [],
		logs: []
	};
	/**
	 * Records the first thing the running loader did that needs the main
	 * thread, which then builds the module and later ones with that loader.
	 * @param {Error} error what the loader did
	 * @returns {Error} the same error, for the caller to throw
	 */
	const reportUnsupported = (error) => {
		if (state.unsupported !== undefined) return error;
		const loader = loaderContext.loaders[loaderContext.loaderIndex];
		/** @type {Error & { loader?: string }} */ (error).loader =
			loader && /** @type {{ path?: string }} */ (loader).path;
		state.unsupported = error;
		return error;
	};
	const remote = getRemoteObjects().createRemoteClient(
		(op) => /** @type {RemoteReply} */ (context.callMainSync("remote", [op])),
		reportUnsupported,
		(api) => {
			if (state.diagnostics.length !== 0 && MODULE_DIAGNOSTIC_READS.has(api)) {
				throw reportUnsupported(
					new (getUnsupportedLoaderThreadApiError())(
						`Reading \`this.${api}\` after emitting a warning or an error`
					)
				);
			}
			// The first one per job is enough: the main thread tells once per loader
			if (state.internal) return;
			state.internal = true;
			context.callMainNoWait("internalApi", [api, loaderContext.loaderIndex]);
		}
	);
	/**
	 * Adds what a main-thread resolve recorded, failed lookups included, to this
	 * context before the loader goes on, so it owns those dependencies.
	 * @param {Promise<CloneableValue>} reply the RPC reply
	 * @returns {Promise<string | false>} the resolved path
	 */
	const resolveOnMain = (reply) =>
		reply.then((value) => {
			const [error, result, files, directories, missing] =
				/** @type {ResolveReply} */ (value);
			for (const file of files) loaderContext.addDependency(file);
			for (const directory of directories) {
				loaderContext.addContextDependency(directory);
			}
			for (const file of missing) loaderContext.addMissingDependency(file);
			if (error !== null) throw decodeError(error);
			return /** @type {string | false} */ (result);
		});
	/**
	 * @param {string} key a key from `getValidationKey`
	 * @returns {boolean} whether a thread found these options valid for this schema
	 */
	const isValidated = (key) => {
		if (knownValidations.has(key)) return true;
		const known = context.callMainSync("isValidatedOptions", [key]) === true;
		if (known) rememberValidation(key);
		return known;
	};
	/** @type {WorkerLoaderContext} */
	const loaderContext = {
		version: 2,
		getOptions: (schema, configuration, check) => {
			let { options } = loaderContext.loaders[loaderContext.loaderIndex];
			if (typeof options === "string") {
				if (options.startsWith("{") && options.endsWith("}")) {
					try {
						options = /** @type {LoaderOptions} */ (parseJson(options));
					} catch (error) {
						throw new Error(
							`Cannot parse string options: ${toError(error).message}`,
							{ cause: error }
						);
					}
				} else {
					options = querystring.parse(options, "&", "=", { maxKeys: 0 });
				}
			}
			if (options === null || options === undefined) options = {};
			if (schema && data.validate) {
				// A custom check decides validity each time, as on the main thread:
				// sharing a key would skip code that belongs to the loader.
				const hasCustomCheck =
					typeof configuration === "function" || typeof check === "function";
				const key = hasCustomCheck
					? undefined
					: getValidationKey(
							schema,
							options,
							data.loaders[loaderContext.loaderIndex].loader,
							data.compilation.outputOptions.hashFunction
						);
				if (key !== undefined && isValidated(key)) return options;

				const validateSchema = require("../util/validateSchema");

				validateSchema(
					schema,
					/** @type {ValidatedValue} */ (options),
					configuration,
					check,
					{
						name: "Loader",
						baseDataPath: "options"
					}
				);
				if (key !== undefined) {
					rememberValidation(key);
					context.callMainNoWait("validatedOptions", [key]);
				}
			}
			return options;
		},
		emitWarning: (/** @type {Error | string} */ warning) => {
			state.diagnostics.push([
				"warning",
				encodeError(toError(warning)),
				loaderContext.loaderIndex
			]);
		},
		emitError: (/** @type {Error | string} */ error) => {
			state.diagnostics.push([
				"error",
				encodeError(toError(error)),
				loaderContext.loaderIndex
			]);
		},
		getLogger: (name = "webpack") => {
			const loggerIndex = loaderContext.loaderIndex;
			/**
			 * @param {string} loggerName logger name
			 * @returns {import("../logging/Logger").Logger} the facade
			 */
			const create = (loggerName) => {
				const loggerKey = `${loggerIndex}|${loggerName}`;
				const cached = loggers.get(loggerKey);
				if (cached !== undefined) return cached;
				const created = new (getLoggerModule().Logger)(
					(type, args) => {
						/** @type {CloneableValue[] | undefined} */
						let copy;
						try {
							// A copy, so a later change to a logged object cannot break the result
							copy = cloneValue(
								/** @type {CloneableValue[] | undefined} */ (args)
							);
						} catch (_err) {
							// An entry `cloneValue` cannot copy is dropped: what `postMessage` refuses,
							// and before Node 17 also a bare SharedArrayBuffer argument
							return;
						}
						state.logs.push([loggerName, type, copy, loggerIndex]);
					},
					(childName) =>
						create(
							`${loggerName}/${
								typeof childName === "function" ? childName() : childName
							}`
						)
				);
				loggers.set(loggerKey, created);
				return created;
			};
			return create(name);
		},
		resolve: (resolveContext, request, callback) => {
			resolveOnMain(
				context.callMain("resolve", [resolveContext, request])
			).then(
				(result) => callback(null, /** @type {string} */ (result)),
				/**
				 * @template T
				 * @param {T} error what it rejected with
				 * @returns {void}
				 */
				(error) => callback(toError(error))
			);
		},
		getResolve: (options) => (resolveContext, request, callback) => {
			const promise = resolveOnMain(
				context.callMain("getResolve", [
					asCloneable(options),
					resolveContext,
					request
				])
			);
			if (callback) {
				promise.then(
					(result) => callback(null, /** @type {string} */ (result)),
					/**
					 * @template T
					 * @param {T} error what it rejected with
					 * @returns {void}
					 */
					(error) => callback(toError(error))
				);
				return;
			}
			return /** @type {Promise<string>} */ (promise);
		},
		loadModule: (request, callback) => {
			context.callMain("loadModule", [request]).then(
				(result) => {
					const values =
						/** @type {[string | Buffer | undefined, string | RawSourceMap | undefined]} */ (
							result
						);
					const source = values[0];
					callback(
						null,
						source instanceof Uint8Array && !Buffer.isBuffer(source)
							? Buffer.from(source)
							: source,
						values[1]
					);
				},
				/**
				 * @template T
				 * @param {T} error what it rejected with
				 * @returns {void}
				 */
				(error) => callback(toError(error))
			);
		},
		importModule: (request, options, callback) => {
			const promise = context
				.callMain("importModule", [request, options])
				.catch(
					/**
					 * @template T
					 * @param {T} error what it rejected with
					 */
					(error) => {
						// exports holding functions or class instances reach only the main thread
						if (
							error instanceof Error &&
							/** @type {Error & { type?: string }} */ (error).type ===
								"WorkerJobCloneError"
						) {
							throw reportUnsupported(
								new (getUnsupportedLoaderThreadApiError())(
									"Importing a module whose exports cannot be copied"
								)
							);
						}
						throw error;
					}
				);
			if (callback) {
				promise.then(
					(result) => callback(null, result),
					/**
					 * @template T
					 * @param {T} error what it rejected with
					 * @returns {void}
					 */
					(error) => callback(toError(error))
				);
				return;
			}
			return promise;
		},
		exec: (/** @type {string} */ code, /** @type {string} */ filename) => {
			const NodeModule = /** @type {NodeModuleConstructor} */ (NativeModule);
			const module =
				// The loader context as parent, as on the main thread
				new NodeModule(filename, loaderContext);
			module.paths = NodeModule._nodeModulePaths(loaderContext.context);
			module.filename = filename;
			module._compile(code, filename);
			return module.exports;
		},
		addBuildDependency: (/** @type {string} */ filename) => {
			buildDependencies.push(filename);
		},
		get fs() {
			return getThreadFileSystem();
		},
		// The `loader` option may set its own, as on the main thread
		set fs(value) {
			Object.defineProperty(loaderContext, "fs", {
				value,
				writable: true,
				enumerable: true,
				configurable: true
			});
		},
		options: { context: data.rootContext },
		utils: {
			absolutify: (
				/** @type {string} */ context,
				/** @type {string} */ request
			) => absolutify(context, request),
			contextify: (
				/** @type {string} */ context,
				/** @type {string} */ request
			) => contextify(context, request),
			createHash: (type) =>
				createHash(type || data.compilation.outputOptions.hashFunction)
		},
		webpack: true,
		mode: data.mode,
		sourceMap: data.sourceMap,
		target: data.target,
		minimize: data.minimize,
		resourceQuery: data.resourceQuery,
		resourceFragment: data.resourceFragment,
		resourcePath: data.resourcePath,
		environment: data.environment,
		rootContext: data.rootContext,
		hot: data.hot,
		context: data.context,
		hashFunction: data.compilation.outputOptions.hashFunction,
		hashDigest: data.compilation.outputOptions.hashDigest,
		hashDigestLength: data.compilation.outputOptions.hashDigestLength,
		hashSalt: data.compilation.outputOptions.hashSalt,
		_compilation: remote.compilation,
		loaders: data.loaders,
		loaderIndex: 0,
		_compiler: remote.compiler,
		_module: remote.module,
		// The loader runner replaces these before any loader runs
		addDependency: () => {},
		addContextDependency: () => {},
		addMissingDependency: () => {},
		// The main thread's: it records the asset on the real module
		emitFile: (name, content, sourceMap, assetInfo) =>
			remote.loaderContext.emitFile(name, content, sourceMap, assetInfo)
	};
	Object.assign(loaderContext, data.loader);
	addContextKeys(loaderContext, data.contextKeys, remote.loaderContext);
	loaderContext.target = data.target;
	loaderContext.environment = data.environment;
	return { loaderContext, buildDependencies, state };
};

/**
 * Distinct loader option sets a thread keeps, so the next job of the same rule
 * gets the same object. A thread rarely sees more than a few.
 */
const MAX_SHARED_OPTIONS = 64;

/** @type {Map<string, LoaderItem["options"]>} */
const sharedOptions = new Map();

/** @type {Set<string>} */
const knownValidations = new Set();

/**
 * @param {string} key a key from `getValidationKey` of options found valid
 * @returns {void}
 */
const rememberValidation = (key) => {
	if (knownValidations.size >= MAX_SHARED_OPTIONS) knownValidations.clear();
	knownValidations.add(key);
};

/**
 * WHY: compiling a loader's schema costs a fresh thread 110-150ms, the time
 * of 20-30 Babel jobs, though another thread already found the same options
 * valid. The key names a loader, its schema and its options, which are keyed
 * on every call because a loader may change them.
 * @param {Schema | (() => Schema)} schema the schema, or a function returning it
 * @param {LoaderOptions} options the options
 * @param {string} loader the loader's path
 * @param {HashFunction} hashFunction `output.hashFunction`
 * @returns {string | undefined} the key, unless the schema or options are not plain data
 */
const getValidationKey = (schema, options, loader, hashFunction) => {
	// A schema function is called only when the options are invalid
	if (typeof schema === "function") return undefined;
	try {
		const key = getValidatedLoaderOptions().getValidationKey(
			schema,
			options,
			hashFunction
		);
		return key === undefined ? undefined : `${loader}\0${key}`;
	} catch (_err) {
		// A value that cannot be keyed is validated every call
		return undefined;
	}
};

/**
 * Gives each loader the options object an earlier job in this thread got for
 * equal options. Every job brings a fresh copy, but loaders cache what they
 * build from their options by the object: babel-loader's `@babel/core` would
 * load its presets again for every module, which costs more than the thread
 * saves.
 * @param {LoaderItem[]} loaders the job's loaders
 * @returns {LoaderItem[]} the loaders, with shared options objects
 */
const shareOptions = (loaders) =>
	loaders.map((item) => {
		const { options } = item;
		if (options === null || typeof options !== "object") return item;
		const key = `${item.loader}\0${serialize(options).toString("latin1")}`;
		let shared = sharedOptions.get(key);
		if (shared === undefined) {
			if (sharedOptions.size >= MAX_SHARED_OPTIONS) sharedOptions.clear();
			sharedOptions.set(key, (shared = options));
		}
		return shared === options ? item : { ...item, options: shared };
	});

/**
 * Copies only the final source at the same boundary as ordinary result cloning.
 * @param {WorkerLoaderResult} value the loader result
 * @returns {import("../worker/transfer").PreparedTransfer<TransferredLoaderResult>} the wire result
 */
const prepareLoaderResult = (value) => {
	const originalResult = value.result;
	const source = originalResult && originalResult[0];
	if (
		!originalResult ||
		!Buffer.isBuffer(source) ||
		!types.isArrayBuffer(getTypedArrayBuffer.call(source)) ||
		originalResult.some(
			(item, index) => index !== 0 && item !== null && item !== undefined
		)
	) {
		return { value, transferList: [] };
	}
	// Getters elsewhere in the message can change source aliases during cloning.
	// Keep complex graphs intact instead of inspecting arbitrary loader objects.
	for (const dependencies of [
		value.fileDependencies,
		value.contextDependencies,
		value.missingDependencies,
		value.buildDependencies,
		value.notCacheableReasons
	]) {
		if (dependencies.some((dependency) => typeof dependency !== "string")) {
			return { value, transferList: [] };
		}
	}
	const copy = new Uint8Array(source);
	const owned = Buffer.from(copy.buffer, copy.byteOffset, copy.byteLength);
	/** @type {LoaderResultArgs} */
	const result = [...originalResult];
	result[0] = owned;
	return {
		value: { ...value, result, sourceTransferred: true },
		transferList: [owned.buffer]
	};
};

/**
 * Runs a loader chain in a worker.
 * @param {LoaderContext} context the RPC context
 * @param {LoaderWorkerData} data the job
 * @returns {Promise<WorkerLoaderResult | DeferredTransferResult<WorkerLoaderResult>>} the loader result
 */
const runLoadersInWorker = async (context, data) => {
	data.loaders = shareOptions(data.loaders);
	const { loaderContext, buildDependencies, state } = createLoaderContext(
		context,
		data
	);
	return new Promise((resolve, reject) => {
		runLoaders(
			{
				resource: data.resource,
				resourceContext: data.context,
				loaders: data.loaders,
				context: loaderContext,
				// Read only when no pitch answered, and the path the pitch phase left
				// A path with a scheme is the `readResource` taps' to depend on
				processResource: (ctx, resourcePath, callback) => {
					if (!getScheme(resourcePath)) {
						ctx.addDependency(resourcePath);
					}
					readResource(context, data, resourcePath, state.diagnostics).then(
						(resource) => callback(null, resource.source, resource.map),
						/**
						 * @template T
						 * @param {T} error what it rejected with
						 * @returns {void}
						 */
						(error) => callback(toError(error))
					);
				}
			},
			(error, result) => {
				// Even when the loader caught it: the result could depend on what failed
				if (state.unsupported !== undefined) {
					reject(state.unsupported);
					return;
				}
				if (error) {
					/** @type {Error & { loaderIndex?: number, buildDependencies?: string[] }} */
					const loaderError = toError(error);
					if (result) {
						Object.assign(loaderError, {
							cacheable: result.cacheable,
							notCacheableReasons: result.notCacheableReasons || [],
							fileDependencies: result.fileDependencies || [],
							contextDependencies: result.contextDependencies || [],
							missingDependencies: result.missingDependencies || [],
							buildDependencies
						});
					} else {
						loaderError.buildDependencies = buildDependencies;
					}
					loaderError.loaderIndex = loaderContext.loaderIndex;
					/** @type {Error & { diagnostics?: LoaderDiagnostic[] }} */
					(loaderError).diagnostics = state.diagnostics;
					/** @type {Error & { logs?: LoaderLogEntry[] }} */
					(loaderError).logs = state.logs;
					reject(loaderError);
					return;
				}
				if (!result) {
					reject(new Error("Loader runner returned no result"));
					return;
				}
				const {
					result: loaderResult,
					cacheable,
					fileDependencies,
					contextDependencies,
					missingDependencies
				} = result;
				const value = {
					result: loaderResult,
					cacheable: cacheable === undefined ? true : cacheable,
					notCacheableReasons: [...(result.notCacheableReasons || [])],
					fileDependencies: [...fileDependencies],
					contextDependencies: [...contextDependencies],
					missingDependencies: [...missingDependencies],
					buildDependencies,
					diagnostics: state.diagnostics,
					logs: state.logs
				};
				// The callback may still mutate the source before the method's await settles.
				resolve(
					context.workerId !== 0 &&
						Buffer.isBuffer(loaderResult && loaderResult[0])
						? new DeferredTransferResult(value, prepareLoaderResult)
						: value
				);
			}
		);
	});
};

/**
 * Runs module loader chains on webpack's worker threads (`experiments.threads`).
 * `NormalModule` only offers the `runLoaders` hook; everything about threads
 * lives here: which modules may go, the job, the main-thread calls a job makes,
 * what plugins added to the loader context, and warming the first thread.
 */
class LoaderThreadsPlugin {
	/**
	 * Runs a module's loaders on a thread: the job the main thread sends.
	 * @param {LoaderContext} context the RPC context
	 * @param {LoaderWorkerData} data the job
	 * @returns {Promise<WorkerLoaderResult | DeferredTransferResult<WorkerLoaderResult>>} the loader result
	 */
	static runLoaders(context, data) {
		return runLoadersInWorker(context, data);
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		if (!getWorkerPool().isThreadingAvailable()) return;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hooks = getNormalModule().getCompilationHooks(compilation);
			hooks.runLoaders.tap(PLUGIN_NAME, (module, args) => {
				if (!module.threads || module.loaders.length === 0) return;
				return runLoaderJobInThread(module, args) || undefined;
			});
		});
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const rules = compiler.options.module.rules;
			// Threads are opt-in per rule: without one, no loader job comes
			if (!hasThreadedRule(rules)) return;
			// Warm a thread when the first module builds (the entry, on a cold
			// build), not at `compile`: with a warm persistent cache none may
			let warmed = false;
			compilation.hooks.buildModule.tap(PLUGIN_NAME, () => {
				if (warmed) return;
				warmed = true;
				warmThread(compiler, rules);
			});
		});
	}
}

module.exports = LoaderThreadsPlugin;
