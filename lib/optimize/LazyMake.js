/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const Dependency = require("../graph/Dependency");
const { hasSameInterop } = require("../graph/interopIds");
const isDependencyKind = require("../graph/isDependencyKind");
const memoize = require("../util/memoize");

const getLazyMakeMissingModuleError = memoize(() =>
	require("../errors/LazyMakeMissingModuleError")
);

/** @import Compilation, { DependencyConstructor } from "../Compilation.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import { DependencyLocation } from "../graph/Dependency.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import Module from "../module/Module.js" */
/** @import Generator from "../module/Generator.js" */
/** @import ModuleFactory from "../module/ModuleFactory.js" */

/**
 * Deferred dependencies sharing one request.
 * @typedef {object} DependencyGroup
 * @property {ModuleFactory} factory factory for the request
 * @property {Dependency[]} dependencies deferred dependencies of the request
 * @property {string | undefined} context request context
 */

/**
 * A deferred group to process now, with the barrel it belongs to.
 * @typedef {object} UnlazyDependencyInfo
 * @property {ModuleFactory} factory factory for the request
 * @property {Dependency[]} dependencies deferred dependencies of the request
 * @property {string | undefined} context request context
 * @property {Module} originModule the lazy barrel module
 */

/**
 * Per-module lazy barrel state.
 * @typedef {object} LazyMakeState
 * @property {Set<string> | true} forwardedIds export names requested so far, true for all
 * @property {LazyDependencies | undefined} lazyDependencies deferred dependencies, undefined until classified
 * @property {boolean} starReexportRequested whether a star re-export requested names from the module
 */

/**
 * Result of requesting names from a lazy barrel.
 * @typedef {object} CarriedLazyMake
 * @property {Dependency[]} lazyDependencies dependencies still deferred when make finished
 * @property {Dependency[]} lazyImportDeclarations deferred import declarations among them
 * @property {Module[]} lazyImportModules modules that deferred their import declarations
 * @property {Map<Module, string[] | undefined>} lazyRequests the requests each barrel still deferred, as `getLazyRequests` gave them
 * @property {Map<Module, LazyMakeState>} requests what importers requested from each barrel, its deferred dependencies left out
 */

/**
 * @typedef {object} LazyMakeRequest
 * @property {DependencyGroup[]} groups groups that must be processed now
 * @property {Set<string> | true | undefined} fallbackIds names only a star re-export may provide
 * @property {Module[] | undefined} fallbackTargets resolved star re-export targets to forward them to
 */

/**
 * @typedef {object} InteropTarget
 * @property {Module} module the module that isn't an ES module
 * @property {Module} originModule the module re-exporting it
 */

/**
 * @typedef {object} ModuleExportNames
 * @property {Set<string>} names names the module provides itself or re-exports by name
 * @property {boolean} dynamic whether it may provide any other name
 * @property {Module[]} starTargets resolved star re-export targets
 */

/** @type {Set<string>} */
const EMPTY_REQUESTS = new Set();

/** @type {WeakMap<ModuleGraph, LazyMake>} */
const lazyMakeByModuleGraph = new WeakMap();

/**
 * Returns whether the module is side-effect-free.
 * @param {Module} module the module
 * @returns {boolean} true, when side-effect-free
 */
const isSideEffectFree = (module) => {
	const factoryMeta = module.factoryMeta;
	return factoryMeta !== undefined && Boolean(factoryMeta.sideEffectFree);
};

/**
 * Returns the request key, matching the grouping of `processDependencyForResolving`.
 * @param {Dependency} dependency the dependency
 * @returns {string} request key
 */
const getRequestKey = (dependency) => {
	const resourceIdent = /** @type {string} */ (
		dependency.getResourceIdentifier()
	);
	const category = dependency.category;
	return category === Dependency.ESM_CATEGORY
		? resourceIdent
		: `${category}${resourceIdent}`;
};

/**
 * Returns the group key of a deferred import declaration, apart from re-exports of the same request.
 * Activating the import for a local export then leaves an unrequested re-export deferred, whatever the build order.
 * @param {Dependency} dependency the import declaration dependency
 * @returns {string} group key
 */
const getImportRequestKey = (dependency) =>
	`import ${getRequestKey(dependency)}`;

/**
 * Returns whether the re-export reads an `import defer` namespace, which `SideEffectsFlagPlugin` keeps on the barrel.
 * @param {Dependency} dependency the re-export dependency
 * @returns {boolean} true, when requesting it runs the barrel
 */
const isDeferredReexport = (dependency) =>
	isDependencyKind(dependency, "esm-import") &&
	ImportPhaseUtils.isDefer(dependency.phase);

/**
 * Returns true unless a name requested before classification runs the barrel.
 * Only a running barrel uses the import declarations, so it defers them until such a name is requested, whenever that request arrives.
 * @param {Set<string> | true | undefined} forwardedIds names requested before classification, undefined when none
 * @param {Set<string>} localIds locally provided export names
 * @param {Map<string, string> | undefined} deferredReexports names re-exported from an `import defer` namespace
 * @returns {boolean} true, when import declarations can be deferred
 */
const canLazyImports = (forwardedIds, localIds, deferredReexports) => {
	if (forwardedIds === undefined) return true;
	if (forwardedIds === true) return false;
	for (const id of forwardedIds) {
		if (localIds.has(id)) return false;
		if (deferredReexports !== undefined && deferredReexports.has(id)) {
			return false;
		}
	}
	return true;
};

/** Why a reused graph can't keep a barrel's deferred state, once something requests more from it. */
const KEPT_BARREL_REQUEST =
	"a module requests exports a kept side-effect-free module still defers";

/**
 * Merges requested names into the state and returns those not requested before.
 * @param {LazyMakeState} state the barrel state
 * @param {Set<string> | true} ids requested export names, true for all
 * @returns {Set<string> | true | undefined} new names, undefined when none
 */
