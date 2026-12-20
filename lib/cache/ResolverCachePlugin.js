/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const getResolveOptionsKey = require("../resolve/getResolveOptionsKey");
const LazySet = require("../util/LazySet");
const makeSerializable = require("../util/makeSerializable");

/**
 * @import {
 * 	ResolveContext,
 * 	ResolveOptions,
 * 	ResolveRequest,
 * 	Resolver
 * } from "enhanced-resolve"
 */
/** @typedef {InstanceType<typeof import("./CacheFacade.js").ItemCacheFacade>} ItemCacheFacade */
/** @import Compiler from "../Compiler.js" */
/**
 * @import FileSystemInfo, {
 * 	SnapshotOptions
 * } from "../fs/FileSystemInfo.js"
 */
/** @typedef {InstanceType<typeof import("../fs/FileSystemInfo.js").Snapshot>} Snapshot */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */
/** @typedef {GenericObjectDeserializerContext<[CacheEntry["result"], CacheEntry["snapshot"]]>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[CacheEntry["result"], CacheEntry["snapshot"]]>} ObjectSerializerContext */

/** @typedef {Set<string>} Dependencies  */

class CacheEntry {
	/**
	 * Creates an instance of CacheEntry.
	 * @param {ResolveRequest} result result
	 * @param {Snapshot} snapshot snapshot
	 */
	constructor(result, snapshot) {
		/** @type {ResolveRequest} */
		this.result = result;
		/** @type {Snapshot} */
		this.snapshot = snapshot;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.write(this.result).write(this.snapshot);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		this.result = context.read();
		this.snapshot = context.rest.read();
	}
}

makeSerializable(CacheEntry, "webpack/lib/cache/ResolverCachePlugin");

/**
 * Tells whether a set is a `LazySet`. `instanceof` alone would narrow to
 * `LazySet<any>`, since a `LazySet` of anything also passes for a `Set<T>`.
 * @template T
 * @param {Set<T> | LazySet<T>} set set
 * @returns {set is LazySet<T>} true, when it is a `LazySet`
 */
const isLazySet = (set) => set instanceof LazySet;

/**
 * Adds the provided set to the cache entry.
 * @template T
 * @param {Set<T> | LazySet<T>} set set to add items to
 * @param {Set<T> | LazySet<T> | Iterable<T>} otherSet set to add items from
 * @returns {void}
 */
const addAllToSet = (set, otherSet) => {
	if (isLazySet(set)) {
		set.addAll(otherSet);
	} else {
		for (const item of otherSet) {
			set.add(item);
		}
	}
};

/**
 * Returns stringified version.
 * @template {object} T
 * @param {T} object an object
 * @param {boolean} excludeContext if true, context is not included in string
 * @returns {string} stringified version
 */
const objectToString = (object, excludeContext) => {
	let str = "";
	for (const key in object) {
		if (excludeContext && key === "context") continue;
		const value = object[key];
		str +=
			typeof value === "object" && value !== null
				? `|${key}=[${objectToString(value, false)}|]`
				: `|${key}=|${value}`;
	}
	return str;
};

/**
 * Tells whether a request is one `Resolver.resolve` starts with, so its directory and request identify it.
 * @param {ResolveRequest} request the request info object
 * @returns {boolean} true, when only `context`, `path` and `request` are set
 */
const isTopLevelRequest = (request) => {
	if (typeof request.path !== "string" || typeof request.request !== "string") {
		return false;
	}
	for (const key in request) {
		if (key !== "context" && key !== "path" && key !== "request") return false;
	}
	return true;
};

/**
 * Tells whether a resolve collects a log, because its caller asked for one or
 * `Resolver.resolve` retries a failed resolve to describe the error. A cached or
 * shared answer has no log to give, so such a resolve without `yield` runs for real.
 * @param {ResolveContext} resolveContext context for resolving meta info
 * @returns {boolean} true, when the resolve collects a log
 */
