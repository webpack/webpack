/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const SortableSet = require("../util/SortableSet");
const WeakTupleMap = require("../util/WeakTupleMap");
const { sortWithSourceOrder } = require("../util/comparators");
const { deprecate } = require("../util/deprecation");
const ExportsInfo = require("./ExportsInfo");

const { UsageState } = ExportsInfo;

const ModuleGraphConnection = require("./ModuleGraphConnection");
const isDependencyKind = require("./isDependencyKind");

/** @import { ModuleMemCaches } from "../Compilation.js" */
/** @import { MemCache } from "../Compiler.js" */
/** @import { TupleElement } from "../util/WeakTupleMap.js" */
/** @import DependenciesBlock from "./DependenciesBlock.js" */
/** @import Dependency, { ExportInfoName } from "./Dependency.js" */
/** @typedef {InstanceType<typeof import("./ExportsInfo.js").ExportInfo>} ExportInfo */
/** @import Module from "../module/Module.js" */
/** @import ModuleProfile from "../module/ModuleProfile.js" */
/** @import RequestShortener from "../util/RequestShortener.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import ESMImportSideEffectDependency from "../dependencies/esm/ESMImportSideEffectDependency.js" */
/**
 * @import ESMImportSpecifierDependency, {
 * 	idsSymbol as ESMImportSpecifierDependencyIDsSymbol
 * } from "../dependencies/esm/ESMImportSpecifierDependency.js"
 */
/** @import { DependencySourceOrder } from "../util/comparators.js" */
/** @import { LinkedBinding } from "../esm/linkedBindings.js" */

/**
 * Defines the optimization bailout function callback.
 * @callback OptimizationBailoutFunction
 * @param {RequestShortener} requestShortener
 * @returns {string}
 */

/** @type {Iterable<ModuleGraphConnection>} */
const EMPTY_SET = new Set();

/**
 * Gets connections by key.
 * @template {Module | null | undefined} T
 * @param {Iterable<ModuleGraphConnection>} set input
 * @param {(connection: ModuleGraphConnection) => T} getKey function to extract key from connection
 * @returns {ReadonlyMap<T, ReadonlyArray<ModuleGraphConnection>>} mapped by key
 */
const getConnectionsByKey = (set, getKey) => {
	/** @type {Map<T, ModuleGraphConnection[]>} */
	const map = new Map();
	/** @type {T | 0} */
	let lastKey = 0;
	/** @type {ModuleGraphConnection[] | undefined} */
	let lastList;
	for (const connection of set) {
		const key = getKey(connection);
		if (lastKey === key) {
			/** @type {ModuleGraphConnection[]} */
			(lastList).push(connection);
		} else {
			lastKey = key;
			const list = map.get(key);
			if (list !== undefined) {
				lastList = list;
				list.push(connection);
			} else {
				const list = [connection];
				lastList = list;
				map.set(key, list);
			}
		}
	}
	return map;
};

/**
 * Gets connections by origin module.
 * @param {Iterable<ModuleGraphConnection>} set input
 * @returns {ReadonlyMap<Module | undefined | null, ReadonlyArray<ModuleGraphConnection>>} mapped by origin module
 */
const getConnectionsByOriginModule = (set) =>
	getConnectionsByKey(set, (connection) => connection.originModule);

/**
 * Gets connections by module.
 * @param {Iterable<ModuleGraphConnection>} set input
 * @returns {ReadonlyMap<Module | undefined, ReadonlyArray<ModuleGraphConnection>>} mapped by module
 */
const getConnectionsByModule = (set) =>
	getConnectionsByKey(set, (connection) => connection.module);

/**
 * Gets synthetic connections, retaining their mutable explanations.
 * @param {Iterable<ModuleGraphConnection>} connections incoming connections
 * @returns {ModuleGraphConnection[]} synthetic reasons
 */
const getExtraReasons = (connections) => {
	/** @type {ModuleGraphConnection[]} */
	const reasons = [];
	for (const connection of connections) {
		if (connection.originModule === null && connection.dependency === null) {
			reasons.push(connection);
		}
	}
	return reasons;
};

/**
 * What a module's incoming connections cache: them by origin module, and the
 * synthetic ones.
 * @typedef {ReadonlyMap<Module | undefined | null, ReadonlyArray<ModuleGraphConnection>> | ModuleGraphConnection[]} IncomingConnectionsCache
 */
/** @typedef {SortableSet<ModuleGraphConnection, IncomingConnectionsCache>} IncomingConnections */
/** @typedef {SortableSet<ModuleGraphConnection, ReadonlyMap<Module | undefined, ReadonlyArray<ModuleGraphConnection>>>} OutgoingConnections */
/** @typedef {Module | null | undefined} Issuer */
/** @typedef {(string | OptimizationBailoutFunction)[]} OptimizationBailouts */

class ModuleGraphModule {
	constructor() {
		/** @type {IncomingConnections} */
		this.incomingConnections = new SortableSet();
		/** @type {OutgoingConnections | undefined} */
		this.outgoingConnections = undefined;
		/** @type {Issuer} */
		this.issuer = undefined;
		/** @type {OptimizationBailouts} */
		this.optimizationBailout = [];
		/** @type {ExportsInfo} */
		this.exports = new ExportsInfo();
		/** @type {number | null} */
		this.preOrderIndex = null;
		/** @type {number | null} */
		this.postOrderIndex = null;
		/** @type {number | null} */
		this.depth = null;
		/** @type {ModuleProfile | undefined} */
		this.profile = undefined;
		/** @type {boolean} */
		this.async = false;
		/** @type {ModuleGraphConnection[] | undefined} */
		this._unassignedConnections = undefined;
		// WHY: a fork adds far more incoming connections than a rebuild reads;
		// an array costs less than the set until the first read moves them in.
		// While it is set, `incomingConnections` is empty.
		/** @type {ModuleGraphConnection[] | undefined} */
		this._pendingIncomingConnections = undefined;
		/**
		 * how many connections were removed from the pending ones since a fork left them
		 * @type {number}
		 */
		this._pendingRemovals = 0;
		/**
		 * whether a read returned `incomingConnections`, which a fork then adds to directly
		 * @type {boolean}
		 */
		this._incomingConnectionsRead = false;
	}
}

// each removal from the pending connections walks them, as a read moving them in does
const MAX_PENDING_REMOVALS = 4;

/**
 * Returns a module's incoming connections, moving in those a fork left pending first.
 * @param {ModuleGraphModule} mgm the module's records
 * @returns {IncomingConnections} the incoming connections
 */
const incomingConnectionsOf = (mgm) => {
	const pending = mgm._pendingIncomingConnections;
	const connections = mgm.incomingConnections;
	if (pending !== undefined) {
		mgm._pendingIncomingConnections = undefined;
		for (let i = 0; i < pending.length; i++) connections.add(pending[i]);
	}
	mgm._incomingConnectionsRead = true;
	return connections;
};

/**
 * Adds an incoming connection after the others, leaving those a fork left pending unread.
 * @param {ModuleGraphModule} mgm the target module's records
 * @param {ModuleGraphConnection} connection the connection
 * @returns {void}
 */