const mergeForwardedIds = (state, ids) => {
	const forwardedIds = state.forwardedIds;
	if (forwardedIds === true) return;
	if (ids === true) {
		state.forwardedIds = true;
		return true;
	}
	/** @type {Set<string>} */
	const newIds = new Set();
	for (const id of ids) {
		if (forwardedIds.has(id)) continue;
		forwardedIds.add(id);
		newIds.add(id);
	}
	return newIds.size > 0 ? newIds : undefined;
};

/**
 * Deferred dependencies of a side-effect-free barrel and the export names activating them.
 */
class LazyDependencies {
	/**
	 * @param {Set<Dependency>} lazyDependencies the compilation's deferred dependencies
	 */
	constructor(lazyDependencies) {
		/** @type {Set<Dependency>} */
		this._dependencies = lazyDependencies;
		/** @type {Map<string, string | Set<string>> | undefined} export name -> request key(s) */
		this._forwardIdToRequest = undefined;
		/** @type {Map<string, DependencyGroup>} request key -> still-deferred group */
		this._requestToDepGroup = new Map();
		/** @type {Set<string> | undefined} star re-export requests */
		this._fallbackRequests = undefined;
		/** @type {Set<Module> | undefined} resolved star re-export targets */
		this._fallbackTargetModules = undefined;
	}

	/**
	 * Records a deferred dependency under its request key.
	 * @param {string} requestKey request key
	 * @param {Dependency} dependency dependency to defer
	 * @param {ModuleFactory} factory factory for the request
	 */
	addLazy(requestKey, dependency, factory) {
		let group = this._requestToDepGroup.get(requestKey);
		if (group === undefined) {
			group = { factory, dependencies: [], context: dependency.getContext() };
			this._requestToDepGroup.set(requestKey, group);
		}
		if (!group.dependencies.includes(dependency)) {
			group.dependencies.push(dependency);
		}
		this._dependencies.add(dependency);
	}

	/**
	 * Maps an export name to the request(s) needed to provide it.
	 * @param {string} id export name
	 * @param {string | Set<string>} requestKeys request key, or the lazy import requests of a local export
	 */
	addForwardId(id, requestKeys) {
		if (this._forwardIdToRequest === undefined) {
			this._forwardIdToRequest = new Map();
		}
		this._forwardIdToRequest.set(id, requestKeys);
	}

	/**
	 * Registers a star re-export request.
	 * @param {string} requestKey request key
	 */
	addFallback(requestKey) {
		if (this._fallbackRequests === undefined) {
			this._fallbackRequests = new Set();
		}
		this._fallbackRequests.add(requestKey);
	}

	/**
	 * Records a resolved star re-export target, so later names reach it without re-factorizing.
	 * @param {Module} module the target module
	 */
	addFallbackTarget(module) {
		if (this._fallbackRequests === undefined) return;
		if (this._fallbackTargetModules === undefined) {
			this._fallbackTargetModules = new Set();
		}
		this._fallbackTargetModules.add(module);
	}

	/**
	 * Returns whether a local export or named re-export provides the name.
	 * @param {string} id export name
	 * @returns {boolean} true, when the name does not need a star re-export
	 */
	isKnownId(id) {
		return (
			this._forwardIdToRequest !== undefined && this._forwardIdToRequest.has(id)
		);
	}

	/**
	 * Returns whether nothing is deferred.
	 * @returns {boolean} true, when no dependency is deferred
	 */
	isEmpty() {
		return this._requestToDepGroup.size === 0;
	}

	/**
	 * Returns the requests of the still-deferred groups.
	 * @returns {Iterable<string>} still-deferred requests
	 */
	getLazyRequests() {
		return this._requestToDepGroup.keys();
	}

	/**
	 * Activates ordinary imports that were deferred before a star re-export arrived.
	 * @param {Dependency[]} dependencies the barrel's dependencies
	 * @returns {DependencyGroup[]} activated groups
	 */
	activateImports(dependencies) {
		/** @type {DependencyGroup[]} */
		const groups = [];
		for (const dependency of dependencies) {
			if (
				dependency.lazyRole === Dependency.LAZY_IMPORT_DECLARATION &&
				this._dependencies.has(dependency)
			) {
				this._take(getImportRequestKey(dependency), groups);
			}
		}
		return groups;
	}

	/**
	 * Activates the deferred groups needed to provide newly requested export names.
	 * @param {Set<string> | true} ids newly requested export names, true for all
	 * @returns {LazyMakeRequest} activated groups and the names to forward to star targets
	 */
	request(ids) {
		/** @type {DependencyGroup[]} */
		const groups = [];
		/** @type {Set<string> | true | undefined} */
		let fallbackIds;
		if (ids === true) {
			for (const requestKey of this._requestToDepGroup.keys()) {
				this._take(requestKey, groups);
			}
			fallbackIds = true;
		} else {
			fallbackIds = this._takeIds(ids, groups);
		}
		const fallbackTargets =
			fallbackIds !== undefined && this._fallbackTargetModules !== undefined
				? [...this._fallbackTargetModules]
				: undefined;
		if (
			ids === true ||
			(this._requestToDepGroup.size === 0 &&
				this._fallbackRequests === undefined)
		) {
			this._release();
		}
		return { groups, fallbackIds, fallbackTargets };
	}

	/**
	 * Activates the groups providing `ids` and returns the names only a star re-export may provide.
	 * @param {Set<string>} ids requested export names
	 * @param {DependencyGroup[]} groups activated groups
	 * @returns {Set<string> | undefined} names no known export provides
	 */
	_takeIds(ids, groups) {
		/** @type {Set<string> | undefined} */
		let unknownIds;
		for (const id of ids) {
			const requestKeys =
				this._forwardIdToRequest === undefined
					? undefined
					: this._forwardIdToRequest.get(id);
			if (typeof requestKeys === "string") {
				this._take(requestKeys, groups);
			} else if (requestKeys !== undefined) {
				for (const requestKey of requestKeys) this._take(requestKey, groups);
			} else if (this._fallbackRequests !== undefined) {
				for (const requestKey of this._fallbackRequests) {
					this._take(requestKey, groups);
				}
				if (unknownIds === undefined) unknownIds = new Set();
				unknownIds.add(id);
			}
		}
		return unknownIds;
	}