const isLogged = (resolveContext) => typeof resolveContext.log === "function";

/** @typedef {NonNullable<ResolveContext["yield"]>} Yield */

const PLUGIN_NAME = "ResolverCachePlugin";

class ResolverCachePlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const cache = compiler.getCache(PLUGIN_NAME);
		/** @type {FileSystemInfo | undefined} */
		let fileSystemInfo;
		/** @type {SnapshotOptions | undefined} */
		let snapshotOptions;
		// paths the watcher reported for this build; a snapshot can miss them when
		// the resolve read a cached file system state, e.g. inside a managed path
		/** @type {Set<string> | undefined} */
		let changedPaths;
		let realResolves = 0;
		let cachedResolves = 0;
		let cacheInvalidResolves = 0;
		let concurrentResolves = 0;
		// one map per resolver: directory, then request, to the shared resolve
		/** @type {Set<Map<string, Map<string, MemoEntry>>>} */
		const memos = new Set();
		/**
		 * Drops the resolves shared within the current compilation.
		 * @returns {void}
		 */
		const clearMemos = () => {
			for (const memo of memos) memo.clear();
		};
		// FileSystemInfo reaches the whole Compilation through its logger, so this
		// compiler-lifetime closure would outlive what `Compiler.close()` releases.
		compiler.hooks.shutdown.tap(PLUGIN_NAME, () => {
			fileSystemInfo = undefined;
			snapshotOptions = undefined;
			changedPaths = undefined;
			clearMemos();
		});
		compiler.hooks.done.tap(PLUGIN_NAME, clearMemos);
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			clearMemos();
			snapshotOptions = compilation.options.snapshot.resolve;
			fileSystemInfo = compilation.fileSystemInfo;
			const { modifiedFiles, removedFiles } = compiler;
			changedPaths =
				(modifiedFiles && modifiedFiles.size > 0) ||
				(removedFiles && removedFiles.size > 0)
					? new Set([...(modifiedFiles || []), ...(removedFiles || [])])
					: undefined;
			compilation.hooks.finishModules.tap(PLUGIN_NAME, () => {
				// seal rarely resolves, and peak memory is there
				clearMemos();
				if (realResolves + cachedResolves > 0) {
					const logger = compilation.getLogger(`webpack.${PLUGIN_NAME}`);
					logger.log(
						`${Math.round(
							(100 * realResolves) / (realResolves + cachedResolves)
						)}% really resolved (${realResolves} real resolves with ${cacheInvalidResolves} cached but invalid, ${cachedResolves} cached valid, ${concurrentResolves} concurrent)`
					);
					realResolves = 0;
					cachedResolves = 0;
					cacheInvalidResolves = 0;
					concurrentResolves = 0;
				}
			});
		});

		/**
		 * @param {Snapshot} snapshot snapshot of a cached resolve
		 * @returns {boolean} true, when the watcher reported one of its paths
		 */
		const dependsOnChangedPath = (snapshot) =>
			changedPaths !== undefined && snapshot.hasAnyPath(changedPaths);

		/** @typedef {(err?: Error | null, resolveRequest?: ResolveRequest | null) => void} Callback */
		/**
		 * A resolve shared by identical requests within one compilation.
		 * @typedef {object} MemoEntry
		 * @property {ResolveRequest | undefined} result result, once resolved
		 * @property {[Callback, ResolveContext][] | undefined} waiting requests waiting for the result
		 * @property {LazySet<string> | undefined} fileDependencies file dependencies, unless none
		 * @property {LazySet<string> | undefined} contextDependencies context dependencies, unless none
		 * @property {LazySet<string> | undefined} missingDependencies missing dependencies, unless none
		 */

		/**
		 * Adds the dependencies a shared resolve collected to a request's context.
		 * @param {ResolveContext} resolveContext context of the request
		 * @param {Pick<MemoEntry, "fileDependencies" | "contextDependencies" | "missingDependencies">} entry shared resolve
		 * @returns {void}
		 */
		const addMemoDependencies = (resolveContext, entry) => {
			if (resolveContext.fileDependencies && entry.fileDependencies) {
				addAllToSet(
					/** @type {Dependencies} */ (resolveContext.fileDependencies),
					entry.fileDependencies
				);
			}
			if (resolveContext.contextDependencies && entry.contextDependencies) {
				addAllToSet(
					/** @type {Dependencies} */ (resolveContext.contextDependencies),
					entry.contextDependencies
				);
			}
			if (resolveContext.missingDependencies && entry.missingDependencies) {
				addAllToSet(
					/** @type {Dependencies} */ (resolveContext.missingDependencies),
					entry.missingDependencies
				);
			}
		};

		/**
		 * Returns the set, or `undefined` when it is empty, so an entry keeps no empty sets.
		 * @param {LazySet<string>} set set
		 * @returns {LazySet<string> | undefined} the set, unless empty
		 */
		const nonEmpty = (set) => (set.size > 0 ? set : undefined);

		/**
		 * Resolves a request once per compilation and shares the result with identical requests.
		 * Only successful resolves are shared: callers add hints to the error they get.
		 * @param {Resolver} resolver the resolver
		 * @param {Map<string, Map<string, MemoEntry>>} memo shared resolves of this resolver
		 * @param {ResolveRequest} request the request info object
		 * @param {ResolveContext} resolveContext context for resolving meta info
		 * @param {Callback} callback callback function
		 * @returns {void}
		 */
		const memoResolve = (resolver, memo, request, resolveContext, callback) => {
			const path = /** @type {string} */ (request.path);
			const innerRequest = /** @type {string} */ (request.request);
			let byRequest = memo.get(path);
			if (byRequest === undefined) {
				byRequest = new Map();
				memo.set(path, byRequest);
			} else {
				const cached = byRequest.get(innerRequest);
				if (cached !== undefined) {
					if (cached.waiting !== undefined) {
						cached.waiting.push([callback, resolveContext]);
						return;
					}
					addMemoDependencies(resolveContext, cached);
					return callback(null, cached.result);
				}
			}
			/** @type {LazySet<string>} */
			const fileDependencies = new LazySet();
			/** @type {LazySet<string>} */
			const contextDependencies = new LazySet();
			/** @type {LazySet<string>} */
			const missingDependencies = new LazySet();
			/** @type {MemoEntry} */
			const entry = {
				result: undefined,
				waiting: [[callback, resolveContext]],
				fileDependencies: undefined,
				contextDependencies: undefined,
				missingDependencies: undefined
			};
			byRequest.set(innerRequest, entry);
			const requestMap = byRequest;
			resolver.doResolve(
				resolver.hooks.resolve,
				/** @type {ResolveRequestWithCacheMiss} */
				({ _ResolverCachePluginCacheMiss: true, ...request }),
				"Cache miss",
				{
					...resolveContext,
					stack: new Set(),
					fileDependencies,
					contextDependencies,
					missingDependencies
				},
				(err, result) => {
					const waiting =
						/** @type {[Callback, ResolveContext][]} */
						(entry.waiting);
					entry.waiting = undefined;
					entry.fileDependencies = nonEmpty(fileDependencies);
					entry.contextDependencies = nonEmpty(contextDependencies);
					entry.missingDependencies = nonEmpty(missingDependencies);
					if (err || !result) {
						if (requestMap.get(innerRequest) === entry) {
							requestMap.delete(innerRequest);
						}
						if (err) {
							addMemoDependencies(waiting[0][1], entry);
							waiting[0][0](err, result);
							// each waiting request resolves on its own to get its own error
							for (let i = 1; i < waiting.length; i++) waiting[i][0]();
							return;
						}
						// `null` ends the hook, which would otherwise resolve the request again
						// to find nothing; each request still gets its own error from the
						// logged resolve that follows
						for (const [callback, resolveContext] of waiting) {
							addMemoDependencies(resolveContext, entry);
							callback(null, null);
						}
						return;
					}
					entry.result = result;
					for (const [callback, resolveContext] of waiting) {
						addMemoDependencies(resolveContext, entry);
						callback(null, result);
					}
				}
			);
		};
		/** @typedef {ResolveRequest & { _ResolverCachePluginCacheMiss: true }} ResolveRequestWithCacheMiss */

		/**
		 * Processes the provided item cache.
		 * @param {ItemCacheFacade} itemCache cache
		 * @param {Resolver} resolver the resolver
		 * @param {ResolveContext} resolveContext context for resolving meta info
		 * @param {ResolveRequest} request the request info object
		 * @param {Callback} callback callback function
		 * @returns {void}
		 */
		const doRealResolve = (
			itemCache,
			resolver,
			resolveContext,
			request,
			callback
		) => {
			realResolves++;
			/** @type {ResolveRequestWithCacheMiss} */
			const newRequest = {
				_ResolverCachePluginCacheMiss: true,
				...request
			};
			/** @type {ResolveContext} */
			const newResolveContext = {
				...resolveContext,
				stack: new Set(),
				missingDependencies: new LazySet(),
				fileDependencies: new LazySet(),
				contextDependencies: new LazySet()
			};
			/** @type {ResolveRequest[] | undefined} */
			let yieldResult;
			let withYield = false;
			if (typeof newResolveContext.yield === "function") {
				yieldResult = [];
				withYield = true;
				newResolveContext.yield = (obj) =>
					/** @type {ResolveRequest[]} */
					(yieldResult).push(obj);
			}
			/**
			 * Processes the provided key.
			 * @param {"fileDependencies" | "contextDependencies" | "missingDependencies"} key key
			 */
			const propagate = (key) => {
				if (resolveContext[key]) {
					addAllToSet(
						/** @type {Dependencies} */ (resolveContext[key]),
						/** @type {Dependencies} */ (newResolveContext[key])
					);
				}
			};
			const resolveTime = Date.now();
			resolver.doResolve(
				resolver.hooks.resolve,
				newRequest,
				"Cache miss",
				newResolveContext,
				(err, result) => {
					propagate("fileDependencies");
					propagate("contextDependencies");
					propagate("missingDependencies");
					if (err) return callback(err);
					const fileDependencies = newResolveContext.fileDependencies;
					const contextDependencies = newResolveContext.contextDependencies;
					const missingDependencies = newResolveContext.missingDependencies;
					const resolveResult = withYield ? yieldResult : result;
					// the compiler was closed while resolving, e.g. after a bailed build
					if (!fileSystemInfo) {
						if (withYield && result) {
							/** @type {ResolveRequest[]} */
							(yieldResult).push(result);
						}
						return callback(
							null,
							/** @type {ResolveRequest} */
							(resolveResult)
						);
					}
					fileSystemInfo.createSnapshot(
						resolveTime,
						/** @type {Dependencies} */
						(fileDependencies),
						/** @type {Dependencies} */
						(contextDependencies),
						/** @type {Dependencies} */
						(missingDependencies),
						snapshotOptions,
						(err, snapshot) => {
							if (err) return callback(err);
							// since we intercept resolve hook
							// we still can get result in callback
							if (withYield && result) {
								/** @type {ResolveRequest[]} */
								(yieldResult).push(result);
							}
							if (!snapshot) {
								if (resolveResult) {
									return callback(
										null,
										/** @type {ResolveRequest} */
										(resolveResult)
									);
								}
								return callback();
							}
							itemCache.store(
								new CacheEntry(
									/** @type {ResolveRequest} */
									(resolveResult),
									snapshot
								),
								(storeErr) => {
									if (storeErr) return callback(storeErr);
									if (resolveResult) {
										return callback(
											null,
											/** @type {ResolveRequest} */
											(resolveResult)
										);
									}
									callback();
								}
							);
						}
					);
				}
			);
		};
		compiler.resolverFactory.hooks.resolver.intercept({
			factory(/** @type {string} */ type, _hook) {
				/** @typedef {(err?: Error, resolveRequest?: ResolveRequest) => void} ActiveRequest */
				/** @type {Map<string, [ActiveRequest, ResolveContext][]>} */
				const activeRequests = new Map();
				/** @type {Map<string, [ActiveRequest[], Yield[]]>} */
				const activeRequestsWithYield = new Map();
				const hook = _hook;
				hook.tap(PLUGIN_NAME, (resolver, options, userOptions) => {
					const { key: optionsIdent, persistent } =
						getResolveOptionsKey(userOptions);
					// an identity key could name another plugin in the next process
					if (!persistent) return;
					const cacheWithContext =
						options.cacheWithContext !== undefined
							? options.cacheWithContext
							: false;
					if (
						/** @type {ResolveOptions & { cache: boolean }} */
						(options).cache !== true
					) {
						// a plugin may answer per issuer, which the memo key leaves out
						if (
							cacheWithContext ||
							(options.plugins !== undefined && options.plugins.length > 0)
						) {
							return;
						}
						/** @type {Map<string, Map<string, MemoEntry>>} */
						const memo = new Map();
						memos.add(memo);
						resolver.hooks.resolve.tapAsync(
							{
								name: PLUGIN_NAME,
								stage: -100
							},
							(request, resolveContext, callback) => {
								if (
									!fileSystemInfo ||
									typeof resolveContext.yield === "function" ||
									isLogged(resolveContext) ||
									!isTopLevelRequest(request)
								) {
									return callback();
								}
								memoResolve(resolver, memo, request, resolveContext, callback);
							}
						);
						return;
					}
					resolver.hooks.resolve.tapAsync(
						{
							name: PLUGIN_NAME,
							stage: -100
						},
						(request, resolveContext, callback) => {
							if (
								/** @type {ResolveRequestWithCacheMiss} */
								(request)._ResolverCachePluginCacheMiss ||
								!fileSystemInfo
							) {
								return callback();
							}
							const withYield = typeof resolveContext.yield === "function";
							if (!withYield && isLogged(resolveContext)) return callback();
							const identifier = `${type}${
								withYield ? "|yield" : "|default"
							}${optionsIdent}${objectToString(request, !cacheWithContext)}`;

							if (withYield) {
								const activeRequest = activeRequestsWithYield.get(identifier);
								if (activeRequest) {
									activeRequest[0].push(callback);
									activeRequest[1].push(
										/** @type {Yield} */
										(resolveContext.yield)
									);
									return;
								}
							} else {
								const activeRequest = activeRequests.get(identifier);
								if (activeRequest) {
									activeRequest.push([callback, resolveContext]);
									return;
								}
							}
							const itemCache = cache.getItemCache(identifier, null);
							/** @type {Callback[] | false | undefined} */
							let callbacks;
							/** @type {Yield[] | undefined} */
							let yields;
							/** @type {[Callback, ResolveContext][] | false | undefined} */
							let waiting;
							// every request waiting for this resolve is given the paths it read
							/** @type {{ fileDependencies: LazySet<string>, contextDependencies: LazySet<string>, missingDependencies: LazySet<string> } | undefined} */
							const resolveDependencies = withYield
								? undefined
								: {
										fileDependencies: new LazySet(),
										contextDependencies: new LazySet(),
										missingDependencies: new LazySet()
									};
							/** @type {ResolveContext} */
							const cacheResolveContext =
								resolveDependencies === undefined
									? resolveContext
									: { ...resolveContext, ...resolveDependencies };

							/**
							 * @type {(err?: Error | null, result?: ResolveRequest | ResolveRequest[] | null) => void}
							 */
							const done = withYield
								? (err, result) => {
										if (callbacks === undefined) {
											if (err) {
												callback(err);
											} else {
												for (const r of /** @type {ResolveRequest[]} */ (
													result || []
												)) {
													/** @type {Yield} */
													(resolveContext.yield)(r);
												}
												callback(null, null);
											}
										} else {
											const definedCallbacks =
												/** @type {Callback[]} */
												(callbacks);

											if (err) {
												for (const cb of definedCallbacks) cb(err);
											} else {
												for (let i = 0; i < definedCallbacks.length; i++) {
													const cb = definedCallbacks[i];
													const yield_ = /** @type {Yield[]} */ (yields)[i];
													for (const r of /** @type {ResolveRequest[]} */ (
														result || []
													)) {
														yield_(r);
													}
													cb(null, null);
												}
											}
											activeRequestsWithYield.delete(identifier);
										}
										yields = undefined;
										callbacks = false;
									}
								: (err, result) => {
										// `null` ends the hook on "not found" too, which would
										// otherwise resolve the request again to find nothing
										const answer =
											err || result
												? /** @type {ResolveRequest} */ (result)
												: null;
										const dependencies =
											/** @type {NonNullable<typeof resolveDependencies>} */
											(resolveDependencies);
										if (waiting === undefined) {
											addMemoDependencies(resolveContext, dependencies);
											callback(err, answer);
										} else {
											for (const [
												callback,
												context
											] of /** @type {[Callback, ResolveContext][]} */ (
												waiting
											)) {
												addMemoDependencies(context, dependencies);
												callback(err, answer);
											}
											activeRequests.delete(identifier);
										}
										waiting = false;
									};
							/**
							 * Process cache result.
							 * @param {(Error | null)=} err error if any
							 * @param {(CacheEntry | null)=} cacheEntry cache entry
							 * @returns {void}
							 */
							const processCacheResult = (err, cacheEntry) => {
								if (err) return done(err);

								// the compiler was closed while reading the cache
								if (
									cacheEntry &&
									(!fileSystemInfo || dependsOnChangedPath(cacheEntry.snapshot))
								) {
									cacheInvalidResolves++;
									return doRealResolve(
										itemCache,
										resolver,
										cacheResolveContext,
										request,
										done
									);
								}
								if (cacheEntry) {
									const { snapshot, result } = cacheEntry;
									const fsInfo = /** @type {FileSystemInfo} */ (fileSystemInfo);
									fsInfo.checkSnapshotValid(snapshot, (err, valid) => {
										if (err || !valid) {
											cacheInvalidResolves++;
											return doRealResolve(
												itemCache,
												resolver,
												cacheResolveContext,
												request,
												done
											);
										}
										cachedResolves++;
										if (cacheResolveContext.missingDependencies) {
											addAllToSet(
												/** @type {Dependencies} */
												(cacheResolveContext.missingDependencies),
												snapshot.getMissingIterable()
											);
										}
										if (cacheResolveContext.fileDependencies) {
											addAllToSet(
												/** @type {Dependencies} */
												(cacheResolveContext.fileDependencies),
												snapshot.getFileIterable()
											);
										}
										if (cacheResolveContext.contextDependencies) {
											addAllToSet(
												/** @type {Dependencies} */
												(cacheResolveContext.contextDependencies),
												snapshot.getContextIterable()
											);
										}
										done(null, result);
									});
								} else {
									doRealResolve(
										itemCache,
										resolver,
										cacheResolveContext,
										request,
										done
									);
								}
							};
							itemCache.get(processCacheResult);
							if (withYield && callbacks === undefined) {
								callbacks = [callback];
								yields = [/** @type {Yield} */ (resolveContext.yield)];
								activeRequestsWithYield.set(identifier, [callbacks, yields]);
							} else if (!withYield && waiting === undefined) {
								waiting = [[callback, resolveContext]];
								activeRequests.set(identifier, waiting);
							}
						}
					);
				});
				return hook;
			}
		});
	}
}

module.exports = ResolverCachePlugin;
