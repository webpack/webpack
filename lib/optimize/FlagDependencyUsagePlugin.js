/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const Dependency = require("../graph/Dependency");
const { UsageState } = require("../graph/ExportsInfo");
const ModuleGraphConnection = require("../graph/ModuleGraphConnection");
const ArrayQueue = require("../util/ArrayQueue");
const TupleSet = require("../util/TupleSet");
const { getEntryRuntime, mergeRuntimeOwned } = require("../util/runtime");
const { STAGE_DEFAULT } = require("./OptimizationStages");
const TupleQueue = require("./TupleQueue");

/** @import Compiler from "../Compiler.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import { ExportInfoName, ReferencedExport, ReferencedExports } from "../graph/Dependency.js" */
/** @import ExportsInfo, { UsageStateType } from "../graph/ExportsInfo.js" */
/** @import Module from "../module/Module.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */

const {
	NO_EXPORTS_REFERENCED,
	EXPORTS_OBJECT_REFERENCED,
	EXPORTS_OBJECT_REFERENCED_MANGLEABLE
} = Dependency;

const PLUGIN_NAME = "FlagDependencyUsagePlugin";
const PLUGIN_LOGGER_NAME = `webpack.${PLUGIN_NAME}`;

// Hoisted stateless predicates for setUsedConditionally on the innermost
// used-export loop, so they aren't re-allocated per export.
/**
 * @param {UsageStateType} used usage state
 * @returns {boolean} whether unused
 */
const IS_UNUSED = (used) => used === UsageState.Unused;
/**
 * @param {UsageStateType} used usage state
 * @returns {boolean} whether not used
 */
const IS_NOT_USED = (used) => used !== UsageState.Used;