	/**
	 * Activates a deferred group and appends it to `groups`.
	 * @param {string} requestKey request key
	 * @param {DependencyGroup[]} groups activated groups
	 */
	_take(requestKey, groups) {
		const group = this._requestToDepGroup.get(requestKey);
		if (group === undefined) return;
		this._requestToDepGroup.delete(requestKey);
		for (const dependency of group.dependencies) {
			this._dependencies.delete(dependency);
		}
		groups.push(group);
	}

	/**
	 * Releases the name lookups once nothing needs forwarding.
	 */
	_release() {
		this._forwardIdToRequest = undefined;
		this._fallbackRequests = undefined;
		this._fallbackTargetModules = undefined;
	}
}

/**
 * Defers dependencies of side-effect-free modules during make until a requested export needs them (lazy barrel optimization).
 */
class LazyMake {
	/**
	 * @param {Compilation} compilation the owning compilation
	 */
	constructor(compilation) {
		/** @type {Compilation} */
		this._compilation = compilation;
		/** @type {WeakMap<Module, LazyMakeState>} */
		this._modules = new WeakMap();
		/** @type {Set<Dependency>} */
		this._lazyDependencies = new Set();
		/** @type {Set<Module>} modules that deferred their import declarations */
		this._lazyImportModules = new Set();
		/** @type {Set<Dependency>} import declarations a barrel deferred and nothing processed since */
		this._lazyImportDeclarations = new Set();
		/** @type {Dependency[]} side-effect imports skipped during make */
		this._skippedImports = [];
		/** @type {Map<Dependency, (() => void)[]>} requested dependencies make has not connected yet, with who waits for each */
		this._connecting = new Map();
		/** @type {boolean} whether make finished, so nothing is deferred anymore */
		this._makeFinished = false;
		/** @type {boolean} whether make deferred a dependency, even one activated later */
		this.hasDeferred = false;
		/** @type {CarriedLazyMake | undefined} what make left deferred, for a build that reuses this graph */
		this.carried = undefined;
		/** @type {Map<Module, string[] | undefined> | undefined} still-deferred requests of barrels a reused graph kept */
		this._carriedLazyRequests = undefined;
		/** @type {Map<Module, LazyMakeState> | undefined} what importers requested from barrels a reused graph kept */
		this._carriedRequests = undefined;
		/** @type {string | undefined} why the kept barrels' deferred state can't give what a fresh build does */
		this.reuseConflict = undefined;
		// Provided exports allow redirection past the barrel.
		/** @type {boolean} */
		this._canLazyImports = Boolean(
			compilation.options.optimization.providedExports
		);
		lazyMakeByModuleGraph.set(compilation.moduleGraph, this);
	}

	/**
	 * Returns whether the lazy make of the module graph's compilation defers the dependency.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {Dependency} dependency the dependency
	 * @returns {boolean} true while deferred
	 */
	static isLazy(moduleGraph, dependency) {
		const lazyMake = lazyMakeByModuleGraph.get(moduleGraph);
		return lazyMake !== undefined && lazyMake.isLazy(dependency);
	}

	/**
	 * Releases all state; its last readers are the dependency templates during code generation.
	 */
	clear() {
		this._modules = new WeakMap();
		this._lazyDependencies = new Set();
		this._lazyImportModules.clear();
		this._lazyImportDeclarations = new Set();
		this._skippedImports = [];
	}

	/**
	 * Releases the per-module state only make reads; a module rebuilt later builds every dependency
	 * and a later request activates everything its barrel still defers.
	 */
	finishMake() {
		this._connectSkippedImports();
		if (this.hasDeferred && this._compilation._incremental !== undefined) {
			this.carried = this._carry();
		}
		this._modules = new WeakMap();
		this._connecting = new Map();
		this._carriedLazyRequests = undefined;
		this._carriedRequests = undefined;
		this._makeFinished = true;
	}

	/**
	 * Lists what make left deferred, as a build reusing this graph keeps the barrels without classifying them again.
	 * @returns {CarriedLazyMake} the deferred state
	 */
	_carry() {
		const { moduleGraph, modules, builtModules } = this._compilation;
		const restored = this._carriedLazyRequests !== undefined;
		/** @type {Map<Module, Set<Dependency>>} */
		const builtDependencies = new Map();
		/**
		 * Tells whether a dependency restored or recorded in this build still belongs to a module of the graph.
		 * @param {Dependency} dependency a deferred dependency
		 * @returns {boolean} false, when its module was dropped or rebuilt with new dependencies
		 */
		const isCurrent = (dependency) => {
			// WHY: without restored state, every record comes from this build
			if (!restored) return true;
			const parent = moduleGraph.getParentModule(dependency);
			if (parent === undefined || !modules.has(parent)) return false;
			if (!builtModules.has(parent)) return true;
			let dependencies = builtDependencies.get(parent);
			if (dependencies === undefined) {
				dependencies = new Set();
				/** @type {DependenciesBlock[]} */
				const blocks = [parent];
				for (let i = 0; i < blocks.length; i++) {
					for (const child of blocks[i].dependencies) dependencies.add(child);
					for (const block of blocks[i].blocks) blocks.push(block);
				}
				builtDependencies.set(parent, dependencies);
			}
			return dependencies.has(dependency);
		};
		/** @type {Dependency[]} */
		const lazyDependencies = [];
		/** @type {Map<Module, string[] | undefined>} */
		const lazyRequests = new Map();
		/** @type {Map<Module, LazyMakeState>} */
		const barrelRequests = new Map();
		for (const dependency of this._lazyDependencies) {
			if (!isCurrent(dependency)) continue;
			lazyDependencies.push(dependency);
			const barrel = /** @type {Module} */ (
				moduleGraph.getParentModule(dependency)
			);
			if (lazyRequests.has(barrel)) continue;
			const requests = this.getLazyRequests(barrel);
			lazyRequests.set(barrel, requests && [...requests]);
			barrelRequests.set(barrel, this._getRequests(barrel));
		}
		// WHY: a barrel that only star re-exports a deferring one forwards new
		// names to it, which it can't once kept, so its requests are carried too
		for (const barrel of barrelRequests.keys()) {
			for (const connection of moduleGraph.getIncomingConnections(barrel)) {
				const origin = connection.originModule;
				if (
					origin !== null &&
					!barrelRequests.has(origin) &&
					isSideEffectFree(origin) &&
					connection.dependency !== null &&
					connection.dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT
				) {
					barrelRequests.set(origin, this._getRequests(origin));
				}
			}
		}
		/** @type {Module[]} */
		const lazyImportModules = [];
		for (const module of this._lazyImportModules) {
			if (!restored || modules.has(module)) lazyImportModules.push(module);
		}
		return {
			lazyDependencies,
			lazyImportDeclarations: [...this._lazyImportDeclarations].filter(
				isCurrent
			),
			lazyImportModules,
			lazyRequests,
			requests: barrelRequests
		};
	}