const addIncomingConnection = (mgm, connection) => {
	const pending = mgm._pendingIncomingConnections;
	if (pending !== undefined) {
		pending.push(connection);
	} else {
		mgm.incomingConnections.add(connection);
	}
};

/**
 * Removes an incoming connection, leaving those a fork left pending unread.
 * @param {ModuleGraphModule} mgm the target module's records
 * @param {ModuleGraphConnection} connection the connection
 * @returns {void}
 */
const deleteIncomingConnection = (mgm, connection) => {
	const pending = mgm._pendingIncomingConnections;
	if (pending !== undefined && ++mgm._pendingRemovals <= MAX_PENDING_REMOVALS) {
		const index = pending.indexOf(connection);
		if (index !== -1) pending.splice(index, 1);
	} else {
		incomingConnectionsOf(mgm).delete(connection);
	}
};

/** @typedef {(moduleGraphConnection: ModuleGraphConnection) => boolean} FilterConnection */

/** @typedef {Module | Dependency} MetaKey */

/**
 * @import {
 * 	idsSymbol as CommonJsExportRequireDependencyIDsSymbol
 * } from "../dependencies/commonjs/CommonJsExportRequireDependency.js"
 */
/**
 * @import {
 * 	idsSymbol as ESMExportImportedSpecifierDependencyIDsSymbol
 * } from "../dependencies/esm/ESMExportImportedSpecifierDependency.js"
 */

/**
 * A module-level `let` a module library declares in the chunk's scope instead.
 * @typedef {object} LiveBinding
 * @property {string} name the name the chunk's scope declares
 * @property {Set<string>} runtimes the keys of the runtimes declaring it
 * @property {Set<string>} registered the keys of the runtimes where a module mirrors it through the setters a module library registers, not by name
 */

/**
 * Defines the known meta type used by this module.
 * A plugin types its own fields by declaration merging: `declare module "webpack" { interface KnownMeta { myField?: MyType } }`.
 * @augmentable
 * @typedef {object} KnownMeta
 * @property {Map<Module, string>=} importVarMap
 * @property {Map<Module, string>=} deferredImportVarMap
 * @property {boolean=} onDemandExports generate export definitions on demand
 * @property {Map<string, LiveBinding>=} liveBindings module-level `let` names a module library declares in the chunk's scope instead
 * @property {Map<string, LiveBinding>=} liveSetters module-level names a module keeps declared and mirrors to the chunk's scope on each write
 * @property {LinkedBinding=} linkedBinding where a module linked across chunks is hoisted (see `optimization.concatenateModules.crossChunkImports`)
 * @property {boolean=} linkedScope the module is rendered at its chunk's top level with native exports instead of in the registry
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `KnownMeta`
// types-coverage-ignore any: a plugin may set a field `KnownMeta` does not declare until then
/** @typedef {KnownMeta & Record<typeof CommonJsExportRequireDependencyIDsSymbol | typeof ESMImportSpecifierDependencyIDsSymbol | typeof ESMExportImportedSpecifierDependencyIDsSymbol, string[]> & Record<string, EXPECTED_ANY>} Meta */

/**
 * A seal-time change the mutation journal can reverse: connections moved or copied
 * between modules, a dependency retargeted by `updateModule`, or dependencies re-sorted
 * by `finishUpdateParent`.
 * @typedef {object} MutationJournalEntry
 * @property {Module=} oldModule module the connections were moved away from
 * @property {Module=} newModule module the connections were moved or copied to
 * @property {ModuleGraphConnection[]=} movedOut outgoing connections moved to `newModule`
 * @property {ModuleGraphConnection[]=} movedIn incoming connections moved to `newModule`
 * @property {ModuleGraphConnection[]=} copied connections cloned onto `newModule`
 * @property {Dependency=} retargetedDependency dependency passed to `updateModule`
 * @property {ModuleGraphConnection=} oldConnection connection of the dependency before `updateModule`
 * @property {ModuleGraphConnection=} newConnection connection `updateModule` created, if it retargeted
 * @property {boolean=} oldConditional `conditional` of the old connection
 * @property {boolean=} oldActive `_active` of the old connection
 * @property {[symbol, Meta[symbol]][]=} oldMetaSymbols symbol-keyed metadata of the dependency
 * @property {Dependency=} orderedDependency dependency `updateParent` gave a source order
 * @property {Module=} sortedModule module whose dependencies `finishUpdateParent` sorted
 * @property {Dependency[]=} oldDependencies dependencies of `sortedModule` before the sort
 * @property {number[]=} oldIndexes parent block index of each of `oldDependencies`
 */

class ModuleGraph {
	constructor() {
		/**
		 * @type {WeakMap<Dependency, ModuleGraphConnection | null>}
		 * @private
		 */
		this._dependencyMap = new WeakMap();
		/**
		 * whether `_dependencyMap` ever recorded a missing connection as `null`
		 * @type {boolean}
		 * @private
		 */
		this._hasMissingConnections = false;
		/**
		 * @type {Map<Module, ModuleGraphModule>}
		 * @private
		 */
		this._moduleMap = new Map();
		/**
		 * @type {WeakMap<MetaKey, Meta>}
		 * @private
		 */
		this._metaMap = new WeakMap();
		/**
		 * @type {MemCache | undefined}
		 * @private
		 */
		this._cache = undefined;
		/**
		 * @type {ModuleMemCaches | undefined}
		 * @private
		 */
		this._moduleMemCaches = undefined;

		/**
		 * @type {string | undefined}
		 * @private
		 */
		this._cacheStage = undefined;

		// incremental rebuilds: when set, seal-time graph mutations (concatenation,
		// side-effect retargets, re-sorted dependencies) are recorded here so they can
		// be reversed, keeping this durable graph reusable across rebuilds
		/**
		 * @type {MutationJournalEntry[] | undefined}
		 * @private
		 */
		this._mutationJournal = undefined;

		/**
		 * @type {WeakMap<Dependency, DependencySourceOrder>}
		 * @private
		 */
		this._dependencySourceOrderMap = new WeakMap();

		/**
		 * @type {Set<Module>}
		 * @private
		 */
		this._modulesNeedingSort = new Set();

		/**
		 * whether connections changed after make, once watch rebuilds track it
		 * @type {boolean | undefined}
		 */
		this._changedAfterMake = undefined;

		/**
		 * modules whose connections changed since `Compilation` started recording them
		 * @type {Set<Module> | undefined}
		 */
		this._rewiredModules = undefined;

		/**
		 * modules whose connections changed since a watch rebuild reused the chunk graph, until it hashes modules
		 * @type {Set<Module> | undefined}
		 */
		this._rewiredSinceSealReuse = undefined;

		/**
		 * modules whose connections changed since a watch rebuild found the previous seal reusable
		 * @type {Set<Module> | undefined}
		 */
		this._rewiredSinceSealCheck = undefined;
	}

	/**
	 * Records a module whose connections or graph attributes changed, while recording is on.
	 * @param {Module} module the module
	 * @returns {void}
	 */
	_rewired(module) {
		if (this._rewiredModules !== undefined) this._rewiredModules.add(module);
		if (this._rewiredSinceSealReuse !== undefined) {
			this._rewiredSinceSealReuse.add(module);
		}
		if (this._rewiredSinceSealCheck !== undefined) {
			this._rewiredSinceSealCheck.add(module);
		}
	}

