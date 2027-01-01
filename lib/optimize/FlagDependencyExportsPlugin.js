/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { getValueKind, isInteropDefault } = require("../graph/interopIds");
const asyncLib = require("../util/async");
const { compareModulesByIdentifier } = require("../util/comparators");
const createHash = require("../util/createHash");
const Queue = require("./Queue");

/** @import Compiler, { MemCacheKey } from "../Compiler.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/**
 * @import Dependency, {
 * 	ExportSpec,
 * 	ExportsSpec,
 * 	ExportInfoName
 * } from "../graph/Dependency.js"
 */
/** @import ExportsInfo from "../graph/ExportsInfo.js" */
/** @typedef {InstanceType<typeof import("../graph/ExportsInfo.js").RestoreProvidedData>} RestoreProvidedData */
/** @import { HashFunction } from "../../declarations/WebpackOptions.js" */
/** @import LazyMake from "./LazyMake.js" */
/** @import Module from "../module/Module.js" */
/** @import { NormalModuleBuildInfo } from "../module/NormalModule.js" */

const PLUGIN_NAME = "FlagDependencyExportsPlugin";
const PLUGIN_LOGGER_NAME = `webpack.${PLUGIN_NAME}`;

/** @typedef {{ etag: string, data: RestoreProvidedData }} MemCacheEntry */
/** @typedef {{ hash: string | undefined, etag: string, data: RestoreProvidedData }} RememberedEntry */

/**
 * Etags of the value dependencies of built modules, which a build never changes once it recorded them.
 * @type {WeakMap<NonNullable<NormalModuleBuildInfo["valueDependencies"]>, string>}
 */
const valueDependencyEtags = new WeakMap();

/**
 * Cache key fragment for what changes provided exports without changing the
 * module's source: still-lazy barrel requests and DefinePlugin value versions.
 * @param {Module} module the module
 * @param {LazyMake} lazyMake the compilation's lazy make
 * @param {HashFunction} hashFunction hash function for long keys
 * @returns {string} etag for provided-exports mem/persistent cache, "" when neither applies
 */
const getProvidedExportsEtag = (module, lazyMake, hashFunction) => {
	const lazyRequests = lazyMake.getLazyRequests(module);
	/** @type {NormalModuleBuildInfo | undefined} */
	const buildInfo = module.buildInfo;
	const valueDependencies = buildInfo && buildInfo.valueDependencies;
	const hasValueDependencies =
		valueDependencies !== undefined && valueDependencies.size > 0;
	if (!lazyRequests) {
		if (!hasValueDependencies) return "";
		const known = valueDependencyEtags.get(valueDependencies);
		if (known !== undefined) return known;
	}
	/** @type {(string | string[] | undefined)[][]} */
	const valueEntries = [];
	if (hasValueDependencies) {
		const versions = valueDependencies;
		for (const key of [...versions.keys()].sort()) {
			const value = versions.get(key);
			// An absent version serializes as null, distinct from both other shapes
			valueEntries.push([
				key,
				value instanceof Set ? [...value].sort() : value
			]);
		}
	}
	// JSON, so a separator inside a request or a version cannot forge another entry
	const joined = JSON.stringify([
		lazyRequests ? [...lazyRequests] : [],
		valueEntries
	]);
	/** @type {string} */
	let etag = joined;
	if (joined.length >= 100) {
		const hash = createHash(hashFunction);
		hash.update(joined);
		etag = /** @type {string} */ (hash.digest("hex"));
	}
	if (!lazyRequests && hasValueDependencies) {
		valueDependencyEtags.set(valueDependencies, etag);
	}
	return etag;
};

class FlagDependencyExportsPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		/** @type {MemCacheKey<MemCacheEntry>} */
		const memCacheKey = this;
		// WHY: a watch rebuild that reuses the module graph keeps module objects,
		// so this answers what the cache answers for the same key, without asking
		// each of its stages for every module. Without a cache nothing is kept.
		/** @type {WeakMap<Module, RememberedEntry> | undefined} */
		const remembered = compiler.options.cache ? new WeakMap() : undefined;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const moduleGraph = compilation.moduleGraph;
			const cache = compilation.getCache(PLUGIN_NAME);
			const lazyMake = compilation._lazyMake;
			const hashFunction = compilation.options.output.hashFunction;
			compilation.hooks.finishModules.tapAsync(
				PLUGIN_NAME,
				(modules, callback) => {
					const logger = compilation.getLogger(PLUGIN_LOGGER_NAME);
					let statRestoredFromMemCache = 0;
					let statRestoredFromCache = 0;
					let statNoExports = 0;
					let statFlaggedUncached = 0;
					let statNotCached = 0;
					let statQueueItemsProcessed = 0;

					const { moduleMemCaches } = compilation;

					/** @type {Queue<Module>} */
					const queue = new Queue();
					/** @type {Set<Module>} */
					const modulesToAnalyse = new Set();

					// Step 1: Try to restore cached provided export info from cache
					logger.time("restore cached provided exports");
					asyncLib.each(
						modules,
						(module, callback) => {
							const exportsInfo = moduleGraph.getExportsInfo(module);
							// If the module doesn't have an exportsType, it's a module
							// without declared exports.
							if (
								(!module.buildMeta || !module.buildMeta.exportsType) &&
								exportsInfo.otherExportsInfo.provided !== null
							) {
								// It's a module without declared exports
								statNoExports++;
								exportsInfo.setHasProvideInfo();
								exportsInfo.setUnknownExportsProvided();
								return callback();
							}
							// If the module has no hash, it's uncacheable
							if (
								typeof (
									/** @type {NormalModuleBuildInfo} */ (module.buildInfo).hash
								) !== "string"
							) {
								statFlaggedUncached++;
								// Determined below, in a stable order
								modulesToAnalyse.add(module);
								exportsInfo.setHasProvideInfo();
								return callback();
							}
							const memCache = moduleMemCaches && moduleMemCaches.get(module);
							const memCacheEntry = memCache && memCache.get(memCacheKey);
							const etag = getProvidedExportsEtag(
								module,
								lazyMake,
								hashFunction
							);
							// validated by the still-lazy request keys: reference-change
							// detection cannot invalidate the mem cache while the un-lazied
							// connections are unsafe-cached, being skipped in the comparison
							if (memCacheEntry !== undefined && memCacheEntry.etag === etag) {
								statRestoredFromMemCache++;
								exportsInfo.restoreProvided(memCacheEntry.data);
								return callback();
							}
							const buildHash = /** @type {NormalModuleBuildInfo} */ (
								module.buildInfo
							).hash;
							const entry = remembered && remembered.get(module);
							if (
								entry !== undefined &&
								entry.hash === buildHash &&
								entry.etag === etag
							) {
								statRestoredFromCache++;
								exportsInfo.restoreProvided(entry.data);
								return callback();
							}
							cache.get(
								module.identifier(),
								`${buildHash}${etag ? `|${etag}` : ""}`,
								(
									err,
									/** @type {RestoreProvidedData | undefined} */ result
								) => {
									if (err) return callback(err);

									if (result !== undefined) {
										statRestoredFromCache++;
										if (remembered !== undefined) {
											remembered.set(module, {
												hash: buildHash,
												etag,
												data: result
											});
										}
										exportsInfo.restoreProvided(result);
									} else {
										statNotCached++;
										// Without cached info determine the exports below
										modulesToAnalyse.add(module);
										exportsInfo.setHasProvideInfo();
									}
									callback();
								}
							);
						},
						(/** @type {Error | null | undefined} */ err) => {
							logger.timeEnd("restore cached provided exports");
							if (err) return callback(err);

							// WHY: enqueueing at the branches above ordered the work by how
							// fast each cache lookup answered, letting the persistent cache
							// decide it. A module analyzed before the one it re-exports from
							// over-estimates its exports, and this loop can add exports info
							// but never retract it, so that over-estimate would survive. Sorted
							// roots and post-order visit each module after what it points at.
							/** @type {Set<Module>} */
							const visited = new Set();
							/** @type {Module[]} */
							const stack = [];
							/** @type {Set<Module>} */
							const expanded = new Set();
							for (const root of [...modulesToAnalyse].sort(
								compareModulesByIdentifier
							)) {
								if (visited.has(root)) continue;
								stack.push(root);
								while (stack.length > 0) {
									const current = stack[stack.length - 1];
									if (expanded.has(current)) {
										stack.pop();
										if (!visited.has(current)) {
											visited.add(current);
											if (modulesToAnalyse.has(current)) {
												queue.enqueue(current);
											}
										}
										continue;
									}
									expanded.add(current);
									for (const connection of moduleGraph.getOutgoingConnections(
										current
									)) {
										const target = connection.module;
										// A module restored from cache is already final, so
										// nothing has to be ordered before it and the walk stops
										// there - on an incremental build that is most of them.
										if (
											target !== undefined &&
											target !== null &&
											modulesToAnalyse.has(target) &&
											!expanded.has(target)
										) {
											stack.push(target);
										}
									}
								}
							}

							/** @type {Set<Module>} */
							const modulesToStore = new Set();

							/** @type {Map<Module, Set<Module>>} */
							const dependencies = new Map();

							/** @type {Module} */
							let module;

							/** @type {ExportsInfo} */
							let exportsInfo;

							/** @type {Map<Dependency, ExportsSpec>} */
							const exportsSpecsFromDependencies = new Map();

							let cacheable = true;
							let changed = false;

							/**
							 * Process dependencies block.
							 * @param {DependenciesBlock} depBlock the dependencies block
							 * @returns {void}
							 */
							const processDependenciesBlock = (depBlock) => {
								for (const dep of depBlock.dependencies) {
									processDependency(dep);
								}
								for (const block of depBlock.blocks) {
									processDependenciesBlock(block);
								}
							};

							/**
							 * Process dependency.
							 * @param {Dependency} dep the dependency
							 * @returns {void}
							 */
							const processDependency = (dep) => {
								const exportDesc = dep.getExports(moduleGraph);
								if (!exportDesc) return;
								exportsSpecsFromDependencies.set(dep, exportDesc);
							};

							/**
							 * Process exports spec.
							 * @param {Dependency} dep dependency
							 * @param {ExportsSpec} exportDesc info
							 * @returns {void}
							 */
							const processExportsSpec = (dep, exportDesc) => {
								const exports = exportDesc.exports;
								const globalCanMangle = exportDesc.canMangle;
								const globalFrom = exportDesc.from;
								const globalPriority = exportDesc.priority;
								const globalTerminalBinding =
									exportDesc.terminalBinding || false;
								const globalPure = exportDesc.isPure || false;
								const exportDeps = exportDesc.dependencies;
								for (const name of exportDesc.hideExports || []) {
									const exportInfo = exportsInfo.getExportInfo(name);
									exportInfo.unsetTarget(dep);
								}
								for (const name of exportDesc.ambiguousExports || []) {
									if (exportsInfo.addAmbiguousExport(name)) changed = true;
									// An import cycle can provide the name before the
									// conflicting source is known; retract it.
									const exportInfo = exportsInfo.getOwnExportInfo(name);
									exportInfo.unsetTarget(dep);
									if (exportInfo.provided !== false) {
										exportInfo.provided = false;
										changed = true;
									}
								}
								if (exports === true) {
									// unknown exports
									if (
										exportsInfo.setUnknownExportsProvided(
											globalCanMangle,
											exportDesc.excludeExports,
											globalFrom && dep,
											globalFrom,
											globalPriority
										)
									) {
										changed = true;
									}
								} else if (Array.isArray(exports)) {
									/**
									 * merge in new exports
									 * @param {ExportsInfo} exportsInfo own exports info
									 * @param {(ExportSpec | string)[]} exports list of exports
									 */
									const mergeExports = (exportsInfo, exports) => {
										for (const exportNameOrSpec of exports) {
											/** @type {ExportInfoName} */
											let name;
											let canMangle = globalCanMangle;
											let terminalBinding = globalTerminalBinding;
											let pure = globalPure;
											/** @type {ExportSpec["exports"]} */
											let exports;
											let from = globalFrom;
											/** @type {ExportSpec["export"]} */
											let fromExport;
											let priority = globalPriority;
											let hidden = false;
											/** @type {ExportSpec["inlined"]} */
											let inlined;
											if (typeof exportNameOrSpec === "string") {
												name = exportNameOrSpec;
											} else {
												name = exportNameOrSpec.name;
												if (exportNameOrSpec.canMangle !== undefined) {
													canMangle = exportNameOrSpec.canMangle;
												}
												if (exportNameOrSpec.export !== undefined) {
													fromExport = exportNameOrSpec.export;
												}
												if (exportNameOrSpec.exports !== undefined) {
													exports = exportNameOrSpec.exports;
												}
												if (exportNameOrSpec.from !== undefined) {
													from = exportNameOrSpec.from;
												}
												if (exportNameOrSpec.priority !== undefined) {
													priority = exportNameOrSpec.priority;
												}
												if (exportNameOrSpec.terminalBinding !== undefined) {
													terminalBinding = exportNameOrSpec.terminalBinding;
												}
												if (exportNameOrSpec.isPure !== undefined) {
													pure = exportNameOrSpec.isPure;
												}
												if (exportNameOrSpec.hidden !== undefined) {
													hidden = exportNameOrSpec.hidden;
												}
												if (exportNameOrSpec.inlined !== undefined) {
													inlined = exportNameOrSpec.inlined;
												}
											}
											// A nested exports info may already redirect to the target's;
											// following it would mark the name provided by the target module.
											const exportInfo = exportsInfo.getOwnExportInfo(name);

											if (
												exportInfo.provided === false ||
												exportInfo.provided === null
											) {
												exportInfo.provided = true;
												changed = true;
											}

											if (
												exportInfo.canMangleProvide !== false &&
												canMangle === false
											) {
												exportInfo.canMangleProvide = false;
												changed = true;
											}

											if (inlined !== undefined) {
												const prev = exportInfo.canInlineProvide;
												// Watch rebuilds keep ExportInfo; refresh when the constant changes
												if (prev === undefined || !prev.equals(inlined)) {
													exportInfo.canInlineProvide = inlined;
													changed = true;
												}
											}

											if (terminalBinding && !exportInfo.terminalBinding) {
												exportInfo.terminalBinding = true;
												changed = true;
											}

											if (pure && exportInfo.pureProvide !== true) {
												exportInfo.pureProvide = true;
												changed = true;
											}

											if (exports) {
												const nestedExportsInfo =
													exportInfo.createNestedExportsInfo();
												mergeExports(nestedExportsInfo, exports);
											}

											if (
												from &&
												(hidden
													? exportInfo.unsetTarget(dep)
													: exportInfo.setTarget(
															dep,
															from,
															fromExport === undefined ? [name] : fromExport,
															priority
														))
											) {
												changed = true;
											}

											// Recalculate target exportsInfo
											const target = exportInfo.getTarget(moduleGraph);
											/** @type {undefined | ExportsInfo} */
											let targetExportsInfo;
											if (target) {
												const targetModuleExportsInfo =
													moduleGraph.getExportsInfo(target.module);
												// The interop default is the whole module, whose
												// members are not known to be all it has.
												targetExportsInfo =
													target.export &&
													isInteropDefault(
														moduleGraph,
														target.connection,
														target.export
													)
														? undefined
														: targetModuleExportsInfo.getNestedExportsInfo(
																target.export
															);
												// add dependency for this module
												const set = dependencies.get(target.module);
												if (set === undefined) {
													dependencies.set(target.module, new Set([module]));
												} else {
													set.add(module);
												}
											}

											const valueKind =
												target && getValueKind(moduleGraph, target);
											if (exportInfo.valueKind !== valueKind) {
												exportInfo.valueKind = valueKind;
												changed = true;
											}

											if (exportInfo.exportsInfoOwned) {
												if (
													/** @type {ExportsInfo} */
													(exportInfo.exportsInfo).setRedirectNamedTo(
														targetExportsInfo
													)
												) {
													changed = true;
												}
											} else if (exportInfo.exportsInfo !== targetExportsInfo) {
												exportInfo.exportsInfo = targetExportsInfo;
												changed = true;
											}
										}
									};
									mergeExports(exportsInfo, exports);
								}
								// store dependencies
								if (exportDeps) {
									cacheable = false;
									for (const exportDependency of exportDeps) {
										// add dependency for this module
										const set = dependencies.get(exportDependency);
										if (set === undefined) {
											dependencies.set(exportDependency, new Set([module]));
										} else {
											set.add(module);
										}
									}
								}
							};

							const notifyDependencies = () => {
								const deps = dependencies.get(module);
								if (deps !== undefined) {
									for (const dep of deps) {
										queue.enqueue(dep);
									}
								}
							};

							logger.time("figure out provided exports");
							while (queue.length > 0) {
								module = /** @type {Module} */ (queue.dequeue());

								statQueueItemsProcessed++;

								exportsInfo = moduleGraph.getExportsInfo(module);

								cacheable = true;
								changed = false;

								exportsSpecsFromDependencies.clear();
								moduleGraph.freeze();
								processDependenciesBlock(module);
								moduleGraph.unfreeze();
								for (const [dep, exportsSpec] of exportsSpecsFromDependencies) {
									processExportsSpec(dep, exportsSpec);
								}

								if (cacheable) {
									modulesToStore.add(module);
								}

								if (changed) {
									notifyDependencies();
								}
							}
							logger.timeEnd("figure out provided exports");

							logger.log(
								`${Math.round(
									(100 * (statFlaggedUncached + statNotCached)) /
										(statRestoredFromMemCache +
											statRestoredFromCache +
											statNotCached +
											statFlaggedUncached +
											statNoExports)
								)}% of exports of modules have been determined (${statNoExports} no declared exports, ${statNotCached} not cached, ${statFlaggedUncached} flagged uncacheable, ${statRestoredFromCache} from cache, ${statRestoredFromMemCache} from mem cache, ${
									statQueueItemsProcessed - statNotCached - statFlaggedUncached
								} additional calculations due to dependencies)`
							);

							logger.time("store provided exports into cache");
							asyncLib.each(
								modulesToStore,
								(module, callback) => {
									if (
										typeof (
											/** @type {NormalModuleBuildInfo} */
											(module.buildInfo).hash
										) !== "string"
									) {
										// not cacheable
										return callback();
									}
									const cachedData = moduleGraph
										.getExportsInfo(module)
										.getRestoreProvidedData();
									const memCache =
										moduleMemCaches && moduleMemCaches.get(module);
									const etag = getProvidedExportsEtag(
										module,
										lazyMake,
										hashFunction
									);
									if (memCache) {
										/** @type {MemCacheEntry} */
										const entry = {
											etag,
											data: cachedData
										};
										memCache.set(memCacheKey, entry);
									}
									const buildHash = /** @type {NormalModuleBuildInfo} */ (
										module.buildInfo
									).hash;
									if (remembered !== undefined) {
										remembered.set(module, {
											hash: buildHash,
											etag,
											data: cachedData
										});
									}
									cache.store(
										module.identifier(),
										`${buildHash}${etag ? `|${etag}` : ""}`,
										cachedData,
										callback
									);
								},
								(/** @type {Error | null | undefined} */ err) => {
									logger.timeEnd("store provided exports into cache");
									callback(err);
								}
							);
						}
					);
				}
			);

			/** @type {WeakMap<Module, RestoreProvidedData>} */
			const providedExportsCache = new WeakMap();
			compilation.hooks.rebuildModule.tap(PLUGIN_NAME, (module) => {
				providedExportsCache.set(
					module,
					moduleGraph.getExportsInfo(module).getRestoreProvidedData()
				);
			});
			compilation.hooks.finishRebuildingModule.tap(PLUGIN_NAME, (module) => {
				moduleGraph.getExportsInfo(module).restoreProvided(
					/** @type {RestoreProvidedData} */
					(providedExportsCache.get(module))
				);
			});
		});
	}
}

module.exports = FlagDependencyExportsPlugin;