	/**
	 * Lists what importers requested from a barrel, in this build or, for a kept barrel, in the builds before.
	 * @param {Module} barrel a barrel that defers dependencies
	 * @returns {LazyMakeState} the requests, without the deferred dependencies
	 */
	_getRequests(barrel) {
		let requests =
			this._carriedRequests === undefined
				? undefined
				: this._carriedRequests.get(barrel);
		if (requests === undefined) {
			requests = {
				forwardedIds: new Set(),
				lazyDependencies: undefined,
				starReexportRequested: false
			};
		}
		const state = this._modules.get(barrel);
		if (state !== undefined) {
			mergeForwardedIds(requests, state.forwardedIds);
			if (state.starReexportRequested) requests.starReexportRequested = true;
		}
		return requests;
	}

	/**
	 * Restores what the previous build left deferred in the barrels this build keeps.
	 * @param {CarriedLazyMake} carried the previous build's deferred state
	 */
	restore(carried) {
		for (const dependency of carried.lazyDependencies) {
			this._lazyDependencies.add(dependency);
		}
		for (const dependency of carried.lazyImportDeclarations) {
			this._lazyImportDeclarations.add(dependency);
		}
		for (const module of carried.lazyImportModules) {
			this._lazyImportModules.add(module);
		}
		this._carriedLazyRequests = carried.lazyRequests;
		this._carriedRequests = carried.requests;
		this.hasDeferred = true;
	}

	/**
	 * Connects each skipped side-effect import whose module a same-category dependency of its parent resolved.
	 * Lazy barrel may process the two apart, so this gives the graph they get when processed together.
	 */
	_connectSkippedImports() {
		const { moduleGraph } = this._compilation;
		// WHY: a fresh build connects these too, so a graph the next build reuses
		// may keep them; only what plugins connect after make blocks reuse.
		const changedAfterMake = moduleGraph._changedAfterMake;
		for (const dependency of this._skippedImports) {
			const parent = /** @type {Module} */ (
				moduleGraph.getParentModule(dependency)
			);
			const resourceIdentifier = dependency.getResourceIdentifier();
			for (const sibling of parent.dependencies) {
				if (
					sibling === dependency ||
					sibling.category !== dependency.category ||
					sibling.getResourceIdentifier() !== resourceIdentifier
				) {
					continue;
				}
				const module = moduleGraph.getModule(sibling);
				if (module === null) continue;
				moduleGraph.setResolvedModule(parent, dependency, module);
				this._lazyDependencies.delete(dependency);
				break;
			}
		}
		this._skippedImports = [];
		moduleGraph._changedAfterMake = changedAfterMake;
	}

	/**
	 * Returns whether the dependency is deferred, so its target module is not created.
	 * @param {Dependency} dependency the dependency
	 * @returns {boolean} true while deferred
	 */
	isLazy(dependency) {
		return this._lazyDependencies.has(dependency);
	}

	/**
	 * Skips dependencies that only evaluate a side-effect-free module, so the module is never built for them.
	 * @param {Module} module the module the dependencies resolved to, not built yet
	 * @param {Dependency[]} dependencies the dependencies that resolved to the module
	 * @returns {boolean} true, when the dependencies were skipped
	 */
	skipEsmSideEffectFreeImports(module, dependencies) {
		if (!isSideEffectFree(module) || !module.is("normal")) return false;
		for (const dependency of dependencies) {
			if (
				!isDependencyKind(dependency, "esm-side-effect-import") ||
				!ImportPhaseUtils.isEvaluation(dependency.phase) ||
				dependency.unusedSpecifiers !== undefined
			) {
				return false;
			}
		}
		const generator = /** @type {Generator} */ (module.generator);
		if (generator.getTypesDependOnIncomingConnections()) {
			return false;
		}
		this.hasDeferred = true;
		for (const dependency of dependencies) {
			this._lazyDependencies.add(dependency);
			// an activated import declaration skipped here is not missing
			this._lazyImportDeclarations.delete(dependency);
			this._skippedImports.push(dependency);
		}
		return true;
	}

	/**
	 * Returns the requests `module` still defers, for `FlagDependencyExportsPlugin`'s cache key.
	 * @param {Module} module the module
	 * @returns {Iterable<string> | undefined} still-deferred requests, if any
	 */
	getLazyRequests(module) {
		if (!isSideEffectFree(module)) return;
		const state = this._modules.get(module);
		const info = state === undefined ? undefined : state.lazyDependencies;
		if (info === undefined) {
			// a kept barrel isn't classified again; it defers what it did before
			return this._carriedLazyRequests === undefined
				? undefined
				: this._carriedLazyRequests.get(module);
		}
		if (info.isEmpty()) return;
		return info.getLazyRequests();
	}