	/**
	 * Get module graph module.
	 * @param {Module} module the module
	 * @returns {ModuleGraphModule} the internal module
	 */
	_getModuleGraphModule(module) {
		let mgm = this._moduleMap.get(module);
		if (mgm === undefined) {
			mgm = new ModuleGraphModule();
			this._moduleMap.set(module, mgm);
		}
		return mgm;
	}

	/**
	 * Updates parents using the provided dependency.
	 * @param {Dependency} dependency the dependency
	 * @param {DependenciesBlock} block parent block
	 * @param {Module} module parent module
	 * @param {number=} indexInBlock position in block
	 * @returns {void}
	 */
	setParents(dependency, block, module, indexInBlock = -1) {
		dependency._parentDependenciesBlockIndex = indexInBlock;
		dependency._parentDependenciesBlock = block;
		dependency._parentModule = module;
	}

	/**
	 * Sets parent dependencies block index.
	 * @param {Dependency} dependency the dependency
	 * @param {number} index the index
	 * @returns {void}
	 */
	setParentDependenciesBlockIndex(dependency, index) {
		dependency._parentDependenciesBlockIndex = index;
	}

	/**
	 * Gets parent module.
	 * @param {Dependency} dependency the dependency
	 * @returns {Module | undefined} parent module
	 */
	getParentModule(dependency) {
		return dependency._parentModule;
	}

	/**
	 * Returns parent block.
	 * @param {Dependency} dependency the dependency
	 * @returns {DependenciesBlock | undefined} parent block
	 */
	getParentBlock(dependency) {
		return dependency._parentDependenciesBlock;
	}

	/**
	 * Gets parent block index.
	 * @param {Dependency} dependency the dependency
	 * @returns {number} index
	 */
	getParentBlockIndex(dependency) {
		return dependency._parentDependenciesBlockIndex;
	}

	/**
	 * Sets resolved module.
	 * @param {Module | null} originModule the referencing module
	 * @param {Dependency} dependency the referencing dependency
	 * @param {Module} module the referenced module
	 * @returns {void}
	 */
	setResolvedModule(originModule, dependency, module) {
		const connection = new ModuleGraphConnection(
			originModule,
			dependency,
			module,
			undefined,
			// weak is defined on ModuleDependency; undefined for other dependency kinds
			/** @type {{ weak?: boolean }} */ (dependency).weak,
			dependency.getCondition(this)
		);
		addIncomingConnection(this._getModuleGraphModule(module), connection);
		if (originModule) {
			if (this._changedAfterMake === false) this._changedAfterMake = true;
			this._rewired(originModule);
			const mgm = this._getModuleGraphModule(originModule);
			if (mgm._unassignedConnections === undefined) {
				mgm._unassignedConnections = [];
			}
			mgm._unassignedConnections.push(connection);
			// A lookup before this connection, as of an `importModule` build, kept none.
			if (this._dependencyMap.get(dependency) === null) {
				this._dependencyMap.set(dependency, connection);
			}
			if (mgm.outgoingConnections === undefined) {
				mgm.outgoingConnections = new SortableSet();
			}
			mgm.outgoingConnections.add(connection);
		} else {
			this._dependencyMap.set(dependency, connection);
		}
	}

	/**
	 * Copies a module's profile and issuer and connects its dependencies with new connections, as `make` connected them in another graph.
	 * Does what `setProfile`, `setIssuer` and `setResolvedModule` for each dependency do, with one lookup of the module's records per graph.
	 * @param {ModuleGraph} previousGraph the graph to copy from, whose records stay untouched
	 * @param {Module} module the referencing module
	 * @returns {void}
	 */
	_forkModule(previousGraph, module) {
		const previousMgm = previousGraph._moduleMap.get(module);
		if (previousMgm === undefined) return;
		/** @type {ModuleGraphModule | undefined} */
		let mgm;
		const { profile, issuer } = previousMgm;
		if (profile !== undefined || issuer !== undefined) {
			mgm = this._getModuleGraphModule(module);
			if (profile !== undefined) mgm.profile = profile;
			if (issuer !== undefined) mgm.issuer = issuer;
		}
		const previousConnections = previousMgm.outgoingConnections;
		if (previousConnections === undefined || previousConnections.size === 0) {
			return;
		}
		/** @type {Set<Dependency> | undefined} */
		let copied;
		let rewired = false;
		for (const connection of previousConnections) {
			// `seal` retargets a dependency through clones; one pointing back to
			// what `make` resolved sits after the original
			if (connection.module !== connection.resolvedModule) {
				copied = new Set();
				break;
			}
		}
		// consecutive dependencies mostly share a target, as specifiers of one import do
		/** @type {Module | undefined} */
		let lastTarget;
		/** @type {ModuleGraphModule | undefined} */
		let lastTargetMgm;
		for (const {
			dependency,
			module: target,
			resolvedModule
		} of previousConnections) {
			if (target !== resolvedModule) continue;
			if (copied !== undefined) {
				if (copied.has(/** @type {Dependency} */ (dependency))) continue;
				copied.add(/** @type {Dependency} */ (dependency));
			}
			const connection = new ModuleGraphConnection(
				module,
				dependency,
				resolvedModule,
				undefined,
				/** @type {{ weak?: boolean }} */ (dependency).weak,
				/** @type {Dependency} */ (dependency).getCondition(this)
			);
			if (lastTarget !== resolvedModule) {
				lastTarget = resolvedModule;
				lastTargetMgm = this._getModuleGraphModule(resolvedModule);
			}
			const targetMgm = /** @type {ModuleGraphModule} */ (lastTargetMgm);
			const pending = targetMgm._pendingIncomingConnections;
			if (pending !== undefined) {
				pending.push(connection);
			} else if (
				targetMgm.incomingConnections.size === 0 &&
				!targetMgm._incomingConnectionsRead
			) {
				targetMgm._pendingIncomingConnections = [connection];
			} else {
				// after connections added since a read moved the pending ones in
				targetMgm.incomingConnections.add(connection);
			}
			// after the first target's, as `setResolvedModule` creates them
			if (mgm === undefined) mgm = this._getModuleGraphModule(module);
			if (!rewired) {
				rewired = true;
				if (this._changedAfterMake === false) this._changedAfterMake = true;
				this._rewired(module);
			}
			// a plugin's `getCondition` can look up connections, which empties the
			// pending list or records a missing connection
			if (mgm._unassignedConnections === undefined) {
				mgm._unassignedConnections = [];
			}
			mgm._unassignedConnections.push(connection);
			const forked = /** @type {Dependency} */ (dependency);
			if (
				this._hasMissingConnections &&
				this._dependencyMap.get(forked) === null
			) {
				this._dependencyMap.set(forked, connection);
			}
			if (mgm.outgoingConnections === undefined) {
				mgm.outgoingConnections = new SortableSet();
			}
			mgm.outgoingConnections.add(connection);
		}
	}