class FlagDependencyUsagePlugin {
	/**
	 * Creates an instance of FlagDependencyUsagePlugin.
	 * @param {boolean} global do a global analysis instead of per runtime
	 * @param {boolean=} mangleEscapingNamespaces keep exports mangleable when a module's namespace object escapes
	 */
	constructor(global, mangleEscapingNamespaces = false) {
		/** @type {boolean} */
		this.global = global;
		/** @type {boolean} */
		this.mangleEscapingNamespaces = mangleEscapingNamespaces;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const moduleGraph = compilation.moduleGraph;
			compilation.hooks.optimizeDependencies.tap(
				{ name: PLUGIN_NAME, stage: STAGE_DEFAULT },
				(modules) => {
					const logger = compilation.getLogger(PLUGIN_LOGGER_NAME);
					/** @type {Map<ExportsInfo, Module>} */
					const exportInfoToModuleMap = new Map();

					/**
					 * Returns the module owning an export of a nested exports info. A
					 * nested exports info redirecting to a module's exports owns only
					 * its own names, the rest belong to the redirect target.
					 * @param {ExportsInfo} exportsInfo nested exports info
					 * @param {ExportInfoName} name export name
					 * @returns {Module | undefined} the module owning the export
					 */
					const getExportOwnerModule = (exportsInfo, name) => {
						/** @type {ExportsInfo | undefined} */
						let current = exportsInfo;
						while (current !== undefined) {
							const owner = exportInfoToModuleMap.get(current);
							if (owner !== undefined) return owner;
							if (current._exports.has(name)) return;
							current = current._redirectTo;
						}
					};

					/** @type {TupleQueue<[Module], RuntimeSpec>} */
					const queue = new TupleQueue();

					/** @type {TupleSet<[Module], RuntimeSpec> | undefined} */
					let walkedSideEffectFreeModules;

					/** @type {TupleSet<[Module], RuntimeSpec> | undefined} */
					let usedNamespaces;
					/** @type {Map<Module, Module | null> | null} */
					let origins = null;
					/** @type {TupleSet<[Module], RuntimeSpec> | null} */
					let rawUsage = null;

					/**
					 * Process referenced module.
					 * @param {Module} module module to process
					 * @param {ReferencedExports} usedExports list of used exports
					 * @param {RuntimeSpec} runtime part of which runtime
					 * @returns {void}
					 */
					const processReferencedModule = (module, usedExports, runtime) => {
						const exportsInfo = moduleGraph.getExportsInfo(module);
						if (usedExports === EXPORTS_OBJECT_REFERENCED_MANGLEABLE) {
							const preserveNames =
								origins !== null && origins.get(module) === null;
							if (preserveNames) {
								if (rawUsage === null) rawUsage = new TupleSet();
								if (rawUsage.has(module, runtime)) return;
								rawUsage.add(module, runtime);
							}
							// The namespace object escapes through a reference codegen can
							// materialize, so with every export statically known they stay
							// mangleable rather than used-in-unknown-way.
							if (
								!preserveNames &&
								this.mangleEscapingNamespaces &&
								module.buildMeta &&
								module.buildMeta.exportsType === "namespace" &&
								exportsInfo.otherExportsInfo.provided === false
							) {
								// Export usage only grows during this pass and runtimes stay fixed.
								if (usedNamespaces === undefined) {
									usedNamespaces = new TupleSet();
								}
								if (usedNamespaces.has(module, runtime)) return;
								usedNamespaces.add(module, runtime);
								let changed = exportsInfo.setAllKnownExportsUsed(runtime);
								// The whole namespace object is observed as a value, so the
								// module must stay a real ES module namespace at runtime
								// (keep __esModule / the namespace object, i.e. `r()`).
								if (
									exportsInfo
										.getExportInfo("__esModule")
										.setUsed(UsageState.Used, runtime)
								) {
									changed = true;
								}
								// Exports must keep a real binding (not be inlined) so member
								// access on the namespace has ES namespace semantics, e.g.
								// `delete ns.x` hits a non-configurable property and throws.
								for (const exportInfo of exportsInfo.ownedExports) {
									exportInfo.canInlineUse = false;
								}
								if (changed) {
									queue.enqueue(module, runtime);
								}
							} else if (exportsInfo.setUsedInUnknownWay(runtime)) {
								queue.enqueue(module, runtime);
							}
							return;
						}
						if (usedExports.length > 0) {
							if (!module.buildMeta || !module.buildMeta.exportsType) {
								if (exportsInfo.setUsedWithoutInfo(runtime)) {
									queue.enqueue(module, runtime);
								}
								return;
							}
							for (const usedExportInfo of usedExports) {
								/** @type {string[]} */
								let usedExport;
								let canMangle = true;
								let canInline = true;
								/** @type {boolean | undefined} */
								let written;
								if (Array.isArray(usedExportInfo)) {
									usedExport = usedExportInfo;
								} else {
									usedExport = usedExportInfo.name;
									canMangle = usedExportInfo.canMangle !== false;
									canInline = usedExportInfo.canInline !== false;
									written = usedExportInfo.written;
								}
								if (usedExport.length === 0) {
									if (
										exportsInfo.setUsedInUnknownWay(runtime, written !== false)
									) {
										queue.enqueue(module, runtime);
									}
								} else {
									let currentExportsInfo = exportsInfo;
									for (let i = 0; i < usedExport.length; i++) {
										const exportInfo = currentExportsInfo.getExportInfo(
											usedExport[i]
										);
										if (!canMangle) {
											exportInfo.canMangleUse = false;
										}

										if (exportInfo.canInlineUse === undefined) {
											exportInfo.canInlineUse = canInline;
										} else if (!canInline) {
											exportInfo.canInlineUse = false;
										}
										const lastOne = i === usedExport.length - 1;
										// a first write re-reads the module, whose re-exports pass it on
										if (written === true && lastOne && !exportInfo.writtenUse) {
											exportInfo.writtenUse = true;
											const owner =
												currentExportsInfo === exportsInfo
													? module
													: getExportOwnerModule(
															currentExportsInfo,
															usedExport[i]
														);
											if (owner) queue.enqueue(owner, runtime);
										}
										if (!lastOne) {
											const nestedInfo = exportInfo.getNestedExportsInfo();
											if (nestedInfo) {
												if (
													exportInfo.setUsedConditionally(
														IS_UNUSED,
														UsageState.OnlyPropertiesUsed,
														runtime
													)
												) {
													const currentModule =
														currentExportsInfo === exportsInfo
															? module
															: getExportOwnerModule(
																	currentExportsInfo,
																	usedExport[i]
																);
													if (currentModule) {
														queue.enqueue(currentModule, runtime);
													}
												}
												const nestedModule = getExportOwnerModule(
													nestedInfo,
													usedExport[i + 1]
												);
												// Reading one name of a module without declared exports uses
												// them all, as a direct reference to it does.
												if (
													nestedModule !== undefined &&
													(!nestedModule.buildMeta ||
														!nestedModule.buildMeta.exportsType)
												) {
													if (
														moduleGraph
															.getExportsInfo(nestedModule)
															.setUsedWithoutInfo(runtime)
													) {
														queue.enqueue(nestedModule, runtime);
													}
													break;
												}
												currentExportsInfo = nestedInfo;
												continue;
											}
										}
										if (
											exportInfo.setUsedConditionally(
												IS_NOT_USED,
												UsageState.Used,
												runtime
											)
										) {
											const currentModule =
												currentExportsInfo === exportsInfo
													? module
													: getExportOwnerModule(
															currentExportsInfo,
															usedExport[i]
														);
											if (currentModule) {
												queue.enqueue(currentModule, runtime);
											}
										}
										break;
									}
								}
							}
						} else if (
							module.factoryMeta !== undefined &&
							module.factoryMeta.sideEffectFree
						) {
							// Nothing is used and the module has no side effects, so it is
							// not used for them either. An active connection still evaluates
							// it, so keep walking it to count the references it makes itself.
							if (walkedSideEffectFreeModules === undefined) {
								walkedSideEffectFreeModules = new TupleSet();
							}
							if (!walkedSideEffectFreeModules.has(module, runtime)) {
								walkedSideEffectFreeModules.add(module, runtime);
								queue.enqueue(module, runtime);
							}
						} else if (exportsInfo.setUsedForSideEffectsOnly(runtime)) {
							queue.enqueue(module, runtime);
						}
					};

					/**
					 * Processes the provided module.
					 * @param {DependenciesBlock} module the module
					 * @param {RuntimeSpec} runtime part of which runtime
					 * @returns {void}
					 */
					const processModule = (module, runtime) => {
						/** @typedef {Map<string, string[] | ReferencedExport>} ExportMaps */
						/** @type {Map<Module, ReferencedExports | ExportMaps>} */
						const map = new Map();
						// Modules whose whole namespace escapes but stays mangleable, kept
						// apart so specific member references are still merged and marked
						// used rather than dropped by the escape marker. Usually empty.
						/** @type {Set<Module> | undefined} */
						let mangleableEscapeModules;

						/** @type {ArrayQueue<DependenciesBlock>} */
						const queue = new ArrayQueue();
						queue.enqueue(module);
						for (;;) {
							const block = queue.dequeue();
							if (block === undefined) break;
							for (const b of block.blocks) {
								if (b.groupOptions && b.groupOptions.entryOptions) {
									processModule(
										b,
										this.global
											? undefined
											: b.groupOptions.entryOptions.runtime || undefined
									);
								} else {
									queue.enqueue(b);
								}
							}
							for (const dep of block.dependencies) {
								const connection = moduleGraph.getConnection(dep);
								if (!connection || !connection.module) {
									continue;
								}
								const activeState = connection.getActiveState(runtime);
								if (activeState === false) continue;
								const { module } = connection;
								if (activeState === ModuleGraphConnection.TRANSITIVE_ONLY) {
									processModule(module, runtime);
									continue;
								}
								const oldReferencedExports = map.get(module);
								if (oldReferencedExports === EXPORTS_OBJECT_REFERENCED) {
									continue;
								}
								const referencedExports =
									compilation.getDependencyReferencedExports(dep, runtime);
								// The non-mangleable whole-object reference is the most
								// conservative result and always wins.
								if (referencedExports === EXPORTS_OBJECT_REFERENCED) {
									map.set(module, EXPORTS_OBJECT_REFERENCED);
									if (mangleableEscapeModules) {
										mangleableEscapeModules.delete(module);
									}
									continue;
								}
								// A mangleable escape keeps the exports mangleable, applied after
								// the merge. It must not drop specific member references: each
								// still needs marking, or it renders as a bare `undefined`.
								if (
									referencedExports === EXPORTS_OBJECT_REFERENCED_MANGLEABLE
								) {
									if (this.mangleEscapingNamespaces) {
										if (origins === null) origins = new Map();
										const firstOrigin = origins.get(module);
										if (firstOrigin === undefined) {
											origins.set(module, connection.originModule);
										} else if (
											firstOrigin !== null &&
											firstOrigin !== connection.originModule
										) {
											origins.set(module, null);
										}
									}
									if (mangleableEscapeModules === undefined) {
										mangleableEscapeModules = new Set();
									}
									mangleableEscapeModules.add(module);
									continue;
								}
								if (
									oldReferencedExports === undefined ||
									oldReferencedExports === NO_EXPORTS_REFERENCED
								) {
									map.set(module, referencedExports);
								} else if (
									oldReferencedExports !== undefined &&
									referencedExports === NO_EXPORTS_REFERENCED
								) {
									// Nothing
								} else {
									/** @type {undefined | ExportMaps} */
									let exportsMap;
									if (Array.isArray(oldReferencedExports)) {
										exportsMap = new Map();
										for (const item of oldReferencedExports) {
											if (Array.isArray(item)) {
												exportsMap.set(item.join("\n"), item);
											} else {
												exportsMap.set(item.name.join("\n"), item);
											}
										}
										map.set(module, exportsMap);
									} else {
										exportsMap = oldReferencedExports;
									}
									for (const item of referencedExports) {
										if (Array.isArray(item)) {
											const key = item.join("\n");
											const oldItem = exportsMap.get(key);
											if (oldItem === undefined) {
												exportsMap.set(key, item);
											}
											// if oldItem is already an array we have to do nothing
											// if oldItem is an ReferencedExport object, we don't have to do anything
											// as canMangle defaults to true for arrays
										} else {
											const key = item.name.join("\n");
											const oldItem = exportsMap.get(key);
											if (oldItem === undefined || Array.isArray(oldItem)) {
												exportsMap.set(key, item);
											} else {
												// An unset flag means "allowed", so merge on `!== false`:
												// `undefined && false` reads back as allowed.
												exportsMap.set(key, {
													name: item.name,
													canMangle:
														item.canMangle !== false &&
														oldItem.canMangle !== false,
													canInline:
														item.canInline !== false &&
														oldItem.canInline !== false,
													written:
														item.written === true || oldItem.written === true
															? true
															: item.written === false &&
																  oldItem.written === false
																? false
																: undefined
												});
											}
										}
									}
								}
							}
						}

						for (const [module, referencedExports] of map) {
							if (Array.isArray(referencedExports)) {
								processReferencedModule(module, referencedExports, runtime);
							} else {
								processReferencedModule(
									module,
									[...referencedExports.values()],
									runtime
								);
							}
						}
						for (const module of mangleableEscapeModules || []) {
							processReferencedModule(
								module,
								EXPORTS_OBJECT_REFERENCED_MANGLEABLE,
								runtime
							);
						}
					};

					logger.time("initialize exports usage");
					for (const module of modules) {
						const exportsInfo = moduleGraph.getExportsInfo(module);
						exportInfoToModuleMap.set(exportsInfo, module);
						exportsInfo.setHasUseInfo();
					}
					logger.timeEnd("initialize exports usage");

					logger.time("trace exports usage in graph");

					/**
					 * Process entry dependency.
					 * @param {Dependency} dep dependency
					 * @param {RuntimeSpec} runtime runtime
					 */
					const processEntryDependency = (dep, runtime) => {
						const module = moduleGraph.getModule(dep);
						if (module) {
							processReferencedModule(module, NO_EXPORTS_REFERENCED, runtime);
						}
					};
					/** @type {RuntimeSpec} */
					let globalRuntime;
					for (const [
						entryName,
						{ dependencies: deps, includeDependencies: includeDeps, options }
					] of compilation.entries) {
						const runtime = this.global
							? undefined
							: getEntryRuntime(compilation, entryName, options);
						for (const dep of deps) {
							processEntryDependency(dep, runtime);
						}
						for (const dep of includeDeps) {
							processEntryDependency(dep, runtime);
						}
						globalRuntime = mergeRuntimeOwned(globalRuntime, runtime);
					}
					for (const dep of compilation.globalEntry.dependencies) {
						processEntryDependency(dep, globalRuntime);
					}
					for (const dep of compilation.globalEntry.includeDependencies) {
						processEntryDependency(dep, globalRuntime);
					}

					while (queue.length) {
						const [module, runtime] = /** @type {[Module, RuntimeSpec]} */ (
							queue.dequeue()
						);
						processModule(module, runtime);
					}
					logger.timeEnd("trace exports usage in graph");
				}
			);
		});
	}
}

module.exports = FlagDependencyUsagePlugin;