	/**
	 * Reports each module a chunk includes while its import declarations are still deferred, as they would be missing at runtime.
	 * @param {ChunkGraph} chunkGraph the chunk graph of the compilation
	 */
	checkMissingModules(chunkGraph) {
		for (const module of this._lazyImportModules) {
			if (chunkGraph.getNumberOfModuleChunks(module) === 0) continue;
			/** @type {Set<string> | undefined} */
			let requests;
			/** @type {DependencyLocation | undefined} */
			let loc;
			for (const dependency of module.dependencies) {
				if (
					!this._lazyImportDeclarations.has(dependency) ||
					!this._lazyDependencies.has(dependency)
				) {
					continue;
				}
				if (requests === undefined) {
					requests = new Set();
					loc = dependency.loc;
				}
				if (isDependencyKind(dependency, "module-dependency")) {
					requests.add(dependency.userRequest);
				}
			}
			if (requests === undefined) continue;
			const LazyMakeMissingModuleError = getLazyMakeMissingModuleError();
			this._compilation.errors.push(
				new LazyMakeMissingModuleError(
					module,
					[...requests],
					/** @type {DependencyLocation} */ (loc)
				)
			);
		}
	}

	/**
	 * Defers the re-export targets of a side-effect-free module, replaying names requested earlier.
	 * @param {Module} module the module whose dependencies are processed
	 * @returns {boolean} true, when some dependencies were deferred
	 */
	classify(module) {
		if (this._makeFinished || !isSideEffectFree(module)) return false;
		const modules = this._modules;
		const state = modules.get(module);
		// A namespace request activates every dependency, including any added by a rebuild.
		if (state !== undefined && state.forwardedIds === true) return false;
		const info = this._createInfo(
			module,
			state === undefined ? undefined : state.forwardedIds,
			state !== undefined && state.starReexportRequested
		);
		if (info === undefined) {
			if (state !== undefined) modules.delete(module);
			return false;
		}
		if (state === undefined) {
			modules.set(module, {
				forwardedIds: new Set(),
				lazyDependencies: info,
				starReexportRequested: false
			});
			return true;
		}
		info.request(state.forwardedIds);
		state.lazyDependencies = info;
		return !info.isEmpty();
	}

	/**
	 * Requests the export names `dependencies` need from a lazy barrel.
	 * @param {Module} module the resolved module
	 * @param {Dependency[]} dependencies the dependencies that resolved to the module
	 * @returns {UnlazyDependencyInfo[] | undefined} deferred groups to process now, if any
	 */
	request(module, dependencies) {
		if (!isSideEffectFree(module)) return;
		if (this._makeFinished) return this._activateAll(module);
		const state = this._modules.get(module);
		const starReexportRequested = dependencies.some(
			(dependency) => dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT
		);
		if (starReexportRequested && this._carriedRequests !== undefined) {
			const carried = this._carriedRequests.get(module);
			if (carried !== undefined && !carried.starReexportRequested) {
				this.reuseConflict = KEPT_BARREL_REQUEST;
			}
		}
		if (starReexportRequested && state === undefined) {
			this._modules.set(module, {
				forwardedIds: new Set(),
				lazyDependencies: undefined,
				starReexportRequested: true
			});
		}
		if (starReexportRequested && state !== undefined) {
			state.starReexportRequested = true;
		}
		if (state !== undefined && state.forwardedIds === true) return;
		/** @type {UnlazyDependencyInfo[] | undefined} */
		let items;
		if (
			starReexportRequested &&
			!this._compilation.options.optimization.usedExports &&
			state !== undefined &&
			state.lazyDependencies !== undefined
		) {
			items = this._addGroups(
				module,
				state.lazyDependencies.activateImports(module.dependencies),
				items
			);
		}
		return this._requestWithIds(
			module,
			this._getRequestedIds(module, dependencies),
			items
		);
	}

	/**
	 * Requests the import declarations of each module that keeps running because a name requested from it can't be redirected past it:
	 * nothing provides the name, several star re-exports do, or interop may change its value.
	 * Only a settled make knows which names star re-exports provide.
	 * @returns {UnlazyDependencyInfo[] | undefined} deferred groups to process now, if any
	 */
	requestUnprovided() {
		const { moduleGraph } = this._compilation;
		/** @type {Map<Module, ModuleExportNames>} */
		const exportNames = new Map();
		/** @type {Map<Module, Map<string, InteropTarget | undefined>>} */
		const interopTargets = new Map();
		/** @type {Set<Module>} */
		const running = new Set();
		for (const module of this._lazyImportModules) {
			if (!this._hasLazyImports(module)) continue;
			if (this._mayKeepForInterop(module, interopTargets)) {
				running.add(module);
				continue;
			}
			/** @type {Set<string>} */
			const checkedIds = new Set();
			for (const connection of moduleGraph.getIncomingConnections(module)) {
				const { dependency } = connection;
				// a star re-export only forwards what its own module can't provide
				if (
					dependency === null ||
					dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT
				) {
					continue;
				}
				const id = dependency.forwardId;
				if (typeof id !== "string" || checkedIds.has(id)) continue;
				checkedIds.add(id);
				/** @type {Set<Module>} */
				const providers = new Set();
				this._collectProviders(module, id, exportNames, providers, new Set());
				if (providers.size !== 1) {
					running.add(module);
					break;
				}
			}
		}
		/** @type {UnlazyDependencyInfo[]} */
		const items = [];
		// a running module also runs its star re-export targets
		for (const module of running) {
			for (const target of this._getExportNames(module, exportNames)
				.starTargets) {
				running.add(target);
			}
			if (!this._hasLazyImports(module)) continue;
			const state = this._modules.get(module);
			if (state === undefined || state.lazyDependencies === undefined) {
				// a kept barrel isn't classified again, so it can't activate its imports
				this.reuseConflict = KEPT_BARREL_REQUEST;
				return;
			}
			for (const group of state.lazyDependencies.activateImports(
				module.dependencies
			)) {
				items.push({
					factory: group.factory,
					dependencies: group.dependencies,
					context: group.context,
					originModule: module
				});
			}
		}
		return items.length > 0 ? items : undefined;
	}