	/**
	 * Updates module using the provided dependency.
	 * @param {Dependency} dependency the referencing dependency
	 * @param {Module} module the referenced module
	 * @returns {void}
	 */
	updateModule(dependency, module) {
		const connection =
			/** @type {ModuleGraphConnection} */
			(this.getConnection(dependency));
		const journal = this._mutationJournal;
		if (journal !== undefined) {
			// `setIds` follows this call and writes the dependency's metadata even
			// when its module stays the same
			const meta = this._metaMap.get(dependency);
			journal.push({
				retargetedDependency: dependency,
				oldConnection: connection,
				newConnection: undefined,
				oldConditional: connection.conditional,
				oldActive: connection._active,
				oldMetaSymbols:
					meta === undefined
						? undefined
						: Object.getOwnPropertySymbols(meta).map((symbol) => [
								symbol,
								meta[symbol]
							])
			});
		}
		this._rewired(/** @type {Module} */ (connection.originModule));
		if (connection.module === module) return;
		const newConnection = connection.clone();
		newConnection.module = module;
		if (journal !== undefined) {
			journal[journal.length - 1].newConnection = newConnection;
		}
		this._dependencyMap.set(dependency, newConnection);
		// not `setActive`: the origin is rewired, so its activity change is known
		connection.conditional = false;
		connection._active = false;
		const originMgm = this._getModuleGraphModule(
			/** @type {Module} */ (connection.originModule)
		);
		/** @type {OutgoingConnections} */
		(originMgm.outgoingConnections).add(newConnection);
		const targetMgm = this._getModuleGraphModule(module);
		addIncomingConnection(targetMgm, newConnection);
	}

	/**
	 * Updates parent using the provided dependency.
	 * @param {Dependency} dependency the need update dependency
	 * @param {ModuleGraphConnection=} connection the target connection
	 * @param {Module=} parentModule the parent module
	 * @returns {void}
	 */
	updateParent(dependency, connection, parentModule) {
		if (this._dependencySourceOrderMap.has(dependency)) {
			return;
		}
		if (!connection || !parentModule) {
			return;
		}
		const originDependency = connection.dependency;

		// Specifiers of one import statement share its source order, so `a` and `b`
		// of `import { a, b } from "lib"` both take the statement's index.
		const currentSourceOrder =
			/** @type {ESMImportSideEffectDependency | ESMImportSpecifierDependency} */
			(dependency).sourceOrder;

		// lib/index.js (reexport)
		// import { a } from "lib/a" -> a = 0
		// import { b } from "lib/b" -> b = 1
		const originSourceOrder =
			/** @type {ESMImportSideEffectDependency | ESMImportSpecifierDependency} */
			(originDependency).sourceOrder;
		if (
			typeof currentSourceOrder === "number" &&
			typeof originSourceOrder === "number"
		) {
			// A re-exported specifier keeps the importing statement's order as `main`
			// and its own position as `sub`, so the pair orders it within that
			// statement without disturbing the statements around it.
			this._dependencySourceOrderMap.set(dependency, {
				main: currentSourceOrder,
				sub: originSourceOrder
			});
			if (this._mutationJournal !== undefined) {
				this._mutationJournal.push({ orderedDependency: dependency });
			}

			// Save for later batch sorting
			this._modulesNeedingSort.add(parentModule);
			this._rewired(parentModule);
		}
	}

	/**
	 * Finish update parent.
	 * @returns {void}
	 */
	finishUpdateParent() {
		if (this._modulesNeedingSort.size === 0) {
			return;
		}
		const journal = this._mutationJournal;
		for (const mod of this._modulesNeedingSort) {
			if (journal !== undefined) {
				journal.push({
					sortedModule: mod,
					oldDependencies: [...mod.dependencies],
					oldIndexes: mod.dependencies.map((dep) =>
						this.getParentBlockIndex(dep)
					)
				});
			}
			// If dependencies like ESMImportSideEffectDependency and ESMImportSpecifierDependency have a SourceOrder,
			// we sort based on it; otherwise, we preserve the original order.
			sortWithSourceOrder(
				mod.dependencies,
				this._dependencySourceOrderMap,
				(dep, index) => this.setParentDependenciesBlockIndex(dep, index)
			);
		}
		this._modulesNeedingSort.clear();
	}

	/**
	 * Removes connection.
	 * @param {Dependency} dependency the referencing dependency
	 * @returns {void}
	 */
	removeConnection(dependency) {
		const connection =
			/** @type {ModuleGraphConnection} */
			(this.getConnection(dependency));
		const targetMgm = this._getModuleGraphModule(connection.module);
		deleteIncomingConnection(targetMgm, connection);
		// an entry dependency's connection has no origin module
		if (connection.originModule) {
			if (this._changedAfterMake === false) this._changedAfterMake = true;
			this._rewired(connection.originModule);
			const originMgm = this._getModuleGraphModule(connection.originModule);
			/** @type {OutgoingConnections} */
			(originMgm.outgoingConnections).delete(connection);
		}
		// not `null`: that hides a connection `setResolvedModule` adds again
		this._dependencyMap.delete(dependency);
	}

	/**
	 * Removes every outgoing connection of `module` whose dependency is in
	 * `staleDependencies`, including inactive ones left by `updateModule`
	 * re-targeting (which the dependency-keyed `removeConnection` misses). Needed
	 * when a module is rebuilt against a persisted graph so stale connections don't
	 * linger in the old target's incoming set and crash seal-time plugins.
	 * @param {Module} module the rebuilt origin module
	 * @param {Set<Dependency>} staleDependencies dependencies replaced by the rebuild
	 * @returns {void}
	 */
	_removeStaleOutgoingConnections(module, staleDependencies) {
		this._rewired(module);
		const mgm = this._getModuleGraphModule(module);
		const outgoing = mgm.outgoingConnections;
		if (outgoing === undefined) return;
		for (const connection of outgoing) {
			if (
				!staleDependencies.has(
					/** @type {Dependency} */ (connection.dependency)
				)
			) {
				continue;
			}
			outgoing.delete(connection);
			if (connection.module !== null) {
				deleteIncomingConnection(
					this._getModuleGraphModule(connection.module),
					connection
				);
			}
		}
	}

	/**
	 * Assigns `module`'s pending outgoing connections into the dependency map by
	 * origin. `getConnection` normally does this lazily keyed by a dependency's
	 * PARENT module; an incremental barrel un-lazy wires a re-export target from
	 * the importer's walk, so the export dep's parent differs from its origin
	 * barrel and the lazy flush never reaches it. Flush by origin to fix that.
	 * @param {Module} module the origin module
	 * @returns {void}
	 */
	_flushUnassignedConnections(module) {
		const mgm = this._getModuleGraphModule(module);
		const pending = mgm._unassignedConnections;
		if (pending === undefined || pending.length === 0) return;
		for (const connection of pending) {
			this._dependencyMap.set(
				/** @type {Dependency} */ (connection.dependency),
				connection
			);
		}
		mgm._unassignedConnections = undefined;
	}

	/**
	 * Adds the provided dependency to the module graph.
	 * @param {Dependency} dependency the referencing dependency
	 * @param {string} explanation an explanation
	 * @returns {void}
	 */
	addExplanation(dependency, explanation) {
		const connection =
			/** @type {ModuleGraphConnection} */
			(this.getConnection(dependency));
		connection.addExplanation(explanation);
	}

