/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const { toError } = require("../errors/ErrorHelpers");
const UnhandledSchemeError = require("../errors/UnhandledSchemeError");
const WorkerJobCloneError = require("../errors/WorkerJobCloneError");
const NormalModule = require("../module/NormalModule");
const { getScheme } = require("../util/URLAbsoluteSpecifier");
const { parseResource } = require("../util/identifier");
const memoize = require("../util/memoize");
const WorkerPool = require("../worker/WorkerPool");
const { asCloneable, decodeError, encodeError } = require("../worker/protocol");
const { LOADER_STATE, LOADER_TIMING } = require("./LoaderRunner");

/** @import { ImportModuleOptions } from "./LoaderPlugin.js" */
/** @import { AnyLoaderContext, LoaderJobArgs } from "../module/NormalModule.js" */
/** @import { LoaderResultArgs } from "./LoaderRunner.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { CloneableObject, CloneableValue, EncodedError } from "../worker/protocol.js" */
/** @import { RpcHandler } from "../worker/WorkerPool.js" */
/** @import { Logger } from "../logging/Logger.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { ResolveOptionsWithDependencyType, ResolverWithOptions } from "../resolve/ResolverFactory.js" */
/** @import { ContextKeysData, ResolveReply, TransferredLoaderResult } from "./loader.worker.js" */
/** @import { RemoteOp, RemoteReply, RemoteValue } from "./remoteObjects.js" */
/** @import { RuleSetRule, RuleSetUseItem } from "../../declarations/WebpackOptions.js" */
/** @import Compilation from "../Compilation.js" */
/**
 * The Logger methods a worker may forward; loader.worker.js's LOGGER_METHODS
 * must match.
 * @typedef {"error" | "debug" | "warn" | "info" | "log" | "assert" | "trace" | "clear" | "status" | "group" | "groupCollapsed" | "groupEnd" | "profile" | "profileEnd" | "time" | "timeLog" | "timeEnd" | "timeAggregate" | "timeAggregateEnd"} LoggerMethod
 */

const getLoaderWorkerPath = memoize(() => require.resolve("./loader.worker"));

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

const getModuleWarning = memoize(() => require("../errors/ModuleWarning"));
const getModuleError = memoize(() => require("../errors/ModuleError"));
/**
 * The remote-object subsystem, for the main thread to answer a thread's
 * operations on the job's real objects. Most threads builds never touch it:
 * their loaders stay off webpack's internals, so the module loads only when
 * the first one does.
 */
const getRemoteObjects = memoize(() => require("./remoteObjects"));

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
			if (key.description !== undefined) symbols.push(key.description);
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

	const pool = compilation.compiler._getWorkerPool();
	if (
		pool === undefined ||
		pool.options.max === 0 ||
		!WorkerPool.isThreadingAvailable() ||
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
	if (
		hooks.readResource
			.for(getScheme(module.resource))
			.taps.some((tap) => tap.name !== "FileUriPlugin")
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
							`${name} uses webpack internals in a loader thread (\`this.${/** @type {string} */ (args[0])}\`). The build works: each access is a synchronous call to the main thread. But internals can be a problem for multi-threading, slowing the build or sending modules back to the main thread, so consider reporting it to the loader's authors, or set \`threads: false\` on its rule.`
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
								if (err) reject(err);
								else resolve(result);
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
									new UnhandledSchemeError(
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
			case "emitWarning": {
				const index = /** @type {number | undefined} */ (args[1]);
				const warning = decodeError(/** @type {EncodedError} */ (args[0]));
				if (index === undefined) {
					// The main thread adds its source-map warning module-level,
					// without a loader, so keep the same attribution here.
					module.addWarning(new (getModuleWarning())(warning));
				} else {
					withLoaderIndex(index, () => loaderContext.emitWarning(warning));
				}
				return undefined;
			}
			case "emitError": {
				const index = /** @type {number | undefined} */ (args[1]);
				const error = decodeError(/** @type {EncodedError} */ (args[0]));
				if (index === undefined) {
					module.addError(new (getModuleError())(error));
				} else {
					withLoaderIndex(index, () => loaderContext.emitError(error));
				}
				return undefined;
			}
			case "getLogger": {
				const name = /** @type {string} */ (args[0]);
				const index = /** @type {number} */ (args[1]);
				const key = `${index}|${name}`;
				loggers.set(
					key,
					withLoaderIndex(index, () => loaderContext.getLogger(name))
				);
				return undefined;
			}
			case "logger": {
				const name = /** @type {string} */ (args[0]);
				const index = /** @type {number} */ (args[3]);
				const key = `${index}|${name}`;
				const logger = loggers.get(key);
				if (logger !== undefined) {
					Reflect.apply(
						logger[/** @type {LoggerMethod} */ (args[1])],
						logger,
						/** @type {CloneableValue[]} */ (args[2])
					);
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
		hot: module.hot,
		compilation: {
			outputOptions: {
				hashFunction: compilation.outputOptions.hashFunction,
				hashDigest: compilation.outputOptions.hashDigest,
				hashDigestLength: compilation.outputOptions.hashDigestLength,
				hashSalt: compilation.outputOptions.hashSalt,
				uniqueName: compilation.outputOptions.uniqueName
			},
			options: { devtool: options.devtool },
			hash: compilation.hash,
			fullHash: compilation.fullHash
		}
	};
	// Plain data; `sourceTest` chains never get here, and a value that still fails to clone falls back below
	const job = asCloneable(data);
	pool
		.runJob(getLoaderWorkerPath(), "runLoaders", [job], {
			rpc: handle,
			// threads that loaded these loaders take the job first
			affinity: module.loaders.map((item) => item.loader)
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
			(/** @type {ThrownValue} */ error) => {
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
	const pool = compiler._getWorkerPool();
	if (
		pool === undefined ||
		pool.options.max === 0 ||
		pool.ending ||
		pool.stats.workers > 0
	) {
		return;
	}
	pool.warmup([require.resolve("../loaders/loader.worker")], 1).catch(() => {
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

/**
 * Runs module loader chains on webpack's worker threads (`experiments.threads`).
 * `NormalModule` only offers the `runLoaders` hook; everything about threads
 * lives here: which modules may go, the job, the main-thread calls a job makes,
 * what plugins added to the loader context, and warming the first thread.
 */
class LoaderThreadsPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		if (!WorkerPool.isThreadingAvailable()) return;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hooks = NormalModule.getCompilationHooks(compilation);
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