	/**
	 * Returns whether the module still defers an import declaration.
	 * @param {Module} module the module
	 * @returns {boolean} true, when it defers one
	 */
	_hasLazyImports(module) {
		if (!this._lazyImportModules.has(module)) return false;
		for (const dependency of module.dependencies) {
			if (
				this._lazyImportDeclarations.has(dependency) &&
				this._lazyDependencies.has(dependency)
			) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Returns whether `SideEffectsFlagPlugin` may keep the module, or a barrel star re-exporting it, as an importer
	 * can't read the same value past it. Exports aren't analyzed yet, so this may be true for a barrel it skips.
	 * @param {Module} module the module
	 * @param {Map<Module, Map<string, InteropTarget | undefined>>} interopTargets interop targets found so far, by barrel and name
	 * @returns {boolean} true, when it may be kept
	 */
	_mayKeepForInterop(module, interopTargets) {
		const { moduleGraph } = this._compilation;
		const barrels = new Set([module]);
		for (const barrel of barrels) {
			let targets = interopTargets.get(barrel);
			if (targets === undefined) {
				targets = new Map();
				interopTargets.set(barrel, targets);
			}
			for (const connection of moduleGraph.getIncomingConnections(barrel)) {
				const { dependency, originModule } = connection;
				if (dependency === null) continue;
				if (dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT) {
					if (originModule !== null) barrels.add(originModule);
					continue;
				}
				const id = dependency.forwardId;
				if (typeof id !== "string") continue;
				let target = targets.get(id);
				if (target === undefined && !targets.has(id)) {
					target = this._getInteropTarget(barrel, id, new Set());
					targets.set(id, target);
				}
				if (target === undefined) continue;
				if (
					!hasSameInterop(
						moduleGraph,
						target.module,
						target.originModule,
						originModule
					) ||
					this._isForwardingExports(target.module) ||
					(isDependencyKind(dependency, "esm-import-specifier") &&
						dependency.ids.includes("__esModule"))
				) {
					return true;
				}
			}
		}
		return false;
	}

	/**
	 * Follows re-exports of a name to the first module that isn't an ES module.
	 * @param {Module} module the module the name is requested from
	 * @param {string} id the export name
	 * @param {Set<Module>} visited modules already asked for a name
	 * @returns {InteropTarget | undefined} that module and the one re-exporting it, undefined when there is none
	 */
	_getInteropTarget(module, id, visited) {
		if (visited.has(module)) return;
		visited.add(module);
		const { moduleGraph } = this._compilation;
		/** @type {Dependency[]} */
		let reexports = [];
		for (const dependency of module.dependencies) {
			const role = dependency.lazyRole;
			if (role === Dependency.LAZY_STAR_REEXPORT) {
				reexports.push(dependency);
			} else if (dependency.lazyName === id) {
				if (role === Dependency.LAZY_LOCAL_EXPORT) return;
				if (role === Dependency.LAZY_NAMED_REEXPORT) {
					reexports = [dependency];
					break;
				}
			}
		}
		for (const dependency of reexports) {
			const target = moduleGraph.getModule(dependency);
			if (target === null) continue;
			const { buildMeta } = target;
			if (!buildMeta || buildMeta.exportsType !== "namespace") {
				return { module: target, originModule: module };
			}
			const targetId =
				dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT
					? id
					: dependency.forwardId;
			if (typeof targetId !== "string") continue;
			const found = this._getInteropTarget(target, targetId, visited);
			if (found !== undefined) return found;
		}
	}

	/**
	 * Returns whether the module can be skipped in favor of a module it re-exports, as `exports.x = require("x")` does.
	 * @param {Module} module the module
	 * @returns {boolean} true, when a read may continue past it
	 */
	_isForwardingExports(module) {
		if (!isSideEffectFree(module)) return false;
		const { moduleGraph } = this._compilation;
		return module.dependencies.some((dependency) => {
			const spec = dependency.getExports(moduleGraph);
			return (
				spec !== undefined &&
				(spec.from !== undefined ||
					(Array.isArray(spec.exports) &&
						spec.exports.some(
							(item) => typeof item !== "string" && item.from !== undefined
						)))
			);
		});
	}

	/**
	 * Collects the modules that may provide the name when it is requested from `module`, stopping at the second one.
	 * @param {Module} module the module
	 * @param {string} id the export name
	 * @param {Map<Module, ModuleExportNames>} exportNames export names collected so far
	 * @param {Set<Module>} providers providers found so far
	 * @param {Set<Module>} visited modules already asked for the name
	 * @returns {void}
	 */
	_collectProviders(module, id, exportNames, providers, visited) {
		if (visited.has(module)) return;
		visited.add(module);
		const { names, dynamic, starTargets } = this._getExportNames(
			module,
			exportNames
		);
		if (dynamic || names.has(id)) {
			providers.add(module);
			return;
		}
		// `export *` never provides the default export
		if (id === "default") return;
		for (const target of starTargets) {
			if (providers.size > 1) return;
			this._collectProviders(target, id, exportNames, providers, visited);
		}
	}

	/**
	 * Returns the export names of a built module, before exports are analyzed.
	 * @param {Module} module the module
	 * @param {Map<Module, ModuleExportNames>} exportNames export names collected so far
	 * @returns {ModuleExportNames} its export names
	 */
	_getExportNames(module, exportNames) {
		const known = exportNames.get(module);
		if (known !== undefined) return known;
		const { moduleGraph } = this._compilation;
		const { buildMeta } = module;
		/** @type {ModuleExportNames} */
		const result = {
			names: new Set(),
			dynamic: !buildMeta || !buildMeta.exportsType,
			starTargets: []
		};
		exportNames.set(module, result);
		for (const dependency of module.dependencies) {
			const role = dependency.lazyRole;
			if (role === Dependency.LAZY_STAR_REEXPORT) {
				const target = moduleGraph.getModule(dependency);
				if (target !== null) result.starTargets.push(target);
				continue;
			}
			if (
				role === Dependency.LAZY_LOCAL_EXPORT ||
				role === Dependency.LAZY_NAMED_REEXPORT
			) {
				const name = dependency.lazyName;
				if (typeof name === "string") result.names.add(name);
				continue;
			}
			if (role === Dependency.LAZY_IMPORT_DECLARATION) continue;
			const spec = dependency.getExports(moduleGraph);
			if (!spec) continue;
			if (!Array.isArray(spec.exports)) {
				result.dynamic = true;
				continue;
			}
			for (const item of spec.exports) {
				result.names.add(typeof item === "string" ? item : item.name);
			}
		}
		return result;
	}

	/**
	 * Activates every dependency the barrel, and each barrel behind its resolved star re-exports, still defers.
	 * Serves a request arriving after make released the names it would need.
	 * @param {Module} module the lazy barrel module
	 * @returns {UnlazyDependencyInfo[] | undefined} deferred groups to process now, if any
	 */
	_activateAll(module) {
		const { moduleGraph } = this._compilation;
		/** @type {UnlazyDependencyInfo[]} */
		const items = [];
		/** @type {Set<Module>} */
		const visited = new Set();
		/** @type {Module[]} */
		const barrels = [module];
		for (const barrel of barrels) {
			if (visited.has(barrel)) continue;
			visited.add(barrel);
			/** @type {Map<string, UnlazyDependencyInfo> | undefined} */
			let groups;
			for (const dependency of barrel.dependencies) {
				if (!this._lazyDependencies.has(dependency)) {
					// a star re-export forwards names its target may still defer
					if (dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT) {
						const target = moduleGraph.getModule(dependency);
						if (target !== null && isSideEffectFree(target)) {
							barrels.push(target);
						}
					}
					continue;
				}
				const factory = this._getDepFactory(dependency);
				if (factory === undefined) continue;
				this._lazyDependencies.delete(dependency);
				const requestKey =
					dependency.lazyRole === Dependency.LAZY_IMPORT_DECLARATION
						? getImportRequestKey(dependency)
						: getRequestKey(dependency);
				if (groups === undefined) groups = new Map();
				const group = groups.get(requestKey);
				if (group === undefined) {
					groups.set(requestKey, {
						factory,
						dependencies: [dependency],
						context: dependency.getContext(),
						originModule: barrel
					});
				} else {
					group.dependencies.push(dependency);
				}
			}
			if (groups !== undefined) {
				for (const group of groups.values()) items.push(group);
			}
		}
		return items.length > 0 ? items : undefined;
	}

	/**
	 * Queues the deferred groups a single dependency requests from a lazy barrel.
	 * @param {Module} module the resolved module of the dependency
	 * @param {Dependency} dependency the requesting dependency
	 * @param {{ factory: ModuleFactory, dependencies: Dependency[], context: string | undefined, originModule: Module | null }[]} sortedDependencies item list to append to
	 */
	unlazyForDependency(module, dependency, sortedDependencies) {
		const unlazyItems = this.request(module, [dependency]);
		if (unlazyItems === undefined) return;
		for (const item of unlazyItems) sortedDependencies.push(item);
	}

	/**
	 * Collects the deferrable dependencies of a side-effect-free module.
	 * @param {Module} module the module
	 * @param {Set<string> | true | undefined} forwardedIds names requested before classification
	 * @param {boolean} starReexportRequested whether a star re-export requested names
	 * @returns {LazyDependencies | undefined} deferral info, undefined when nothing is deferrable
	 */
	_createInfo(module, forwardedIds, starReexportRequested) {
		const dependencies = module.dependencies;
		/** @type {LazyDependencies | undefined} */
		let info;
		/** @type {Set<string>} */
		const localIds = new Set();
		let hasFallbackStarReexport = false;
		/** @type {Map<string, string> | undefined} export name -> request key */
		let deferredReexports;

		// re-export starts deferred and this compilation's requests activate the ones it needs
		for (const dep of dependencies) {
			const role = dep.lazyRole;
			if (role === Dependency.LAZY_LOCAL_EXPORT) {
				const name = dep.lazyName;
				if (typeof name === "string") localIds.add(name);
				continue;
			}
			if (
				role === undefined ||
				role === null ||
				role === Dependency.LAZY_IMPORT_DECLARATION
			) {
				continue;
			}
			const factory = this._getDepFactory(dep);
			if (factory === undefined) continue;
			const requestKey = getRequestKey(dep);
			if (info === undefined) {
				info = new LazyDependencies(this._lazyDependencies);
			}
			info.addLazy(requestKey, dep, factory);
			this.hasDeferred = true;
			if (role === Dependency.LAZY_NAMED_REEXPORT) {
				const name = /** @type {string} */ (dep.lazyName);
				info.addForwardId(name, requestKey);
				if (isDeferredReexport(dep)) {
					if (deferredReexports === undefined) deferredReexports = new Map();
					deferredReexports.set(name, requestKey);
				}
			} else if (role === Dependency.LAZY_STAR_REEXPORT) {
				info.addFallback(requestKey);
				hasFallbackStarReexport = true;
			}
		}

		// import declarations
		/** @type {Set<string> | undefined} */
		let importRequests;
		let canDeferImports = this._canLazyImports;
		if (
			!this._compilation.options.optimization.usedExports &&
			starReexportRequested
		) {
			canDeferImports = false;
		}
		if (
			canDeferImports &&
			canLazyImports(forwardedIds, localIds, deferredReexports)
		) {
			for (const dep of dependencies) {
				if (dep.lazyRole !== Dependency.LAZY_IMPORT_DECLARATION) continue;
				const factory = this._getDepFactory(dep);
				if (factory === undefined) continue;
				const requestKey = getImportRequestKey(dep);
				if (info === undefined) {
					info = new LazyDependencies(this._lazyDependencies);
				}
				info.addLazy(requestKey, dep, factory);
				this.hasDeferred = true;
				this._lazyImportDeclarations.add(dep);
				if (importRequests === undefined) importRequests = new Set();
				importRequests.add(requestKey);
			}
			if (importRequests !== undefined) this._lazyImportModules.add(module);
		}

		if (info === undefined) return;

		if (importRequests !== undefined && deferredReexports !== undefined) {
			for (const [id, requestKey] of deferredReexports) {
				info.addForwardId(id, new Set([...importRequests, requestKey]));
			}
		}

		// local exports: known names, so they skip the star fallback but active the deferred imports
		if (hasFallbackStarReexport || importRequests !== undefined) {
			const requests =
				importRequests === undefined ? EMPTY_REQUESTS : importRequests;
			for (const id of localIds) info.addForwardId(id, requests);
		}
		return info;
	}

	/**
	 * Returns the factory of a dependency the barrel can defer.
	 * @param {Dependency} dependency the dependency
	 * @returns {ModuleFactory | undefined} factory, undefined when not deferrable
	 */
	_getDepFactory(dependency) {
		if (dependency.getResourceIdentifier() === null) return;
		return this._compilation.dependencyFactories.get(
			/** @type {DependencyConstructor} */ (dependency.constructor)
		);
	}

	/**
	 * Collects the export names `dependencies` request from `module`, registering star re-export targets.
	 * @param {Module} module the module the dependencies resolved to
	 * @param {Dependency[]} dependencies the dependencies that resolved to the module
	 * @returns {Set<string> | true} requested export names, true for all
	 */
	_getRequestedIds(module, dependencies) {
		/** @type {Set<string>} */
		const ids = new Set();
		for (const dependency of dependencies) {
			// star re-export: take the barrel's names
			if (dependency.lazyRole === Dependency.LAZY_STAR_REEXPORT) {
				const parent =
					this._compilation.moduleGraph.getParentModule(dependency);
				const parentState =
					parent === undefined ? undefined : this._modules.get(parent);
				if (parentState !== undefined) {
					const parentInfo = parentState.lazyDependencies;
					if (parentInfo !== undefined) parentInfo.addFallbackTarget(module);
					if (parentState.forwardedIds === true) return true;
					// a name the barrel provides itself never comes from `export *`
					for (const id of parentState.forwardedIds) {
						if (parentInfo !== undefined && parentInfo.isKnownId(id)) continue;
						ids.add(id);
					}
					continue;
				}
			}
			const id = dependency.forwardId;
			if (id === true) return true;
			// undefined on custom dependency types not extending the base Dependency
			if (typeof id === "string") ids.add(id);
		}
		return ids;
	}

	/**
	 * Adds activated groups to the items to process, and records their dependencies until `settle`.
	 * @param {Module} module the barrel
	 * @param {DependencyGroup[]} groups activated groups
	 * @param {UnlazyDependencyInfo[] | undefined} items items collected so far
	 * @returns {UnlazyDependencyInfo[] | undefined} items to process, if any
	 */
	_addGroups(module, groups, items) {
		for (const { factory, dependencies, context } of groups) {
			for (const dependency of dependencies) {
				this._connecting.set(dependency, []);
			}
			if (items === undefined) items = [];
			items.push({ factory, dependencies, context, originModule: module });
		}
		return items;
	}

	/**
	 * Notes that make connected the dependencies, or failed to.
	 * @param {Dependency[]} dependencies the dependencies
	 */
	settle(dependencies) {
		if (this._connecting.size === 0) return;
		for (const dependency of dependencies) {
			const waiting = this._connecting.get(dependency);
			if (waiting === undefined) continue;
			this._connecting.delete(dependency);
			for (const callback of waiting) callback();
		}
	}

	/**
	 * Waits until everything requested from the module so far is connected.
	 * @param {Module} module the module
	 * @param {() => void} callback callback
	 */
	waitForRequested(module, callback) {
		if (this._connecting.size !== 0) {
			for (const dependency of module.dependencies) {
				const waiting = this._connecting.get(dependency);
				if (waiting !== undefined) {
					waiting.push(() => this.waitForRequested(module, callback));
					return;
				}
			}
		}
		callback();
	}

	/**
	 * Returns whether a barrel among the modules was requested more from since the modules were collected.
	 * @param {Set<Module>} modules modules collected with everything they reference
	 * @returns {boolean} true, when they miss a module the barrel references or is about to
	 */
	hasConnectedMore(modules) {
		const { moduleGraph } = this._compilation;
		for (const module of modules) {
			const state = this._modules.get(module);
			if (state === undefined || state.lazyDependencies === undefined) continue;
			for (const dependency of module.dependencies) {
				if (this._connecting.has(dependency)) return true;
			}
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				if (!modules.has(connection.module)) return true;
			}
		}
		return false;
	}

	/**
	 * Requests names from a module and collects the groups they activate, following resolved star re-exports.
	 * @param {Module} module the resolved module
	 * @param {Set<string> | true} ids requested export names, true for all
	 * @param {UnlazyDependencyInfo[] | undefined} items items collected so far
	 * @returns {UnlazyDependencyInfo[] | undefined} items to process, if any
	 */
	_requestWithIds(module, ids, items) {
		if (!isSideEffectFree(module)) return items;

		if (ids !== true && ids.size === 0) return items;
		if (this._carriedRequests !== undefined) {
			const carried = this._carriedRequests.get(module);
			// a kept barrel isn't classified again, so it can't activate new names
			if (carried !== undefined && mergeForwardedIds(carried, ids)) {
				this.reuseConflict = KEPT_BARREL_REQUEST;
			}
		}
		const state = this._modules.get(module);
		if (state === undefined) {
			// replayed by classify; copied since star re-exports pass the barrel's own set
			this._modules.set(module, {
				forwardedIds: ids === true ? true : new Set(ids),
				lazyDependencies: undefined,
				starReexportRequested: false
			});
			return items;
		}
		const newIds = mergeForwardedIds(state, ids);
		const info = state.lazyDependencies;
		if (newIds === undefined || info === undefined) return items;
		const { groups, fallbackIds, fallbackTargets } = info.request(newIds);
		items = this._addGroups(module, groups, items);
		if (fallbackTargets !== undefined) {
			for (const target of fallbackTargets) {
				items = this._requestWithIds(
					target,
					/** @type {Set<string> | true} */ (fallbackIds),
					items
				);
			}
		}
		return items;
	}
}

module.exports = LazyMake;