	/**
	 * Clones module attributes.
	 * @param {Module} sourceModule the source module
	 * @param {Module} targetModule the target module
	 * @returns {void}
	 */
	cloneModuleAttributes(sourceModule, targetModule) {
		const oldMgm = this._getModuleGraphModule(sourceModule);
		const newMgm = this._getModuleGraphModule(targetModule);
		newMgm.postOrderIndex = oldMgm.postOrderIndex;
		newMgm.preOrderIndex = oldMgm.preOrderIndex;
		newMgm.depth = oldMgm.depth;
		newMgm.exports = oldMgm.exports;
		newMgm.async = oldMgm.async;
		this._rewired(targetModule);
	}

	/**
	 * Copy a module's order indices and depth from another graph, as a rebuild reusing the seal keeps them.
	 * @param {ModuleGraph} previousGraph the graph to copy from
	 * @param {Module} module the module
	 * @returns {void}
	 */
	_copyOrderFrom(previousGraph, module) {
		const previousMgm = previousGraph._getModuleGraphModule(module);
		const mgm = this._getModuleGraphModule(module);
		mgm.preOrderIndex = previousMgm.preOrderIndex;
		mgm.postOrderIndex = previousMgm.postOrderIndex;
		mgm.depth = previousMgm.depth;
	}

	/**
	 * Removes module attributes.
	 * @param {Module} module the module
	 * @returns {void}
	 */
	removeModuleAttributes(module) {
		this._rewired(module);
		const mgm = this._getModuleGraphModule(module);
		mgm.postOrderIndex = null;
		mgm.preOrderIndex = null;
		mgm.depth = null;
		mgm.async = false;
	}

	/**
	 * Removes a module from the graph entirely, detaching its connections. Used to
	 * drop stale runtime modules on an incremental rebuild so the persisted graph
	 * doesn't accumulate them.
	 * @param {Module} module the module to remove
	 * @returns {void}
	 */
	_removeModule(module) {
		const mgm = this._moduleMap.get(module);
		if (mgm === undefined) return;
		if (mgm.outgoingConnections !== undefined) {
			for (const connection of mgm.outgoingConnections) {
				if (connection.module && connection.module !== module) {
					const other = this._moduleMap.get(connection.module);
					if (other !== undefined) {
						deleteIncomingConnection(other, connection);
					}
				}
			}
		}
		this._rewired(module);
		for (const connection of incomingConnectionsOf(mgm)) {
			if (connection.originModule && connection.originModule !== module) {
				this._rewired(connection.originModule);
				const other = this._moduleMap.get(connection.originModule);
				if (other !== undefined && other.outgoingConnections !== undefined) {
					other.outgoingConnections.delete(connection);
				}
			}
		}
		this._moduleMap.delete(module);
	}

	/**
	 * Removes all module attributes.
	 * @returns {void}
	 */
	removeAllModuleAttributes() {
		for (const mgm of this._moduleMap.values()) {
			mgm.postOrderIndex = null;
			mgm.preOrderIndex = null;
			mgm.depth = null;
			mgm.async = false;
		}
	}

	/**
	 * Move module connections.
	 * @param {Module} oldModule the old referencing module
	 * @param {Module} newModule the new referencing module
	 * @param {FilterConnection} filterConnection filter predicate for replacement
	 * @returns {void}
	 */
	moveModuleConnections(oldModule, newModule, filterConnection) {
		if (oldModule === newModule) return;
		this._rewired(oldModule);
		this._rewired(newModule);
		const oldMgm = this._getModuleGraphModule(oldModule);
		const newMgm = this._getModuleGraphModule(newModule);
		const journal = this._mutationJournal;
		/** @type {ModuleGraphConnection[] | undefined} */
		const movedOut = journal ? [] : undefined;
		/** @type {ModuleGraphConnection[] | undefined} */
		const movedIn = journal ? [] : undefined;
		// Outgoing connections
		const oldConnections = oldMgm.outgoingConnections;
		if (oldConnections !== undefined) {
			if (newMgm.outgoingConnections === undefined) {
				newMgm.outgoingConnections = new SortableSet();
			}
			const newConnections = newMgm.outgoingConnections;
			for (const connection of oldConnections) {
				if (filterConnection(connection)) {
					connection.originModule = newModule;
					this._regroupIncomingConnections(connection);
					newConnections.add(connection);
					oldConnections.delete(connection);
					if (movedOut) movedOut.push(connection);
				}
			}
		}
		// Incoming connections
		const oldConnections2 = incomingConnectionsOf(oldMgm);
		const newConnections2 = incomingConnectionsOf(newMgm);
		for (const connection of oldConnections2) {
			if (filterConnection(connection)) {
				if (connection.originModule) this._rewired(connection.originModule);
				connection.module = newModule;
				this._regroupOutgoingConnections(connection);
				newConnections2.add(connection);
				oldConnections2.delete(connection);
				if (movedIn) movedIn.push(connection);
			}
		}
		if (journal) journal.push({ oldModule, newModule, movedOut, movedIn });
	}

	/**
	 * Drops what the target of a connection keeps grouped by origin module, after
	 * that origin changed in place.
	 * @private
	 * @param {ModuleGraphConnection} connection the connection
	 * @returns {void}
	 */
	_regroupIncomingConnections({ module }) {
		if (!module) return;
		this._getModuleGraphModule(module).incomingConnections.clearCache();
	}

	/**
	 * Drops what the origin of a connection keeps grouped by target module, after
	 * that target changed in place.
	 * @private
	 * @param {ModuleGraphConnection} connection the connection
	 * @returns {void}
	 */
	_regroupOutgoingConnections({ originModule }) {
		if (!originModule) return;
		const { outgoingConnections } = this._getModuleGraphModule(originModule);
		if (outgoingConnections !== undefined) outgoingConnections.clearCache();
	}

	/**
	 * Start recording seal-time graph changes so they can later be reversed for incremental rebuilds.
	 * A journal still open, as when a compilation seals again, keeps its earlier entries.
	 * @returns {void}
	 */
	_startMutationJournal() {
		if (this._mutationJournal === undefined) this._mutationJournal = [];
	}

	/**
	 * Reverse all recorded connection moves, restoring the graph to its pre-seal
	 * (end-of-make) state, then stop recording (incremental rebuilds).
	 * @returns {void}
	 */
	_restoreFromMutationJournal() {
		const journal = this._mutationJournal;
		if (journal === undefined) return;
		for (let i = journal.length - 1; i >= 0; i--) {
			const entry = journal[i];
			if (entry.retargetedDependency !== undefined) {
				this._restoreRetargetedDependency(entry);
				continue;
			}
			if (entry.orderedDependency !== undefined) {
				// `updateParent` sets a source order only where none was set
				this._dependencySourceOrderMap.delete(entry.orderedDependency);
				continue;
			}
			if (entry.sortedModule !== undefined) {
				const dependencies = /** @type {Dependency[]} */ (
					entry.oldDependencies
				);
				const indexes = /** @type {number[]} */ (entry.oldIndexes);
				entry.sortedModule.dependencies = dependencies;
				for (let j = 0; j < dependencies.length; j++) {
					this.setParentDependenciesBlockIndex(dependencies[j], indexes[j]);
				}
				continue;
			}
			const { oldModule, movedOut, movedIn, copied } = entry;
			const newModule = /** @type {Module} */ (entry.newModule);
			const newMgm = this._getModuleGraphModule(newModule);
			// copyOutgoingModuleConnections clones connections onto newModule and the
			// external targets; undo by deleting the clones (there is no oldModule)
			if (copied !== undefined) {
				for (const connection of copied) {
					if (newMgm.outgoingConnections !== undefined) {
						newMgm.outgoingConnections.delete(connection);
					}
					if (connection.module !== null && connection.module !== undefined) {
						deleteIncomingConnection(
							this._getModuleGraphModule(connection.module),
							connection
						);
					}
				}
				continue;
			}
			const oldModuleT = /** @type {Module} */ (oldModule);
			const oldMgm = this._getModuleGraphModule(oldModuleT);
			if (movedOut !== undefined) {
				if (oldMgm.outgoingConnections === undefined) {
					oldMgm.outgoingConnections = new SortableSet();
				}
				for (const connection of movedOut) {
					connection.originModule = oldModuleT;
					this._regroupIncomingConnections(connection);
					oldMgm.outgoingConnections.add(connection);
					if (newMgm.outgoingConnections !== undefined) {
						newMgm.outgoingConnections.delete(connection);
					}
				}
			}
			if (movedIn !== undefined) {
				for (const connection of movedIn) {
					connection.module = oldModuleT;
					this._regroupOutgoingConnections(connection);
					addIncomingConnection(oldMgm, connection);
					deleteIncomingConnection(newMgm, connection);
				}
			}
		}
		this._mutationJournal = undefined;
	}

	/**
	 * Gives a dependency back the connection and metadata it had before `updateModule`.
	 * @private
	 * @param {MutationJournalEntry} entry journal entry of the `updateModule` call
	 * @returns {void}
	 */
	_restoreRetargetedDependency(entry) {
		const dependency = /** @type {Dependency} */ (entry.retargetedDependency);
		const oldConnection = /** @type {ModuleGraphConnection} */ (
			entry.oldConnection
		);
		const newConnection = entry.newConnection;
		if (newConnection !== undefined) {
			deleteIncomingConnection(
				this._getModuleGraphModule(newConnection.module),
				newConnection
			);
			const outgoing = this._getModuleGraphModule(
				/** @type {Module} */ (newConnection.originModule)
			).outgoingConnections;
			if (outgoing !== undefined) outgoing.delete(newConnection);
			this._dependencyMap.set(dependency, oldConnection);
		}
		oldConnection.conditional = /** @type {boolean} */ (entry.oldConditional);
		oldConnection._active = /** @type {boolean} */ (entry.oldActive);
		const meta = this._metaMap.get(dependency);
		if (meta !== undefined) {
			for (const symbol of Object.getOwnPropertySymbols(meta)) {
				delete meta[symbol];
			}
			if (entry.oldMetaSymbols !== undefined) {
				for (const [symbol, value] of entry.oldMetaSymbols) {
					meta[symbol] = value;
				}
			}
		}
	}

	/**
	 * Copies outgoing module connections.
	 * @param {Module} oldModule the old referencing module
	 * @param {Module} newModule the new referencing module
	 * @param {FilterConnection} filterConnection filter predicate for replacement
	 * @returns {void}
	 */
	copyOutgoingModuleConnections(oldModule, newModule, filterConnection) {
		if (oldModule === newModule) return;
		this._rewired(newModule);
		const oldMgm = this._getModuleGraphModule(oldModule);
		const newMgm = this._getModuleGraphModule(newModule);
		const journal = this._mutationJournal;
		/** @type {ModuleGraphConnection[] | undefined} */
		const copied = journal ? [] : undefined;
		// Outgoing connections
		const oldConnections = oldMgm.outgoingConnections;
		if (oldConnections !== undefined) {
			if (newMgm.outgoingConnections === undefined) {
				newMgm.outgoingConnections = new SortableSet();
			}
			const newConnections = newMgm.outgoingConnections;
			for (const connection of oldConnections) {
				if (filterConnection(connection)) {
					const newConnection = connection.clone();
					newConnection.originModule = newModule;
					newConnections.add(newConnection);
					if (newConnection.module !== undefined) {
						const otherMgm = this._getModuleGraphModule(newConnection.module);
						addIncomingConnection(otherMgm, newConnection);
					}
					if (copied) copied.push(newConnection);
				}
			}
		}
		if (journal && copied !== undefined && copied.length > 0) {
			journal.push({ newModule, copied });
		}
	}

	/**
	 * Adds an explanatory connection without duplicating an existing reason.
	 * @param {Module} module the referenced module
	 * @param {string} explanation an explanation why it's referenced
	 * @returns {void}
	 */
	addExtraReason(module, explanation) {
		const connections = incomingConnectionsOf(
			this._getModuleGraphModule(module)
		);
		for (const connection of connections.getFromUnorderedCache(
			getExtraReasons
		)) {
			if (connection.explanation === explanation) {
				return;
			}
		}
		connections.add(new ModuleGraphConnection(null, null, module, explanation));
	}

	/**
	 * Gets resolved module.
	 * @param {Dependency} dependency the dependency to look for a referenced module
	 * @returns {Module | null} the referenced module
	 */
	getResolvedModule(dependency) {
		const connection = this.getConnection(dependency);
		return connection !== undefined ? connection.resolvedModule : null;
	}

	/**
	 * Returns the connection.
	 * @param {Dependency} dependency the dependency to look for a referenced module
	 * @returns {ModuleGraphConnection | undefined} the connection
	 */
	getConnection(dependency) {
		const connection = this._dependencyMap.get(dependency);
		if (connection === undefined) {
			const module = this.getParentModule(dependency);
			if (module !== undefined) {
				const mgm = this._getModuleGraphModule(module);
				if (
					mgm._unassignedConnections &&
					mgm._unassignedConnections.length !== 0
				) {
					/** @type {undefined | ModuleGraphConnection} */
					let foundConnection;
					for (const connection of mgm._unassignedConnections) {
						this._dependencyMap.set(
							/** @type {Dependency} */ (connection.dependency),
							connection
						);
						if (connection.dependency === dependency) {
							foundConnection = connection;
						}
					}
					mgm._unassignedConnections = undefined;
					if (foundConnection !== undefined) {
						return foundConnection;
					}
				}
			}
			this._hasMissingConnections = true;
			this._dependencyMap.set(dependency, null);
			return;
		}
		return connection === null ? undefined : connection;
	}

	/**
	 * Returns the referenced module.
	 * @param {Dependency} dependency the dependency to look for a referenced module
	 * @returns {Module | null} the referenced module
	 */
	getModule(dependency) {
		const connection = this.getConnection(dependency);
		return connection !== undefined ? connection.module : null;
	}

	/**
	 * Returns the referencing module.
	 * @param {Dependency} dependency the dependency to look for a referencing module
	 * @returns {Module | null} the referencing module
	 */
	getOrigin(dependency) {
		const connection = this.getConnection(dependency);
		return connection !== undefined ? connection.originModule : null;
	}

	/**
	 * Gets resolved origin.
	 * @param {Dependency} dependency the dependency to look for a referencing module
	 * @returns {Module | null} the original referencing module
	 */
	getResolvedOrigin(dependency) {
		const connection = this.getConnection(dependency);
		return connection !== undefined ? connection.resolvedOriginModule : null;
	}

	/**
	 * Gets incoming connections.
	 * @param {Module} module the module
	 * @returns {Iterable<ModuleGraphConnection>} reasons why a module is included
	 */
	getIncomingConnections(module) {
		const connections = incomingConnectionsOf(
			this._getModuleGraphModule(module)
		);
		return connections;
	}

	/**
	 * Gets outgoing connections.
	 * @param {Module} module the module
	 * @returns {Iterable<ModuleGraphConnection>} list of outgoing connections
	 */
	getOutgoingConnections(module) {
		const connections = this._getModuleGraphModule(module).outgoingConnections;
		return connections === undefined ? EMPTY_SET : connections;
	}

	/**
	 * Gets incoming connections by origin module.
	 * @param {Module} module the module
	 * @returns {ReadonlyMap<Module | undefined | null, ReadonlyArray<ModuleGraphConnection>>} reasons why a module is included, in a map by source module
	 */
	getIncomingConnectionsByOriginModule(module) {
		const connections = incomingConnectionsOf(
			this._getModuleGraphModule(module)
		);
		return connections.getFromUnorderedCache(getConnectionsByOriginModule);
	}

	/**
	 * Gets outgoing connections by module.
	 * @param {Module} module the module
	 * @returns {ReadonlyMap<Module | undefined, ReadonlyArray<ModuleGraphConnection>> | undefined} connections to modules, in a map by module
	 */
	getOutgoingConnectionsByModule(module) {
		const connections = this._getModuleGraphModule(module).outgoingConnections;
		return connections === undefined
			? undefined
			: connections.getFromUnorderedCache(getConnectionsByModule);
	}

	/**
	 * Returns the module profile.
	 * @param {Module} module the module
	 * @returns {ModuleProfile | undefined} the module profile
	 */
	getProfile(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.profile;
	}

	/**
	 * Updates profile using the provided module.
	 * @param {Module} module the module
	 * @param {ModuleProfile | undefined} profile the module profile
	 * @returns {void}
	 */
	setProfile(module, profile) {
		const mgm = this._getModuleGraphModule(module);
		mgm.profile = profile;
	}

	/**
	 * Returns the issuer module.
	 * @param {Module} module the module
	 * @returns {Issuer} the issuer module
	 */
	getIssuer(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.issuer;
	}

	/**
	 * Updates issuer using the provided module.
	 * @param {Module} module the module
	 * @param {Module | null} issuer the issuer module
	 * @returns {void}
	 */
	setIssuer(module, issuer) {
		const mgm = this._getModuleGraphModule(module);
		mgm.issuer = issuer;
	}

	/**
	 * Sets issuer if unset.
	 * @param {Module} module the module
	 * @param {Module | null} issuer the issuer module
	 * @returns {void}
	 */
	setIssuerIfUnset(module, issuer) {
		const mgm = this._getModuleGraphModule(module);
		if (mgm.issuer === undefined) mgm.issuer = issuer;
	}

	/**
	 * Gets optimization bailout.
	 * @param {Module} module the module
	 * @returns {OptimizationBailouts} optimization bailouts
	 */
	getOptimizationBailout(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.optimizationBailout;
	}

	/**
	 * Gets provided exports.
	 * @param {Module} module the module
	 * @returns {null | true | ExportInfoName[]} the provided exports
	 */
	getProvidedExports(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.exports.getProvidedExports();
	}

	/**
	 * Checks whether this module graph is export provided.
	 * @param {Module} module the module
	 * @param {ExportInfoName | ExportInfoName[]} exportName a name of an export
	 * @returns {boolean | null} true, if the export is provided by the module.
	 * null, if it's unknown.
	 * false, if it's not provided.
	 */
	isExportProvided(module, exportName) {
		const mgm = this._getModuleGraphModule(module);
		const result = mgm.exports.isExportProvided(exportName);
		return result === undefined ? null : result;
	}

	/**
	 * Returns info about the exports.
	 * @param {Module} module the module
	 * @returns {ExportsInfo} info about the exports
	 */
	getExportsInfo(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.exports;
	}

	/**
	 * Returns info about the export.
	 * @param {Module} module the module
	 * @param {string} exportName the export
	 * @returns {ExportInfo} info about the export
	 */
	getExportInfo(module, exportName) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.exports.getExportInfo(exportName);
	}

	/**
	 * Gets read only export info.
	 * @param {Module} module the module
	 * @param {string} exportName the export
	 * @returns {ExportInfo} info about the export (do not modify)
	 */
	getReadOnlyExportInfo(module, exportName) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.exports.getReadOnlyExportInfo(exportName);
	}

	/**
	 * Returns the used exports.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {false | true | SortableSet<string, never> | null} the used exports
	 * false: module is not used at all.
	 * true: the module namespace/object export is used.
	 * SortableSet<string>: these export names are used.
	 * empty SortableSet<string>: module is used but no export.
	 * null: unknown, worst case should be assumed.
	 */
	getUsedExports(module, runtime) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.exports.getUsedExports(runtime);
	}

	/**
	 * Gets pre order index.
	 * @param {Module} module the module
	 * @returns {number | null} the index of the module
	 */
	getPreOrderIndex(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.preOrderIndex;
	}

	/**
	 * Gets post order index.
	 * @param {Module} module the module
	 * @returns {number | null} the index of the module
	 */
	getPostOrderIndex(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.postOrderIndex;
	}

	/**
	 * Sets pre order index.
	 * @param {Module} module the module
	 * @param {number} index the index of the module
	 * @returns {void}
	 */
	setPreOrderIndex(module, index) {
		const mgm = this._getModuleGraphModule(module);
		mgm.preOrderIndex = index;
	}

	/**
	 * Sets pre order index if unset.
	 * @param {Module} module the module
	 * @param {number} index the index of the module
	 * @returns {boolean} true, if the index was set
	 */
	setPreOrderIndexIfUnset(module, index) {
		const mgm = this._getModuleGraphModule(module);
		if (mgm.preOrderIndex === null) {
			mgm.preOrderIndex = index;
			return true;
		}
		return false;
	}

	/**
	 * Sets post order index.
	 * @param {Module} module the module
	 * @param {number} index the index of the module
	 * @returns {void}
	 */
	setPostOrderIndex(module, index) {
		const mgm = this._getModuleGraphModule(module);
		mgm.postOrderIndex = index;
	}

	/**
	 * Sets post order index if unset.
	 * @param {Module} module the module
	 * @param {number} index the index of the module
	 * @returns {boolean} true, if the index was set
	 */
	setPostOrderIndexIfUnset(module, index) {
		const mgm = this._getModuleGraphModule(module);
		if (mgm.postOrderIndex === null) {
			mgm.postOrderIndex = index;
			return true;
		}
		return false;
	}

	/**
	 * Returns the depth of the module.
	 * @param {Module} module the module
	 * @returns {number | null} the depth of the module
	 */
	getDepth(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.depth;
	}

	/**
	 * Updates depth using the provided module.
	 * @param {Module} module the module
	 * @param {number} depth the depth of the module
	 * @returns {void}
	 */
	setDepth(module, depth) {
		const mgm = this._getModuleGraphModule(module);
		mgm.depth = depth;
	}

	/**
	 * Sets depth if lower.
	 * @param {Module} module the module
	 * @param {number} depth the depth of the module
	 * @returns {boolean} true, if the depth was set
	 */
	setDepthIfLower(module, depth) {
		const mgm = this._getModuleGraphModule(module);
		if (mgm.depth === null || mgm.depth > depth) {
			mgm.depth = depth;
			return true;
		}
		return false;
	}

	/**
	 * Checks whether this module graph is async.
	 * @param {Module} module the module
	 * @returns {boolean} true, if the module is async
	 */
	isAsync(module) {
		const mgm = this._getModuleGraphModule(module);
		return mgm.async;
	}

	/**
	 * Checks whether this module graph is deferred.
	 * @param {Module} module the module
	 * @returns {boolean} true, if the module is used as a deferred module at least once
	 */
	isDeferred(module) {
		if (this.isAsync(module)) return false;
		const connections = this.getIncomingConnections(module);
		for (const connection of connections) {
			if (
				!connection.dependency ||
				!isDependencyKind(connection.dependency, "esm-import")
			) {
				continue;
			}
			if (ImportPhaseUtils.isDefer(connection.dependency.phase)) return true;
		}
		return false;
	}

	/**
	 * Updates async using the provided module.
	 * @param {Module} module the module
	 * @returns {void}
	 */
	setAsync(module) {
		const mgm = this._getModuleGraphModule(module);
		mgm.async = true;
	}

	/**
	 * Returns metadata.
	 * @param {MetaKey} thing any thing
	 * @returns {Meta} metadata
	 */
	getMeta(thing) {
		let meta = this._metaMap.get(thing);
		if (meta === undefined) {
			meta = /** @type {Meta} */ (Object.create(null));
			this._metaMap.set(thing, meta);
		}
		return meta;
	}

	/**
	 * Gets meta if existing.
	 * @param {MetaKey} thing any thing
	 * @returns {Meta | undefined} metadata
	 */
	getMetaIfExisting(thing) {
		return this._metaMap.get(thing);
	}

	/**
	 * Processes the provided cache stage.
	 * @param {string=} cacheStage a persistent stage name for caching
	 */
	freeze(cacheStage) {
		this._cache = /** @type {MemCache} */ (new WeakTupleMap());
		this._cacheStage = cacheStage;
	}

	unfreeze() {
		this._cache = undefined;
		this._cacheStage = undefined;
	}

	/**
	 * Returns computed value or cached.
	 * @template {TupleElement[]} T
	 * @template R
	 * @param {(moduleGraph: ModuleGraph, ...args: T) => R} fn computer
	 * @param {T} args arguments
	 * @returns {R} computed value or cached
	 */
	cached(fn, ...args) {
		if (this._cache === undefined) return fn(this, ...args);
		return this._cache.cachedProvide(fn, this, args);
	}

	/**
	 * Sets module mem caches.
	 * @param {ModuleMemCaches} moduleMemCaches mem caches for modules for better caching
	 */
	setModuleMemCaches(moduleMemCaches) {
		this._moduleMemCaches = moduleMemCaches;
	}

	/**
	 * Dependency cache provide.
	 * @template {Dependency} D
	 * @template {TupleElement[]} ARGS
	 * @template R
	 * @param {D} dependency dependency
	 * @param {[...ARGS, (moduleGraph: ModuleGraph, dependency: D, ...args: ARGS) => R]} args arguments, last argument is a function called with moduleGraph, dependency, ...args
	 * @returns {R} computed value or cached
	 */
	dependencyCacheProvide(dependency, ...args) {
		const fn =
			/** @type {(moduleGraph: ModuleGraph, dependency: D, ...args: ARGS) => R} */
			(args.pop());
		// What is left once the function is popped is the key.
		const keys = /** @type {ARGS} */ (/** @type {TupleElement[]} */ (args));
		if (this._moduleMemCaches && this._cacheStage) {
			const module = /** @type {Module} */ (this.getParentModule(dependency));
			const memCache = this._moduleMemCaches.get(module);
			// Export usage can change while the module and its references do not,
			// so a result that may read it lives for one compilation only.
			if (
				memCache !== undefined &&
				this.getExportsInfo(module).otherExportsInfo.getUsed(undefined) ===
					UsageState.NoInfo
			) {
				// A dependency key carries no `MemCacheKey` type, so the value is what `fn` returns.
				return memCache.provide(
					/** @type {Dependency} */ (dependency),
					this._cacheStage,
					...keys,
					() => fn(this, dependency, ...keys)
				);
			}
		}
		if (this._cache === undefined) return fn(this, dependency, ...keys);
		return this._cache.provide(
			/** @type {Dependency} */ (dependency),
			...keys,
			() => fn(this, dependency, ...keys)
		);
	}

	// TODO in the next major release: remove
	/**
	 * Gets module graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @param {string} deprecateMessage message for the deprecation message
	 * @param {string} deprecationCode code for the deprecation
	 * @returns {ModuleGraph} the module graph
	 */
	static getModuleGraphForModule(module, deprecateMessage, deprecationCode) {
		const fn = deprecateMap.get(deprecateMessage);
		if (fn) return fn(module);
		const newFn = deprecate(
			/**
			 * Handles the callback logic for this hook.
			 * @param {Module} module the module
			 * @returns {ModuleGraph} the module graph
			 */
			(module) => {
				const moduleGraph = moduleGraphForModuleMap.get(module);
				if (!moduleGraph) {
					throw new Error(
						`${deprecateMessage}There was no ModuleGraph assigned to the Module for backward-compat (Use the new API)`
					);
				}
				return moduleGraph;
			},
			`${deprecateMessage}: Use new ModuleGraph API`,
			deprecationCode
		);
		deprecateMap.set(deprecateMessage, newFn);
		return newFn(module);
	}

	// TODO in the next major release: remove
	/**
	 * Sets module graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {void}
	 */
	static setModuleGraphForModule(module, moduleGraph) {
		moduleGraphForModuleMap.set(module, moduleGraph);
	}

	// TODO in the next major release: remove
	/**
	 * Clear module graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @returns {void}
	 */
	static clearModuleGraphForModule(module) {
		moduleGraphForModuleMap.delete(module);
	}
}

// TODO in the next major release: remove
/** @type {WeakMap<Module, ModuleGraph>} */
const moduleGraphForModuleMap = new WeakMap();

// TODO in the next major release: remove
/** @type {Map<string, (module: Module) => ModuleGraph>} */
const deprecateMap = new Map();

ModuleGraph.ModuleGraphConnection = ModuleGraphConnection;

module.exports = ModuleGraph;
