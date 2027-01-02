/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { first } = require("../util/SetHelpers");
const SortableSet = require("../util/SortableSet");
const {
	compareIds,
	compareIterables,
	compareModulesById,
	compareModulesByIdentifier,
	compareSelect,
	concatComparators
} = require("../util/comparators");
const createHash = require("../util/createHash");
const { deprecate } = require("../util/deprecation");
const {
	RuntimeSpecMap,
	RuntimeSpecSet,
	mergeRuntime,
	runtimeToString
} = require("../util/runtime");
const ModuleGraphConnection = require("./ModuleGraphConnection");
const findGraphRoots = require("./findGraphRoots");

/** @import AsyncDependenciesBlock from "./AsyncDependenciesBlock.js" */
/** @import Chunk, { Chunks, Entrypoints, ChunkId } from "./Chunk.js" */
/** @import ChunkGroup from "./ChunkGroup.js" */
/** @import Dependency, { DependencyLocation } from "./Dependency.js" */
/** @import Entrypoint from "./Entrypoint.js" */
/** @import ExportsInfo from "./ExportsInfo.js" */
/**
 * @import Module, {
 * 	Built,
 * 	SourceType,
 * 	SourceTypes,
 * 	ReadOnlyRuntimeRequirements,
 * 	RuntimeRequirements
 * } from "../module/Module.js"
 */
/** @import ModuleGraph from "./ModuleGraph.js" */
/** @import { ConnectionState } from "./ModuleGraphConnection.js" */
/** @import RuntimeModule from "../runtime/RuntimeModule.js" */
/** @import { HashFunction } from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/**
 * @import {
 * 	JavascriptModuleBuildMeta
 * } from "../javascript/JavascriptModule.js"
 */

/** @type {ReadonlySet<string>} */
const EMPTY_SET = new Set();

/** @type {Record<string, number>} */
const EXPORTS_TYPE_CODES = {
	namespace: 0,
	"default-only": 1,
	"default-with-named": 2,
	dynamic: 3
};

const ZERO_BIG_INT = BigInt(0);

/**
 * Active state to string. Module-level (depends only on ModuleGraphConnection)
 * so it isn't re-allocated on every getModuleGraphHash call, incl. cache hits.
 * @param {ConnectionState} state state
 * @returns {"F" | "T" | "O"} result
 */
const activeStateToString = (state) => {
	if (state === false) return "F";
	if (state === true) return "T";
	if (state === ModuleGraphConnection.TRANSITIVE_ONLY) return "O";
	throw new Error("Not implemented active state");
};

const compareModuleIterables = compareIterables(compareModulesByIdentifier);

/** @type {(a: RuntimeModule, b: RuntimeModule) => -1 | 0 | 1} */
const compareRuntimeModulesByStage = concatComparators(
	compareSelect(
		(module) => /** @type {RuntimeModule} */ (module).stage,
		compareIds
	),
	compareModulesByIdentifier
);

/** @typedef {(c: Chunk, chunkGraph: ChunkGraph) => boolean} ChunkFilterPredicate */
/** @typedef {(m: Module) => boolean} ModuleFilterPredicate */
/** @typedef {[Module, Entrypoint | undefined]} EntryModuleWithChunkGroup */

/**
 * Represents the module hash info runtime component.
 * @typedef {object} ChunkSizeOptions
 * @property {number=} chunkOverhead constant overhead for a chunk
 * @property {number=} entryChunkMultiplicator multiplicator for initial chunks
 */

class ModuleHashInfo {
	/**
	 * Creates an instance of ModuleHashInfo.
	 * @param {string} hash hash
	 * @param {string} renderedHash rendered hash
	 */
	constructor(hash, renderedHash) {
		/** @type {string} */
		this.hash = hash;
		/** @type {string} */
		this.renderedHash = renderedHash;
	}
}

/**
 * Returns set as array.
 * @template T
 * @param {Iterable<T>} set the set
 * @returns {T[]} set as array
 */
const getArray = (set) => [...set];

/**
 * Gets module runtimes.
 * @param {SortableChunks | readonly Chunk[]} chunks the chunks
 * @returns {RuntimeSpecSet} runtimes
 */
const getModuleRuntimes = (chunks) => {
	const runtimes = new RuntimeSpecSet();
	for (const chunk of chunks) {
		runtimes.add(chunk.runtime);
	}
	return runtimes;
};

/**
 * Modules by source type.
 * @param {SourceTypesByModule | undefined} sourceTypesByModule sourceTypesByModule
 * @returns {ModulesBySourceType} modules by source type
 */
const modulesBySourceType = (sourceTypesByModule) => (set) => {
	/** @type {Map<SourceType, ChunkModules>} */
	const map = new Map();
	for (const module of set) {
		const sourceTypes =
			(sourceTypesByModule && sourceTypesByModule.get(module)) ||
			module.getSourceTypes();
		for (const sourceType of sourceTypes) {
			let innerSet = map.get(sourceType);
			if (innerSet === undefined) {
				/** @type {ChunkModules} */
				innerSet = new SortableSet();
				map.set(sourceType, innerSet);
			}
			innerSet.add(module);
		}
	}
	for (const [key, innerSet] of map) {
		// When all modules have the source type, we reuse the original SortableSet
		// to benefit from the shared cache (especially for sorting)
		if (innerSet.size === set.size) {
			map.set(key, set);
		}
	}
	return map;
};

/** @typedef {(set: ChunkModules) => Map<string, ChunkModules>} ModulesBySourceType */

/**
 * What a chunk's module set caches: its modules by source type, as an array,
 * their total size and their size by source type.
 * @typedef {Map<string, ChunkModules> | Module[] | number | SizesOfModules} ChunkModulesCache
 */

/** @typedef {SortableSet<Module, ChunkModulesCache>} ChunkModules */

/** @type {ModulesBySourceType} */
const defaultModulesBySourceType = modulesBySourceType(undefined);

// What `getModuleChunksIterable` answers for a module in no chunk. Frozen, so a
// caller ignoring "do not modify" throws here rather than corrupting the answer
// every such module shares.
/** @type {readonly Chunk[]} */
const EMPTY_CHUNKS = Object.freeze([]);

/**
 * Defines the module set to array function type used by this module.
 * @typedef {(set: ChunkModules) => Module[]} ModuleSetToArrayFunction
 */

/**
 * @template T
 * @type {WeakMap<ModuleComparator, ModuleSetToArrayFunction>}
 */
const createOrderedArrayFunctionMap = new WeakMap();

/**
 * Creates an ordered array function.
 * @template T
 * @param {ModuleComparator} comparator comparator function
 * @returns {ModuleSetToArrayFunction} set as ordered array
 */
const createOrderedArrayFunction = (comparator) => {
	let fn = createOrderedArrayFunctionMap.get(comparator);
	if (fn !== undefined) return fn;
	fn = (set) => {
		set.sortWith(comparator);
		return [...set];
	};
	createOrderedArrayFunctionMap.set(comparator, fn);
	return fn;
};

/**
 * Returns the size of the modules.
 * @param {Iterable<Module>} modules the modules to get the count/size of
 * @returns {number} the size of the modules
 */
const getModulesSize = (modules) => {
	let size = 0;
	for (const module of modules) {
		for (const type of module.getSourceTypes()) {
			size += module.size(type);
		}
	}
	return size;
};

/** @typedef {Record<string, number>} SizesOfModules */

/**
 * Gets modules sizes.
 * @param {Iterable<Module>} modules the sortable Set to get the size of
 * @returns {SizesOfModules} the sizes of the modules
 */
const getModulesSizes = (modules) => {
	/** @type {SizesOfModules} */
	const sizes = Object.create(null);
	for (const module of modules) {
		for (const type of module.getSourceTypes()) {
			sizes[type] = (sizes[type] || 0) + module.size(type);
		}
	}
	return sizes;
};

/**
 * Checks whether this module hash info is available chunk.
 * @param {Chunk} a chunk
 * @param {Chunk} b chunk
 * @returns {boolean} true, if a is always a parent of b
 */
const isAvailableChunk = (a, b) => {
	const queue = new Set(b.groupsIterable);
	for (const chunkGroup of queue) {
		if (a.isInGroup(chunkGroup)) continue;
		if (chunkGroup.isInitial()) return false;
		for (const parent of chunkGroup.parentsIterable) {
			queue.add(parent);
		}
	}
	return true;
};

/** @typedef {SortableSet<Chunk, Chunk[] | RuntimeSpecSet>} SortableChunks */
/** @typedef {Set<Chunk>} EntryInChunks */
/** @typedef {Set<Chunk>} RuntimeInChunks */
/** @typedef {string | number} ModuleId */
/** @typedef {RuntimeSpecMap<Set<string>, RuntimeRequirements>} ChunkGraphRuntimeRequirements */

/**
 * Cached hashes without connections may be shared by successive compilations.
 * The cache is immutable once shared; a writer replaces it on its first miss.
 * @extends {RuntimeSpecMap<string, bigint>}
 */
class ModuleGraphHashes extends RuntimeSpecMap {
	/**
	 * @param {ModuleGraphHashes=} clone the cache to copy
	 */
	constructor(clone) {
		super(clone);
		this.shared = false;
	}
}

/**
 * A module's hashes, which a rebuild reusing the seal may share with the build before.
 * The hashes are immutable once shared; a writer replaces them first.
 * @extends {RuntimeSpecMap<ModuleHashInfo>}
 */
class ModuleHashes extends RuntimeSpecMap {
	/**
	 * @param {ModuleHashes=} clone the hashes to copy
	 */
	constructor(clone) {
		super(clone);
		this.shared = false;
	}
}

class ChunkGraphModule {
	constructor() {
		// Most modules are in no chunk or one, so: nothing, an array holding that one
		// chunk, a SortableSet once a second arrives. A set costs 200 bytes against
		// an array's 56, and of 950 modules 948 hold none, 934 one in development.
		/** @type {SortableChunks | readonly Chunk[] | undefined} */
		this.chunks = undefined;
		// What `getModuleRuntimes` answered, for the states holding no set to cache
		// in. Dropped wherever `chunks` changes, as the set's own cache is.
		/** @type {RuntimeSpecSet | undefined} */
		this.runtimes = undefined;
		/** @type {EntryInChunks | undefined} */
		this.entryInChunks = undefined;
		/** @type {RuntimeInChunks | undefined} */
		this.runtimeInChunks = undefined;
		/** @type {ModuleHashes | undefined} */
		this.hashes = undefined;
		/** @type {ModuleId | null} */
		this.id = null;
		/** @type {ChunkGraphRuntimeRequirements | undefined} */
		this.runtimeRequirements = undefined;
		/** @type {ModuleGraphHashes | undefined} */
		this.graphHashes = undefined;
		/** @type {RuntimeSpecMap<string, string> | undefined} */
		this.graphHashesWithConnections = undefined;
		/** @type {number | undefined} its exports types as importers read them, recorded where a rebuild may copy graph hashes */
		this.exportsTypes = undefined;
	}
}

/** @typedef {WeakMap<Module, SourceTypes>} SourceTypesByModule */
/** @typedef {Map<Module, Entrypoint>} EntryModules */

class ChunkGraphChunk {
	constructor() {
		/** @type {ChunkModules} */
		this.modules = new SortableSet();
		/** @type {SourceTypesByModule | undefined} */
		this.sourceTypesByModule = undefined;
		/** @type {EntryModules} */
		this.entryModules = new Map();
		/** @type {SortableSet<RuntimeModule, never>} */
		this.runtimeModules = new SortableSet();
		/** @type {Set<RuntimeModule> | undefined} */
		this.fullHashModules = undefined;
		/** @type {Set<RuntimeModule> | undefined} */
		this.dependentHashModules = undefined;
		/** @type {RuntimeRequirements | undefined} */
		this.runtimeRequirements = undefined;
		/** @type {Set<string>} */
		this.runtimeRequirementsInTree = new Set();
		/** @type {ModulesBySourceType} */
		this._modulesBySourceType = defaultModulesBySourceType;
	}
}

/** @typedef {string | number} RuntimeId */
/** @typedef {Record<ModuleId, string>} IdToHashMap */
/** @typedef {Record<ChunkId, IdToHashMap>} ChunkModuleHashMap */
/** @typedef {Record<ChunkId, ModuleId[]>} ChunkModuleIdMap */
/** @typedef {Record<ChunkId, boolean>} ChunkConditionMap */

/** @typedef {(a: Module, b: Module) => -1 | 0 | 1} ModuleComparator */

// Reused by every comparison of exports infos, which never nests one in another
/** @type {Map<ExportsInfo, number>} */
const visitedExportsInfo = new Map();
/** @type {Map<ExportsInfo, number>} */
const previousVisitedExportsInfo = new Map();

/**
 * Whether two overwritten source type sets hold the same types in the same order, as a graph hash reads them.
 * @param {SourceTypes | undefined} a source types of one build
 * @param {SourceTypes | undefined} b source types of the other
 * @returns {boolean} true, when a graph hash reads the same from both
 */
const sameSourceTypes = (a, b) => {
	if (a === undefined || b === undefined) return a === b;
	if (a.size !== b.size) return false;
	const types = b.values();
	for (const type of a) {
		if (type !== types.next().value) return false;
	}
	return true;
};

class ChunkGraph {
	/**
	 * Creates an instance of ChunkGraph.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {HashFunction} hashFunction the hash function to use
	 */
	constructor(moduleGraph, hashFunction) {
		/**
		 * @private
		 * @type {WeakMap<Module, ChunkGraphModule>}
		 */
		this._modules = new WeakMap();
		/**
		 * @private
		 * @type {WeakMap<Chunk, ChunkGraphChunk>}
		 */
		this._chunks = new WeakMap();
		/**
		 * @private
		 * @type {WeakMap<AsyncDependenciesBlock, ChunkGroup>}
		 */
		this._blockChunkGroups = new WeakMap();
		/**
		 * @private
		 * @type {Map<string, RuntimeId>}
		 */
		this._runtimeIds = new Map();
		/**
		 * Module runtime requirement Sets stored without copying (ownership not
		 * transferred). They must be copied before being mutated.
		 * @private
		 * @type {WeakSet<RuntimeRequirements>}
		 */
		this._sharedModuleRuntimeRequirements = new WeakSet();
		/** @type {ModuleGraph} */
		this.moduleGraph = moduleGraph;

		// build-time execution (`Compilation.executeModule`) runs modules in a
		// CommonJS-style vm wrapper, so templates must not emit ESM-only syntax
		/** @type {boolean} */
		this.buildTimeExecution = false;

		/** @type {HashFunction} */
		this._hashFunction = hashFunction;
		// lets the per-module override lookup bail out until something sets one
		/** @type {boolean} */
		this._hasOverwrittenSourceTypes = false;

		this._getGraphRoots = this._getGraphRoots.bind(this);
	}

	/**
	 * Get chunk graph module.
	 * @private
	 * @param {Module} module the module
	 * @returns {ChunkGraphModule} internal module
	 */
	_getChunkGraphModule(module) {
		let cgm = this._modules.get(module);
		if (cgm === undefined) {
			cgm = new ChunkGraphModule();
			this._modules.set(module, cgm);
		}
		return cgm;
	}

	/**
	 * Get chunk graph chunk.
	 * @private
	 * @param {Chunk} chunk the chunk
	 * @returns {ChunkGraphChunk} internal chunk
	 */
	_getChunkGraphChunk(chunk) {
		let cgc = this._chunks.get(chunk);
		if (cgc === undefined) {
			cgc = new ChunkGraphChunk();
			this._chunks.set(chunk, cgc);
		}
		return cgc;
	}

	/**
	 * Returns the graph roots.
	 * @param {ChunkModules} set the sortable Set to get the roots of
	 * @returns {Module[]} the graph roots
	 */
	_getGraphRoots(set) {
		const { moduleGraph } = this;
		return [
			...findGraphRoots(set, (module) => {
				/** @type {Module[]} */
				const dependencies = [];
				// Converging transitive-only paths would reach a module once per path
				/** @type {Set<Module> | undefined} */
				let walked;
				/** @type {Module[]} */
				const stack = [module];
				while (stack.length > 0) {
					const current = /** @type {Module} */ (stack.pop());
					for (const connection of moduleGraph.getOutgoingConnections(
						current
					)) {
						const dependency = connection.module;
						if (!dependency) continue;
						const activeState = connection.getActiveState(undefined);
						if (activeState === false) continue;
						if (activeState === ModuleGraphConnection.TRANSITIVE_ONLY) {
							if (walked === undefined) walked = new Set();
							if (walked.has(dependency)) continue;
							walked.add(dependency);
							stack.push(dependency);
							continue;
						}
						dependencies.push(dependency);
					}
				}
				return dependencies;
			})
		].sort(compareModulesByIdentifier);
	}

	/**
	 * Records that a chunk contains a module, growing what the record holds from
	 * nothing to the one chunk to a set.
	 * @param {ChunkGraphModule} cgm the module's chunk graph record
	 * @param {Chunk} chunk the chunk containing it
	 * @returns {void}
	 */
	static _addModuleChunk(cgm, chunk) {
		const { chunks } = cgm;
		cgm.runtimes = undefined;
		if (chunks === undefined) {
			// Frozen because `getModuleChunks` hands this very array out: nothing here
			// writes to it after this, and a caller ignoring "do not modify" would
			// otherwise change membership without the chunk side hearing of it.
			cgm.chunks = Object.freeze([chunk]);
		} else if (chunks instanceof Set) {
			chunks.add(chunk);
		} else if (chunks[0] !== chunk) {
			/** @type {SortableChunks} */
			const set = new SortableSet(chunks);
			set.add(chunk);
			cgm.chunks = set;
		}
	}

	/**
	 * Records that a chunk no longer contains a module. A set is not shrunk back
	 * to an array, so a module that was in two chunks keeps the set.
	 * @param {ChunkGraphModule} cgm the module's chunk graph record
	 * @param {Chunk} chunk the chunk that no longer contains it
	 * @returns {void}
	 */
	static _removeModuleChunk(cgm, chunk) {
		const { chunks } = cgm;
		if (chunks === undefined) return;
		cgm.runtimes = undefined;
		if (chunks instanceof Set) chunks.delete(chunk);
		else if (chunks[0] === chunk) cgm.chunks = undefined;
	}

	/**
	 * Connects chunk and module.
	 * @param {Chunk} chunk the new chunk
	 * @param {Module} module the module
	 * @returns {void}
	 */
	connectChunkAndModule(chunk, module) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		ChunkGraph._addModuleChunk(cgm, chunk);
		cgc.modules.add(module);
	}

	/**
	 * Disconnects chunk and module.
	 * @param {Chunk} chunk the chunk
	 * @param {Module} module the module
	 * @returns {void}
	 */
	disconnectChunkAndModule(chunk, module) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		cgc.modules.delete(module);
		// No need to invalidate cgc._modulesBySourceType because we modified cgc.modules anyway
		if (cgc.sourceTypesByModule) cgc.sourceTypesByModule.delete(module);
		ChunkGraph._removeModuleChunk(cgm, chunk);
	}

	/**
	 * Processes the provided chunk.
	 * @param {Chunk} chunk the chunk which will be disconnected
	 * @returns {void}
	 */
	disconnectChunk(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		for (const module of cgc.modules) {
			const cgm = this._getChunkGraphModule(module);
			ChunkGraph._removeModuleChunk(cgm, chunk);
		}
		cgc.modules.clear();
		chunk.disconnectFromGroups();
		ChunkGraph.clearChunkGraphForChunk(chunk);
	}

	/**
	 * Processes the provided chunk.
	 * @param {Chunk} chunk the chunk
	 * @param {Iterable<Module>} modules the modules
	 * @returns {void}
	 */
	attachModules(chunk, modules) {
		const cgc = this._getChunkGraphChunk(chunk);
		for (const module of modules) {
			cgc.modules.add(module);
		}
	}

	/**
	 * Attach runtime modules.
	 * @param {Chunk} chunk the chunk
	 * @param {Iterable<RuntimeModule>} modules the runtime modules
	 * @returns {void}
	 */
	attachRuntimeModules(chunk, modules) {
		const cgc = this._getChunkGraphChunk(chunk);
		for (const module of modules) {
			cgc.runtimeModules.add(module);
		}
	}

	/**
	 * Attach full hash modules.
	 * @param {Chunk} chunk the chunk
	 * @param {Iterable<RuntimeModule>} modules the modules that require a full hash
	 * @returns {void}
	 */
	attachFullHashModules(chunk, modules) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.fullHashModules === undefined) cgc.fullHashModules = new Set();
		for (const module of modules) {
			cgc.fullHashModules.add(module);
		}
	}

	/**
	 * Attach dependent hash modules.
	 * @param {Chunk} chunk the chunk
	 * @param {Iterable<RuntimeModule>} modules the modules that require a full hash
	 * @returns {void}
	 */
	attachDependentHashModules(chunk, modules) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.dependentHashModules === undefined) {
			cgc.dependentHashModules = new Set();
		}
		for (const module of modules) {
			cgc.dependentHashModules.add(module);
		}
	}

	/**
	 * Processes the provided old module.
	 * @param {Module} oldModule the replaced module
	 * @param {Module} newModule the replacing module
	 * @returns {void}
	 */
	replaceModule(oldModule, newModule) {
		const oldCgm = this._getChunkGraphModule(oldModule);
		const newCgm = this._getChunkGraphModule(newModule);

		if (oldCgm.chunks !== undefined) {
			for (const chunk of oldCgm.chunks) {
				const cgc = this._getChunkGraphChunk(chunk);
				cgc.modules.delete(oldModule);
				cgc.modules.add(newModule);
				ChunkGraph._addModuleChunk(newCgm, chunk);
			}
			oldCgm.chunks = undefined;
			oldCgm.runtimes = undefined;
		}

		if (oldCgm.entryInChunks !== undefined) {
			if (newCgm.entryInChunks === undefined) {
				newCgm.entryInChunks = new Set();
			}
			for (const chunk of oldCgm.entryInChunks) {
				const cgc = this._getChunkGraphChunk(chunk);
				const old = /** @type {Entrypoint} */ (cgc.entryModules.get(oldModule));
				/** @type {EntryModules} */
				const newEntryModules = new Map();
				for (const [m, cg] of cgc.entryModules) {
					if (m === oldModule) {
						newEntryModules.set(newModule, old);
					} else {
						newEntryModules.set(m, cg);
					}
				}
				cgc.entryModules = newEntryModules;
				newCgm.entryInChunks.add(chunk);
			}
			oldCgm.entryInChunks = undefined;
		}

		if (oldCgm.runtimeInChunks !== undefined) {
			if (newCgm.runtimeInChunks === undefined) {
				newCgm.runtimeInChunks = new Set();
			}
			for (const chunk of oldCgm.runtimeInChunks) {
				const cgc = this._getChunkGraphChunk(chunk);
				cgc.runtimeModules.delete(/** @type {RuntimeModule} */ (oldModule));
				cgc.runtimeModules.add(/** @type {RuntimeModule} */ (newModule));
				newCgm.runtimeInChunks.add(chunk);
				if (
					cgc.fullHashModules !== undefined &&
					cgc.fullHashModules.has(/** @type {RuntimeModule} */ (oldModule))
				) {
					cgc.fullHashModules.delete(/** @type {RuntimeModule} */ (oldModule));
					cgc.fullHashModules.add(/** @type {RuntimeModule} */ (newModule));
				}
				if (
					cgc.dependentHashModules !== undefined &&
					cgc.dependentHashModules.has(/** @type {RuntimeModule} */ (oldModule))
				) {
					cgc.dependentHashModules.delete(
						/** @type {RuntimeModule} */ (oldModule)
					);
					cgc.dependentHashModules.add(
						/** @type {RuntimeModule} */ (newModule)
					);
				}
			}
			oldCgm.runtimeInChunks = undefined;
		}
	}

	/**
	 * Checks whether this chunk graph is module in chunk.
	 * @param {Module} module the checked module
	 * @param {Chunk} chunk the checked chunk
	 * @returns {boolean} true, if the chunk contains the module
	 */
	isModuleInChunk(module, chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.modules.has(module);
	}

	/**
	 * Checks whether this chunk graph is module in chunk group.
	 * @param {Module} module the checked module
	 * @param {ChunkGroup} chunkGroup the checked chunk group
	 * @returns {boolean} true, if the chunk contains the module
	 */
	isModuleInChunkGroup(module, chunkGroup) {
		for (const chunk of chunkGroup.chunks) {
			if (this.isModuleInChunk(module, chunk)) return true;
		}
		return false;
	}

	/**
	 * Checks whether this chunk graph is entry module.
	 * @param {Module} module the checked module
	 * @returns {boolean} true, if the module is entry of any chunk
	 */
	isEntryModule(module) {
		const cgm = this._getChunkGraphModule(module);
		return cgm.entryInChunks !== undefined;
	}

	/**
	 * Gets module chunks iterable.
	 * @param {Module} module the module
	 * @returns {Iterable<Chunk>} iterable of chunks (do not modify)
	 */
	getModuleChunksIterable(module) {
		const { chunks } = this._getChunkGraphModule(module);
		return chunks === undefined ? EMPTY_CHUNKS : chunks;
	}

	/**
	 * Gets ordered module chunks iterable.
	 * @param {Module} module the module
	 * @param {(a: Chunk, b: Chunk) => -1 | 0 | 1} sortFn sort function
	 * @returns {Iterable<Chunk>} iterable of chunks (do not modify)
	 */
	getOrderedModuleChunksIterable(module, sortFn) {
		const { chunks } = this._getChunkGraphModule(module);
		if (chunks === undefined) return EMPTY_CHUNKS;
		// One chunk is in order whatever the comparer says.
		if (!(chunks instanceof Set)) return chunks;
		chunks.sortWith(sortFn);
		return chunks;
	}

	/**
	 * Gets module chunks.
	 * @param {Module} module the module
	 * @returns {Chunk[]} array of chunks (cached, do not modify)
	 */
	getModuleChunks(module) {
		const { chunks } = this._getChunkGraphModule(module);
		if (chunks === undefined) return /** @type {Chunk[]} */ (EMPTY_CHUNKS);
		// The array a module in one chunk holds is already the answer, and frozen,
		// as the type this returns cannot say.
		return chunks instanceof Set
			? chunks.getFromCache(getArray)
			: /** @type {Chunk[]} */ (chunks);
	}

	/**
	 * Gets number of module chunks.
	 * @param {Module} module the module
	 * @returns {number} the number of chunk which contain the module
	 */
	getNumberOfModuleChunks(module) {
		const { chunks } = this._getChunkGraphModule(module);
		if (chunks === undefined) return 0;
		return chunks instanceof Set ? chunks.size : chunks.length;
	}

	/**
	 * Gets module runtimes.
	 * @param {Module} module the module
	 * @returns {RuntimeSpecSet} runtimes
	 */
	getModuleRuntimes(module) {
		return ChunkGraph._getRuntimes(this._getChunkGraphModule(module));
	}

	/**
	 * Gets the runtimes of a module from its record.
	 * @param {ChunkGraphModule} cgm the module's record
	 * @returns {RuntimeSpecSet} runtimes
	 */
	static _getRuntimes(cgm) {
		const { chunks } = cgm;
		if (chunks instanceof Set) {
			return chunks.getFromUnorderedCache(getModuleRuntimes);
		}
		// Kept on the record, which neither an array nor nothing can do: a build asks
		// this of every module several times, and scope hoisting leaves most of them
		// in no chunk at all.
		if (cgm.runtimes === undefined) {
			cgm.runtimes =
				chunks === undefined ? new RuntimeSpecSet() : getModuleRuntimes(chunks);
		}
		return cgm.runtimes;
	}

	/**
	 * Gets number of chunk modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {number} the number of modules which are contained in this chunk
	 */
	getNumberOfChunkModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.modules.size;
	}

	/**
	 * Gets number of chunk full hash modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {number} the number of full hash modules which are contained in this chunk
	 */
	getNumberOfChunkFullHashModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.fullHashModules === undefined ? 0 : cgc.fullHashModules.size;
	}

	/**
	 * Gets chunk modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<Built>} return the modules for this chunk
	 */
	getChunkModulesIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return /** @type {Iterable<Built>} */ (cgc.modules);
	}

	/**
	 * Gets chunk modules iterable by source type.
	 * @param {Chunk} chunk the chunk
	 * @param {string} sourceType source type
	 * @returns {Iterable<Built> | undefined} return the modules for this chunk
	 */
	getChunkModulesIterableBySourceType(chunk, sourceType) {
		const cgc = this._getChunkGraphChunk(chunk);
		const modulesWithSourceType = cgc.modules
			.getFromUnorderedCache(cgc._modulesBySourceType)
			.get(sourceType);
		return /** @type {Iterable<Built> | undefined} */ (modulesWithSourceType);
	}

	/**
	 * Sets chunk module source types.
	 * @param {Chunk} chunk chunk
	 * @param {Module} module chunk module
	 * @param {SourceTypes} sourceTypes source types
	 */
	setChunkModuleSourceTypes(chunk, module, sourceTypes) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.sourceTypesByModule === undefined) {
			cgc.sourceTypesByModule = new WeakMap();
		}
		cgc.sourceTypesByModule.set(module, sourceTypes);
		this._hasOverwrittenSourceTypes = true;
		// Update cgc._modulesBySourceType to invalidate the cache
		cgc._modulesBySourceType = modulesBySourceType(cgc.sourceTypesByModule);
	}

	/**
	 * Gets chunk module source types.
	 * @param {Chunk} chunk chunk
	 * @param {Module} module chunk module
	 * @returns {SourceTypes} source types
	 */
	getChunkModuleSourceTypes(chunk, module) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.sourceTypesByModule === undefined) {
			return module.getSourceTypes();
		}
		return cgc.sourceTypesByModule.get(module) || module.getSourceTypes();
	}

	/**
	 * Gets module source types.
	 * @param {Module} module module
	 * @returns {SourceTypes} source types
	 */
	getModuleSourceTypes(module) {
		return (
			this._getOverwrittenModuleSourceTypes(module) || module.getSourceTypes()
		);
	}

	/**
	 * Get overwritten module source types.
	 * @param {Module} module module
	 * @returns {SourceTypes | undefined} source types
	 */
	_getOverwrittenModuleSourceTypes(module) {
		if (!this._hasOverwrittenSourceTypes) return;
		const { chunks } = this._getChunkGraphModule(module);
		// most modules sit in one chunk: answer without an iterator, as the loop would
		if (
			chunks !== undefined &&
			!(chunks instanceof Set) &&
			chunks.length === 1
		) {
			const { sourceTypesByModule } = this._getChunkGraphChunk(chunks[0]);
			return sourceTypesByModule === undefined
				? undefined
				: sourceTypesByModule.get(module);
		}
		let newSet = false;
		/** @type {Set<SourceType> | undefined} */
		let sourceTypes;
		for (const chunk of this.getModuleChunksIterable(module)) {
			const cgc = this._getChunkGraphChunk(chunk);
			if (cgc.sourceTypesByModule === undefined) return;
			const st = cgc.sourceTypesByModule.get(module);
			if (st === undefined) return;
			if (!sourceTypes) {
				sourceTypes = /** @type {Set<SourceType>} */ (st);
			} else if (!newSet) {
				for (const type of st) {
					if (!newSet) {
						if (!sourceTypes.has(type)) {
							newSet = true;
							sourceTypes = new Set(sourceTypes);
							sourceTypes.add(type);
						}
					} else {
						sourceTypes.add(type);
					}
				}
			} else {
				for (const type of st) sourceTypes.add(type);
			}
		}

		return sourceTypes;
	}

	/**
	 * Gets ordered chunk modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @param {ModuleComparator} comparator comparator function
	 * @returns {Iterable<Built>} return the modules for this chunk
	 */
	getOrderedChunkModulesIterable(chunk, comparator) {
		const cgc = this._getChunkGraphChunk(chunk);
		cgc.modules.sortWith(comparator);
		return /** @type {Iterable<Built>} */ (cgc.modules);
	}

	/**
	 * Gets ordered chunk modules iterable by source type.
	 * @param {Chunk} chunk the chunk
	 * @param {string} sourceType source type
	 * @param {ModuleComparator} comparator comparator function
	 * @returns {Iterable<Built> | undefined} return the modules for this chunk
	 */
	getOrderedChunkModulesIterableBySourceType(chunk, sourceType, comparator) {
		const cgc = this._getChunkGraphChunk(chunk);
		const modulesWithSourceType = cgc.modules
			.getFromUnorderedCache(cgc._modulesBySourceType)
			.get(sourceType);
		if (modulesWithSourceType === undefined) return;
		modulesWithSourceType.sortWith(comparator);
		return /** @type {Iterable<Built>} */ (modulesWithSourceType);
	}

	/**
	 * Gets chunk modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {Built[]} return the modules for this chunk (cached, do not modify)
	 */
	getChunkModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return /** @type {Built[]} */ (cgc.modules.getFromUnorderedCache(getArray));
	}

	/**
	 * Gets ordered chunk modules.
	 * @param {Chunk} chunk the chunk
	 * @param {ModuleComparator} comparator comparator function
	 * @returns {Built[]} return the modules for this chunk (cached, do not modify)
	 */
	getOrderedChunkModules(chunk, comparator) {
		const cgc = this._getChunkGraphChunk(chunk);
		const arrayFunction = createOrderedArrayFunction(comparator);
		return /** @type {Built[]} */ (
			cgc.modules.getFromUnorderedCache(arrayFunction)
		);
	}

	/**
	 * Gets chunk module id map.
	 * @param {Chunk} chunk the chunk
	 * @param {ModuleFilterPredicate} filterFn function used to filter modules
	 * @param {boolean} includeAllChunks all chunks or only async chunks
	 * @returns {ChunkModuleIdMap} chunk to module ids object
	 */
	getChunkModuleIdMap(chunk, filterFn, includeAllChunks = false) {
		/** @type {ChunkModuleIdMap} */
		const chunkModuleIdMap = Object.create(null);
		const comparator = compareModulesById(this);

		for (const asyncChunk of includeAllChunks
			? chunk.getAllReferencedChunks()
			: chunk.getAllAsyncChunks()) {
			/** @type {ModuleId[] | undefined} */
			let array;
			for (const module of this.getOrderedChunkModulesIterable(
				asyncChunk,
				comparator
			)) {
				if (filterFn(module)) {
					if (array === undefined) {
						array = [];
						chunkModuleIdMap[/** @type {ChunkId} */ (asyncChunk.id)] = array;
					}
					const moduleId = /** @type {ModuleId} */ (this.getModuleId(module));
					array.push(moduleId);
				}
			}
		}

		return chunkModuleIdMap;
	}

	/**
	 * Gets chunk module rendered hash map.
	 * @param {Chunk} chunk the chunk
	 * @param {ModuleFilterPredicate} filterFn function used to filter modules
	 * @param {number} hashLength length of the hash
	 * @param {boolean} includeAllChunks all chunks or only async chunks
	 * @returns {ChunkModuleHashMap} chunk to module id to module hash object
	 */
	getChunkModuleRenderedHashMap(
		chunk,
		filterFn,
		hashLength = 0,
		includeAllChunks = false
	) {
		/** @type {ChunkModuleHashMap} */
		const chunkModuleHashMap = Object.create(null);
		const comparator = compareModulesById(this);

		for (const asyncChunk of includeAllChunks
			? chunk.getAllReferencedChunks()
			: chunk.getAllAsyncChunks()) {
			/** @type {IdToHashMap | undefined} */
			let idToHashMap;
			for (const module of this.getOrderedChunkModulesIterable(
				asyncChunk,
				comparator
			)) {
				if (filterFn(module)) {
					if (idToHashMap === undefined) {
						/** @type {IdToHashMap} */
						idToHashMap = Object.create(null);
						chunkModuleHashMap[/** @type {ChunkId} */ (asyncChunk.id)] =
							/** @type {IdToHashMap} */
							(idToHashMap);
					}
					const moduleId = this.getModuleId(module);
					const hash = this.getRenderedModuleHash(module, asyncChunk.runtime);
					/** @type {IdToHashMap} */
					(idToHashMap)[/** @type {ModuleId} */ (moduleId)] = hashLength
						? hash.slice(0, hashLength)
						: hash;
				}
			}
		}

		return chunkModuleHashMap;
	}

	/**
	 * Gets chunk condition map.
	 * @param {Chunk} chunk the chunk
	 * @param {ChunkFilterPredicate} filterFn function used to filter chunks
	 * @returns {ChunkConditionMap} chunk condition map
	 */
	getChunkConditionMap(chunk, filterFn) {
		/** @type {ChunkConditionMap} */
		const map = Object.create(null);
		for (const c of chunk.getAllReferencedChunks()) {
			map[/** @type {ChunkId} */ (c.id)] = filterFn(c, this);
		}
		return map;
	}

	/**
	 * Checks whether this chunk graph contains the chunk.
	 * @param {Chunk} chunk the chunk
	 * @param {ModuleFilterPredicate} filterFn predicate function used to filter modules
	 * @param {ChunkFilterPredicate=} filterChunkFn predicate function used to filter chunks
	 * @returns {boolean} return true if module exists in graph
	 */
	hasModuleInGraph(chunk, filterFn, filterChunkFn) {
		const queue = new Set(chunk.groupsIterable);
		/** @type {Set<Chunk>} */
		const chunksProcessed = new Set();

		for (const chunkGroup of queue) {
			for (const innerChunk of chunkGroup.chunks) {
				if (!chunksProcessed.has(innerChunk)) {
					chunksProcessed.add(innerChunk);
					if (!filterChunkFn || filterChunkFn(innerChunk, this)) {
						for (const module of this.getChunkModulesIterable(innerChunk)) {
							if (filterFn(module)) {
								return true;
							}
						}
					}
				}
			}
			for (const child of chunkGroup.childrenIterable) {
				queue.add(child);
			}
		}
		return false;
	}

	/**
	 * Compares the provided values and returns their ordering.
	 * @param {Chunk} chunkA first chunk
	 * @param {Chunk} chunkB second chunk
	 * @returns {-1 | 0 | 1} this is a comparator function like sort and returns -1, 0, or 1 based on sort order
	 */
	compareChunks(chunkA, chunkB) {
		const cgcA = this._getChunkGraphChunk(chunkA);
		const cgcB = this._getChunkGraphChunk(chunkB);
		if (cgcA.modules.size > cgcB.modules.size) return -1;
		if (cgcA.modules.size < cgcB.modules.size) return 1;
		cgcA.modules.sortWith(compareModulesByIdentifier);
		cgcB.modules.sortWith(compareModulesByIdentifier);
		return compareModuleIterables(cgcA.modules, cgcB.modules);
	}

	/**
	 * Gets chunk modules size.
	 * @param {Chunk} chunk the chunk
	 * @returns {number} total size of all modules in the chunk
	 */
	getChunkModulesSize(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.modules.getFromUnorderedCache(getModulesSize);
	}

	/**
	 * Gets chunk modules sizes.
	 * @param {Chunk} chunk the chunk
	 * @returns {Record<string, number>} total sizes of all modules in the chunk by source type
	 */
	getChunkModulesSizes(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.modules.getFromUnorderedCache(getModulesSizes);
	}

	/**
	 * Gets chunk root modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {Built[]} root modules of the chunks (ordered by identifier)
	 */
	getChunkRootModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return /** @type {Built[]} */ (
			cgc.modules.getFromUnorderedCache(this._getGraphRoots)
		);
	}

	/**
	 * Returns total size of the chunk.
	 * @param {Chunk} chunk the chunk
	 * @param {ChunkSizeOptions} options options object
	 * @returns {number} total size of the chunk
	 */
	getChunkSize(chunk, options = {}) {
		const cgc = this._getChunkGraphChunk(chunk);
		const modulesSize = cgc.modules.getFromUnorderedCache(getModulesSize);
		const chunkOverhead =
			typeof options.chunkOverhead === "number" ? options.chunkOverhead : 10000;
		const entryChunkMultiplicator =
			typeof options.entryChunkMultiplicator === "number"
				? options.entryChunkMultiplicator
				: 10;
		return (
			chunkOverhead +
			modulesSize * (chunk.canBeInitial() ? entryChunkMultiplicator : 1)
		);
	}

	/**
	 * Gets integrated chunks size.
	 * @param {Chunk} chunkA chunk
	 * @param {Chunk} chunkB chunk
	 * @param {ChunkSizeOptions} options options object
	 * @returns {number} total size of the chunk or false if chunks can't be integrated
	 */
	getIntegratedChunksSize(chunkA, chunkB, options = {}) {
		const { modules: modulesA } = this._getChunkGraphChunk(chunkA);
		const { modules: modulesB } = this._getChunkGraphChunk(chunkB);
		let modulesSize =
			modulesA.getFromUnorderedCache(getModulesSize) +
			modulesB.getFromUnorderedCache(getModulesSize);
		// Called for every pair of chunks, so shared modules are found without a new set.
		const aIsSmaller = modulesA.size < modulesB.size;
		const larger = aIsSmaller ? modulesB : modulesA;
		for (const module of aIsSmaller ? modulesA : modulesB) {
			if (!larger.has(module)) continue;
			for (const type of module.getSourceTypes()) {
				modulesSize -= module.size(type);
			}
		}
		const chunkOverhead =
			typeof options.chunkOverhead === "number" ? options.chunkOverhead : 10000;
		const entryChunkMultiplicator =
			typeof options.entryChunkMultiplicator === "number"
				? options.entryChunkMultiplicator
				: 10;
		return (
			chunkOverhead +
			modulesSize *
				(chunkA.canBeInitial() || chunkB.canBeInitial()
					? entryChunkMultiplicator
					: 1)
		);
	}

	/**
	 * Checks whether it can chunks be integrated.
	 * @param {Chunk} chunkA chunk
	 * @param {Chunk} chunkB chunk
	 * @returns {boolean} true, if chunks could be integrated
	 */
	canChunksBeIntegrated(chunkA, chunkB) {
		if (chunkA.preventIntegration || chunkB.preventIntegration) {
			return false;
		}

		const hasRuntimeA = chunkA.hasRuntime();
		const hasRuntimeB = chunkB.hasRuntime();

		if (hasRuntimeA !== hasRuntimeB) {
			if (hasRuntimeA) {
				return isAvailableChunk(chunkA, chunkB);
			} else if (hasRuntimeB) {
				return isAvailableChunk(chunkB, chunkA);
			}

			return false;
		}

		return !(
			this.getNumberOfEntryModules(chunkA) > 0 ||
			this.getNumberOfEntryModules(chunkB) > 0
		);
	}

	/**
	 * Processes the provided chunk a.
	 * @param {Chunk} chunkA the target chunk
	 * @param {Chunk} chunkB the chunk to integrate
	 * @param {Map<string, Chunk>=} namedChunks named chunks whose entries for chunk b are moved to chunk a
	 * @returns {void}
	 */
	integrateChunks(chunkA, chunkB, namedChunks) {
		// Decide for one name (deterministic)
		if (chunkA.name && chunkB.name) {
			if (
				this.getNumberOfEntryModules(chunkA) > 0 ===
				this.getNumberOfEntryModules(chunkB) > 0
			) {
				// When both chunks have entry modules or none have one, use
				// shortest name
				if (chunkA.name.length !== chunkB.name.length) {
					chunkA.name =
						chunkA.name.length < chunkB.name.length ? chunkA.name : chunkB.name;
				} else {
					chunkA.name = chunkA.name < chunkB.name ? chunkA.name : chunkB.name;
				}
			} else if (this.getNumberOfEntryModules(chunkB) > 0) {
				// Pick the name of the chunk with the entry module
				chunkA.name = chunkB.name;
			}
		} else if (chunkB.name) {
			chunkA.name = chunkB.name;
		}

		// Merge id name hints
		for (const hint of chunkB.idNameHints) {
			chunkA.idNameHints.add(hint);
		}

		// Merge runtime
		chunkA.runtime = mergeRuntime(chunkA.runtime, chunkB.runtime);

		// getChunkModules is used here to create a clone, because disconnectChunkAndModule modifies
		for (const module of this.getChunkModules(chunkB)) {
			this.disconnectChunkAndModule(chunkB, module);
			this.connectChunkAndModule(chunkA, module);
		}

		for (const [
			module,
			chunkGroup
		] of this.getChunkEntryModulesWithChunkGroupIterable(chunkB)) {
			this.disconnectChunkAndEntryModule(chunkB, module);
			this.connectChunkAndEntryModule(
				chunkA,
				module,
				/** @type {Entrypoint} */
				(chunkGroup)
			);
		}

		for (const chunkGroup of chunkB.groupsIterable) {
			chunkGroup.replaceChunk(chunkB, chunkA);
			chunkA.addGroup(chunkGroup);
			chunkB.removeGroup(chunkGroup);
		}

		if (namedChunks) {
			for (const [name, chunk] of namedChunks) {
				if (chunk === chunkB) namedChunks.set(name, chunkA);
			}
		}
		ChunkGraph.clearChunkGraphForChunk(chunkB);
	}

	/**
	 * Upgrade dependent to full hash modules.
	 * @param {Chunk} chunk the chunk to upgrade
	 * @returns {void}
	 */
	upgradeDependentToFullHashModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.dependentHashModules === undefined) return;
		if (cgc.fullHashModules === undefined) {
			cgc.fullHashModules = cgc.dependentHashModules;
		} else {
			for (const m of cgc.dependentHashModules) {
				cgc.fullHashModules.add(m);
			}
			cgc.dependentHashModules = undefined;
		}
	}

	/**
	 * Checks whether this chunk graph is entry module in chunk.
	 * @param {Module} module the checked module
	 * @param {Chunk} chunk the checked chunk
	 * @returns {boolean} true, if the chunk contains the module as entry
	 */
	isEntryModuleInChunk(module, chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.entryModules.has(module);
	}

	/**
	 * Returns the chunks the module is an entry module of.
	 * @param {Module} module the module
	 * @returns {Iterable<Chunk>} iterable of chunks (do not modify)
	 */
	getModuleEntryChunksIterable(module) {
		const cgm = this._getChunkGraphModule(module);
		return cgm.entryInChunks || [];
	}

	/**
	 * Connects chunk and entry module.
	 * @param {Chunk} chunk the new chunk
	 * @param {Module} module the entry module
	 * @param {Entrypoint} entrypoint the chunk group which must be loaded before the module is executed
	 * @returns {void}
	 */
	connectChunkAndEntryModule(chunk, module, entrypoint) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgm.entryInChunks === undefined) {
			cgm.entryInChunks = new Set();
		}
		cgm.entryInChunks.add(chunk);
		cgc.entryModules.set(module, entrypoint);
	}

	/**
	 * Connects chunk and runtime module.
	 * @param {Chunk} chunk the new chunk
	 * @param {RuntimeModule} module the runtime module
	 * @returns {void}
	 */
	connectChunkAndRuntimeModule(chunk, module) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgm.runtimeInChunks === undefined) {
			cgm.runtimeInChunks = new Set();
		}
		cgm.runtimeInChunks.add(chunk);
		cgc.runtimeModules.add(module);
	}

	/**
	 * Adds full hash module to chunk.
	 * @param {Chunk} chunk the new chunk
	 * @param {RuntimeModule} module the module that require a full hash
	 * @returns {void}
	 */
	addFullHashModuleToChunk(chunk, module) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.fullHashModules === undefined) cgc.fullHashModules = new Set();
		cgc.fullHashModules.add(module);
	}

	/**
	 * Adds dependent hash module to chunk.
	 * @param {Chunk} chunk the new chunk
	 * @param {RuntimeModule} module the module that require a full hash
	 * @returns {void}
	 */
	addDependentHashModuleToChunk(chunk, module) {
		const cgc = this._getChunkGraphChunk(chunk);
		if (cgc.dependentHashModules === undefined) {
			cgc.dependentHashModules = new Set();
		}
		cgc.dependentHashModules.add(module);
	}

	/**
	 * Disconnects chunk and entry module.
	 * @param {Chunk} chunk the new chunk
	 * @param {Module} module the entry module
	 * @returns {void}
	 */
	disconnectChunkAndEntryModule(chunk, module) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		/** @type {EntryInChunks} */
		(cgm.entryInChunks).delete(chunk);
		if (/** @type {EntryInChunks} */ (cgm.entryInChunks).size === 0) {
			cgm.entryInChunks = undefined;
		}
		cgc.entryModules.delete(module);
	}

	/**
	 * Disconnects chunk and runtime module.
	 * @param {Chunk} chunk the new chunk
	 * @param {RuntimeModule} module the runtime module
	 * @returns {void}
	 */
	disconnectChunkAndRuntimeModule(chunk, module) {
		const cgm = this._getChunkGraphModule(module);
		const cgc = this._getChunkGraphChunk(chunk);
		/** @type {RuntimeInChunks} */
		(cgm.runtimeInChunks).delete(chunk);
		if (/** @type {RuntimeInChunks} */ (cgm.runtimeInChunks).size === 0) {
			cgm.runtimeInChunks = undefined;
		}
		cgc.runtimeModules.delete(module);
	}

	/**
	 * Disconnects entry module.
	 * @param {Module} module the entry module, it will no longer be entry
	 * @returns {void}
	 */
	disconnectEntryModule(module) {
		const cgm = this._getChunkGraphModule(module);
		for (const chunk of /** @type {EntryInChunks} */ (cgm.entryInChunks)) {
			const cgc = this._getChunkGraphChunk(chunk);
			cgc.entryModules.delete(module);
		}
		cgm.entryInChunks = undefined;
	}

	/**
	 * Disconnects entries.
	 * @param {Chunk} chunk the chunk, for which all entries will be removed
	 * @returns {void}
	 */
	disconnectEntries(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		for (const module of cgc.entryModules.keys()) {
			const cgm = this._getChunkGraphModule(module);
			/** @type {EntryInChunks} */
			(cgm.entryInChunks).delete(chunk);
			if (/** @type {EntryInChunks} */ (cgm.entryInChunks).size === 0) {
				cgm.entryInChunks = undefined;
			}
		}
		cgc.entryModules.clear();
	}

	/**
	 * Gets number of entry modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {number} the amount of entry modules in chunk
	 */
	getNumberOfEntryModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.entryModules.size;
	}

	/**
	 * Gets number of runtime modules.
	 * @param {Chunk} chunk the chunk
	 * @returns {number} the amount of entry modules in chunk
	 */
	getNumberOfRuntimeModules(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.runtimeModules.size;
	}

	/**
	 * Gets chunk entry modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<Built>} iterable of modules (do not modify)
	 */
	getChunkEntryModulesIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return /** @type {Iterable<Built>} */ (cgc.entryModules.keys());
	}

	/**
	 * Gets chunk entry dependent chunks iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<Chunk>} iterable of chunks
	 */
	getChunkEntryDependentChunksIterable(chunk) {
		/** @type {Chunks} */
		const set = new Set();
		for (const chunkGroup of chunk.groupsIterable) {
			if (chunkGroup.isEntrypoint()) {
				const entrypointChunk = chunkGroup.getEntrypointChunk();
				const cgc = this._getChunkGraphChunk(entrypointChunk);
				for (const chunkGroup of cgc.entryModules.values()) {
					for (const c of chunkGroup.chunks) {
						if (c !== chunk && c !== entrypointChunk && !c.hasRuntime()) {
							set.add(c);
						}
					}
				}
			}
		}

		return set;
	}

	/**
	 * Gets runtime chunk dependent chunks iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<Chunk>} iterable of chunks and include chunks from children entrypoints
	 */
	getRuntimeChunkDependentChunksIterable(chunk) {
		/** @type {Chunks} */
		const set = new Set();

		/** @type {Entrypoints} */
		const entrypoints = new Set();

		for (const chunkGroup of chunk.groupsIterable) {
			if (chunkGroup.isEntrypoint()) {
				if (entrypoints.has(chunkGroup)) continue;
				entrypoints.add(chunkGroup);
				// `entrypoints` doubles as the visited set: a diamond of `dependOn`
				// edges would otherwise re-traverse the shared entrypoint per path
				const queue = [chunkGroup];
				for (let i = 0; i < queue.length; i++) {
					const current = queue[i];
					let hasChildrenEntrypoint = false;
					for (const child of current.childrenIterable) {
						if (child.isEntrypoint() && child.dependOn(current)) {
							hasChildrenEntrypoint = true;
							if (!entrypoints.has(child)) {
								entrypoints.add(child);
								queue.push(child);
							}
						}
					}
					// an entrypoint others depend on has to be loaded before them,
					// unless it is the runtime chunk itself or carries its own runtime
					if (hasChildrenEntrypoint) {
						const entrypointChunk = current.getEntrypointChunk();
						if (entrypointChunk !== chunk && !entrypointChunk.hasRuntime()) {
							set.add(entrypointChunk);
						}
					}
				}
			}
		}

		for (const entrypoint of entrypoints) {
			const entrypointChunk = entrypoint.getEntrypointChunk();
			const cgc = this._getChunkGraphChunk(entrypointChunk);
			for (const chunkGroup of cgc.entryModules.values()) {
				for (const c of chunkGroup.chunks) {
					if (c !== chunk && c !== entrypointChunk && !c.hasRuntime()) {
						set.add(c);
					}
				}
			}
		}
		return set;
	}

	/**
	 * Checks whether this chunk graph contains the chunk.
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true, when it has dependent chunks
	 */
	hasChunkEntryDependentChunks(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		for (const chunkGroup of cgc.entryModules.values()) {
			for (const c of chunkGroup.chunks) {
				if (c !== chunk) {
					return true;
				}
			}
		}
		return false;
	}

	/**
	 * Gets chunk runtime modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<RuntimeModule>} iterable of modules (do not modify)
	 */
	getChunkRuntimeModulesIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.runtimeModules;
	}

	/**
	 * Gets chunk runtime modules in order.
	 * @param {Chunk} chunk the chunk
	 * @returns {RuntimeModule[]} array of modules in order of execution
	 */
	getChunkRuntimeModulesInOrder(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		const array = [...cgc.runtimeModules];
		array.sort(compareRuntimeModulesByStage);
		return array;
	}

	/**
	 * Gets chunk full hash modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<RuntimeModule> | undefined} iterable of modules (do not modify)
	 */
	getChunkFullHashModulesIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.fullHashModules;
	}

	/**
	 * Gets chunk full hash modules set.
	 * @param {Chunk} chunk the chunk
	 * @returns {ReadonlySet<RuntimeModule> | undefined} set of modules (do not modify)
	 */
	getChunkFullHashModulesSet(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.fullHashModules;
	}

	/**
	 * Gets chunk dependent hash modules iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<RuntimeModule> | undefined} iterable of modules (do not modify)
	 */
	getChunkDependentHashModulesIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.dependentHashModules;
	}

	/**
	 * Gets chunk entry modules with chunk group iterable.
	 * @param {Chunk} chunk the chunk
	 * @returns {Iterable<EntryModuleWithChunkGroup>} iterable of modules (do not modify)
	 */
	getChunkEntryModulesWithChunkGroupIterable(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.entryModules;
	}

	/**
	 * Gets block chunk group.
	 * @param {AsyncDependenciesBlock} depBlock the async block
	 * @returns {ChunkGroup | undefined} the chunk group
	 */
	getBlockChunkGroup(depBlock) {
		return this._blockChunkGroups.get(depBlock);
	}

	/**
	 * Connects block and chunk group.
	 * @param {AsyncDependenciesBlock} depBlock the async block
	 * @param {ChunkGroup} chunkGroup the chunk group
	 * @returns {void}
	 */
	connectBlockAndChunkGroup(depBlock, chunkGroup) {
		this._blockChunkGroups.set(depBlock, chunkGroup);
		chunkGroup.addBlock(depBlock);
	}

	/**
	 * Give a rebuilt module's new async block the chunk group of the block it replaced.
	 * The group's origins in that module take the new block's location and request.
	 * @param {AsyncDependenciesBlock} oldBlock the block before the rebuild
	 * @param {AsyncDependenciesBlock} newBlock the block after the rebuild
	 * @param {Module} module the rebuilt module
	 * @returns {void}
	 */
	_replaceBlock(oldBlock, newBlock, module) {
		const chunkGroup = this._blockChunkGroups.get(oldBlock);
		if (chunkGroup === undefined) return;
		this._blockChunkGroups.delete(oldBlock);
		chunkGroup._blocks.delete(oldBlock);
		this.connectBlockAndChunkGroup(newBlock, chunkGroup);
		for (const origin of chunkGroup.origins) {
			if (origin.module === module && origin.loc === oldBlock.loc) {
				origin.loc = /** @type {DependencyLocation} */ (newBlock.loc);
				origin.request = /** @type {string} */ (newBlock.request);
			}
		}
	}

	/**
	 * Copy what another chunk graph holds for the given modules, chunks and chunk groups, as a rebuild reusing a seal needs it.
	 * That is each module's id and chunks, each chunk's entry modules and source types, each block's chunk group and the runtime ids.
	 * @param {ChunkGraph} previous the chunk graph to copy
	 * @param {Map<Chunk, Chunk>} chunks each chunk of `previous` and its copy
	 * @param {Map<ChunkGroup, ChunkGroup>} chunkGroups each chunk group of `previous` and its copy
	 * @param {Set<Module>} modules the modules to copy, which leaves out runtime modules
	 * @returns {void}
	 */
	_copyFrom(previous, chunks, chunkGroups, modules) {
		// modules of one chunk share its frozen array and runtimes
		/** @type {Map<Chunk, ChunkGraphModule>} */
		const byChunk = new Map();
		// a module keeps its chunks' order, which orders its merged source types
		// WHY: these walks run once per rebuild over every module, too rarely for V8
		// to optimize away a `for...of` iterator result per module; `forEach` allocates none
		modules.forEach((module) => {
			const previousCgm = previous._modules.get(module);
			if (previousCgm === undefined) return;
			const cgm = this._getChunkGraphModule(module);
			cgm.id = previousCgm.id;
			const moduleChunks = previousCgm.chunks;
			if (moduleChunks === undefined) return;
			if (moduleChunks instanceof Set) {
				for (const chunk of moduleChunks) {
					ChunkGraph._addModuleChunk(
						cgm,
						/** @type {Chunk} */ (chunks.get(chunk))
					);
				}
				return;
			}
			let shared = byChunk.get(moduleChunks[0]);
			if (shared === undefined) {
				shared = new ChunkGraphModule();
				ChunkGraph._addModuleChunk(
					shared,
					/** @type {Chunk} */ (chunks.get(moduleChunks[0]))
				);
				shared.runtimes = getModuleRuntimes(
					/** @type {readonly Chunk[]} */ (shared.chunks)
				);
				byChunk.set(moduleChunks[0], shared);
			}
			cgm.chunks = shared.chunks;
			cgm.runtimes = shared.runtimes;
		});
		for (const [chunk, copy] of chunks) {
			const cgc = previous._getChunkGraphChunk(chunk);
			const { sourceTypesByModule } = cgc;
			const copyModules = this._getChunkGraphChunk(copy).modules;
			cgc.modules.forEach((module) => {
				if (!modules.has(module)) return;
				copyModules.add(module);
				const sourceTypes =
					sourceTypesByModule !== undefined
						? sourceTypesByModule.get(module)
						: undefined;
				if (sourceTypes !== undefined) {
					this.setChunkModuleSourceTypes(copy, module, sourceTypes);
				}
			});
			for (const [module, entrypoint] of cgc.entryModules) {
				this.connectChunkAndEntryModule(
					copy,
					module,
					/** @type {Entrypoint} */ (chunkGroups.get(entrypoint))
				);
			}
		}
		for (const [chunkGroup, copy] of chunkGroups) {
			for (const block of chunkGroup._blocks) {
				this.connectBlockAndChunkGroup(block, copy);
			}
		}
		for (const [runtime, id] of previous._runtimeIds) {
			this._runtimeIds.set(runtime, id);
		}
	}

	/**
	 * Disconnects chunk group.
	 * @param {ChunkGroup} chunkGroup the chunk group
	 * @returns {void}
	 */
	disconnectChunkGroup(chunkGroup) {
		for (const block of chunkGroup.blocksIterable) {
			this._blockChunkGroups.delete(block);
		}
		// TODO refactor by moving blocks list into ChunkGraph
		chunkGroup._blocks.clear();
	}

	/**
	 * Returns the id of the module.
	 * @param {Module} module the module
	 * @returns {ModuleId | null} the id of the module
	 */
	getModuleId(module) {
		const cgm = this._getChunkGraphModule(module);
		return cgm.id;
	}

	/**
	 * Updates module id using the provided module.
	 * @param {Module} module the module
	 * @param {ModuleId} id the id of the module
	 * @returns {void}
	 */
	setModuleId(module, id) {
		const cgm = this._getChunkGraphModule(module);
		cgm.id = id;
	}

	/**
	 * Returns the id of the runtime.
	 * @param {string} runtime runtime
	 * @returns {RuntimeId} the id of the runtime
	 */
	getRuntimeId(runtime) {
		return /** @type {RuntimeId} */ (this._runtimeIds.get(runtime));
	}

	/**
	 * Updates runtime id using the provided runtime.
	 * @param {string} runtime runtime
	 * @param {RuntimeId} id the id of the runtime
	 * @returns {void}
	 */
	setRuntimeId(runtime, id) {
		this._runtimeIds.set(runtime, id);
	}

	/**
	 * Get module hash info.
	 * @template T
	 * @param {Module} module the module
	 * @param {RuntimeSpecMap<T>} hashes hashes data
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {T} hash
	 */
	_getModuleHashInfo(module, hashes, runtime) {
		if (!hashes) {
			throw new Error(
				`Module ${module.identifier()} has no hash info for runtime ${runtimeToString(
					runtime
				)} (hashes not set at all)`
			);
		} else if (runtime === undefined) {
			const hashInfoItems = new Set(hashes.values());
			if (hashInfoItems.size !== 1) {
				throw new Error(
					`No unique hash info entry for unspecified runtime for ${module.identifier()} (existing runtimes: ${Array.from(
						hashes.keys(),
						(r) => runtimeToString(r)
					).join(", ")}).
Caller might not support runtime-dependent code generation (opt-out via optimization.usedExports: "global").`
				);
			}
			return /** @type {T} */ (first(hashInfoItems));
		} else {
			const hashInfo = hashes.get(runtime);
			if (!hashInfo) {
				throw new Error(
					`Module ${module.identifier()} has no hash info for runtime ${runtimeToString(
						runtime
					)} (available runtimes ${Array.from(
						hashes.keys(),
						runtimeToString
					).join(", ")})`
				);
			}
			return hashInfo;
		}
	}

	/**
	 * Checks whether this chunk graph contains the module.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, if the module has hashes for this runtime
	 */
	hasModuleHashes(module, runtime) {
		const cgm = this._getChunkGraphModule(module);
		const hashes = /** @type {RuntimeSpecMap<ModuleHashInfo>} */ (cgm.hashes);
		return hashes && hashes.has(runtime);
	}

	/**
	 * Returns hash.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {string} hash
	 */
	getModuleHash(module, runtime) {
		const cgm = this._getChunkGraphModule(module);
		const hashes = /** @type {RuntimeSpecMap<ModuleHashInfo>} */ (cgm.hashes);
		return this._getModuleHashInfo(module, hashes, runtime).hash;
	}

	/**
	 * Gets rendered module hash.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {string} hash
	 */
	getRenderedModuleHash(module, runtime) {
		const cgm = this._getChunkGraphModule(module);
		const hashes = /** @type {RuntimeSpecMap<ModuleHashInfo>} */ (cgm.hashes);
		return this._getModuleHashInfo(module, hashes, runtime).renderedHash;
	}

	/**
	 * Sets module hashes.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {string} hash the full hash
	 * @param {string} renderedHash the shortened hash for rendering
	 * @returns {void}
	 */
	setModuleHashes(module, runtime, hash, renderedHash) {
		const cgm = this._getChunkGraphModule(module);
		if (cgm.hashes === undefined) {
			cgm.hashes = new ModuleHashes();
		} else if (cgm.hashes.shared) {
			cgm.hashes = new ModuleHashes(cgm.hashes);
		}
		cgm.hashes.set(runtime, new ModuleHashInfo(hash, renderedHash));
	}

	/**
	 * Copy a module's graph hashes from the chunk graph of the build before, when it computed them, in every runtime it or an importer read them, as they are now.
	 * It compares the module's id, whether it is async and its exports; importers also read its recorded exports types.
	 * @param {ChunkGraph} previous the chunk graph of the build before, with the same module ids
	 * @param {Module} module the module
	 * @param {Map<Module, RuntimeSpecMap<string, string>>} replaced receives the graph hashes with connections a copy replaced
	 * @returns {boolean} true, when its graph hashes were as they were and got copied
	 */
	_copySameModuleGraphHashes(previous, module, replaced) {
		const before = previous._modules.get(module);
		const cgm = this._getChunkGraphModule(module);
		if (
			before === undefined ||
			before.exportsTypes === undefined ||
			before.exportsTypes !== cgm.exportsTypes ||
			before.graphHashes === undefined ||
			before.graphHashesWithConnections === undefined
		) {
			return false;
		}
		const { graphHashes, graphHashesWithConnections } = before;
		for (const runtime of ChunkGraph._getRuntimes(cgm)) {
			if (
				graphHashes.get(runtime) === undefined ||
				graphHashesWithConnections.get(runtime) === undefined
			) {
				return false;
			}
		}
		// compare what the graph hash reads instead of hashing it again
		// one record lookup per graph answers both its exports info and whether it is async
		const mgm = this.moduleGraph._getModuleGraphModule(module);
		const previousMgm = previous.moduleGraph._getModuleGraphModule(module);
		const exportsInfo = mgm.exports;
		const previousExportsInfo = previousMgm.exports;
		if (
			// one shared exports info may have changed since it was hashed
			exportsInfo === previousExportsInfo ||
			previous._hashFunction !== this._hashFunction ||
			before.id !== cgm.id ||
			previousMgm.async !== mgm.async ||
			!sameSourceTypes(
				previous._getOverwrittenModuleSourceTypes(module),
				this._getOverwrittenModuleSourceTypes(module)
			)
		) {
			return false;
		}
		// importers read it in their runtimes too, which its chunks may not list
		for (const runtime of graphHashes.keys()) {
			const same = exportsInfo._hashesLike(
				previousExportsInfo,
				runtime,
				visitedExportsInfo,
				previousVisitedExportsInfo
			);
			if (visitedExportsInfo.size !== 0) {
				visitedExportsInfo.clear();
				previousVisitedExportsInfo.clear();
			}
			if (!same) return false;
		}
		graphHashes.shared = true;
		cgm.graphHashes = graphHashes;
		if (cgm.graphHashesWithConnections !== undefined) {
			replaced.set(module, cgm.graphHashesWithConnections);
		}
		cgm.graphHashesWithConnections = graphHashesWithConnections;
		return true;
	}

	/**
	 * Undo the copy of a module's graph hashes with connections, for a module whose targets' graph hashes changed.
	 * @param {Module} module the module `_copySameModuleGraphHashes` copied
	 * @param {Map<Module, RuntimeSpecMap<string, string>>} replaced the graph hashes with connections the copies replaced
	 * @returns {void}
	 */
	_restoreModuleGraphHashesWithConnections(module, replaced) {
		this._getChunkGraphModule(module).graphHashesWithConnections =
			replaced.get(module);
	}

	/**
	 * Record the module's exports types as strict and non-strict importers read them, and its own strictness as an importer.
	 * Its graph hash covers neither; a plugin may change them without building it.
	 * @param {Module} module the module
	 * @returns {void}
	 */
	_recordModuleExportsTypes(module) {
		const { moduleGraph } = this;
		const { buildMeta } = module;
		// as an importer, it reads its targets' exports types with its strictness
		const strict = Boolean(
			buildMeta &&
			/** @type {JavascriptModuleBuildMeta} */ (buildMeta).strictHarmonyModule
		);
		// an unknown exports type gives NaN, which equals nothing, so it never copies
		this._getChunkGraphModule(module).exportsTypes =
			EXPORTS_TYPE_CODES[module.getExportsType(moduleGraph, false)] +
			EXPORTS_TYPE_CODES[module.getExportsType(moduleGraph, true)] * 4 +
			(strict ? 16 : 0);
	}

	/**
	 * Copy a module's hashes from the chunk graph of the build before, when it has one for each runtime of the module.
	 * A hash that failed is not copied, so hashing the module again reports its error.
	 * @param {ChunkGraph} previous the chunk graph of the build before, with the same chunks and module ids
	 * @param {Module} module the module
	 * @param {string | undefined} failedHash the hash given to a module whose hashing failed, undefined when none failed in `previous`
	 * @returns {boolean} true, when its hashes were copied
	 */
	_copyModuleHashes(previous, module, failedHash) {
		const before = previous._modules.get(module);
		if (before === undefined || before.hashes === undefined) return false;
		const cgm = this._getChunkGraphModule(module);
		const previousHashes = before.hashes;
		const runtimes = ChunkGraph._getRuntimes(cgm);
		if (failedHash === undefined && previousHashes.size === runtimes.size) {
			// holding just these runtimes, they are shared rather than copied
			for (const runtime of runtimes) {
				if (!previousHashes.has(runtime)) return false;
			}
			previousHashes.shared = true;
			cgm.hashes = previousHashes;
			return true;
		}
		const hashes = new ModuleHashes();
		for (const runtime of runtimes) {
			const info = previousHashes.get(runtime);
			if (info === undefined || info.hash === failedHash) return false;
			hashes.set(runtime, info);
		}
		cgm.hashes = hashes;
		return true;
	}

	/**
	 * Adds module runtime requirements.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {RuntimeRequirements} items runtime requirements to be added (ownership of this Set is given to ChunkGraph when transferOwnership not false)
	 * @param {boolean} transferOwnership true: transfer ownership of the items object, false: items is immutable and shared and won't be modified
	 * @returns {void}
	 */
	addModuleRuntimeRequirements(
		module,
		runtime,
		items,
		transferOwnership = true
	) {
		const cgm = this._getChunkGraphModule(module);
		const runtimeRequirementsMap = cgm.runtimeRequirements;
		if (!transferOwnership) this._sharedModuleRuntimeRequirements.add(items);
		if (runtimeRequirementsMap === undefined) {
			/** @type {ChunkGraphRuntimeRequirements} */
			const map = new RuntimeSpecMap();
			map.set(runtime, items);
			cgm.runtimeRequirements = map;
			return;
		}
		runtimeRequirementsMap.update(runtime, (runtimeRequirements) => {
			if (runtimeRequirements === undefined) return items;
			const owned =
				!this._sharedModuleRuntimeRequirements.has(runtimeRequirements);
			// Merge into whichever owned Set is larger; otherwise copy-on-write.
			if (owned && runtimeRequirements.size >= items.size) {
				for (const item of items) runtimeRequirements.add(item);
				return runtimeRequirements;
			} else if (transferOwnership) {
				for (const item of runtimeRequirements) items.add(item);
				this._sharedModuleRuntimeRequirements.delete(items);
				return items;
			} else if (owned) {
				for (const item of items) runtimeRequirements.add(item);
				return runtimeRequirements;
			}
			const merged = new Set(runtimeRequirements);
			for (const item of items) merged.add(item);
			return merged;
		});
	}

	/**
	 * Adds chunk runtime requirements.
	 * @param {Chunk} chunk the chunk
	 * @param {RuntimeRequirements} items runtime requirements to be added (ownership of this Set is given to ChunkGraph)
	 * @returns {void}
	 */
	addChunkRuntimeRequirements(chunk, items) {
		const cgc = this._getChunkGraphChunk(chunk);
		const runtimeRequirements = cgc.runtimeRequirements;
		if (runtimeRequirements === undefined) {
			cgc.runtimeRequirements = items;
		} else if (runtimeRequirements.size >= items.size) {
			for (const item of items) runtimeRequirements.add(item);
		} else {
			for (const item of runtimeRequirements) items.add(item);
			cgc.runtimeRequirements = items;
		}
	}

	/**
	 * Adds tree runtime requirements.
	 * @param {Chunk} chunk the chunk
	 * @param {Iterable<string>} items runtime requirements to be added
	 * @returns {void}
	 */
	addTreeRuntimeRequirements(chunk, items) {
		const cgc = this._getChunkGraphChunk(chunk);
		const runtimeRequirements = cgc.runtimeRequirementsInTree;
		for (const item of items) runtimeRequirements.add(item);
	}

	/**
	 * Gets module runtime requirements.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {ReadOnlyRuntimeRequirements} runtime requirements
	 */
	getModuleRuntimeRequirements(module, runtime) {
		const cgm = this._getChunkGraphModule(module);
		const runtimeRequirements =
			cgm.runtimeRequirements && cgm.runtimeRequirements.get(runtime);
		return runtimeRequirements === undefined ? EMPTY_SET : runtimeRequirements;
	}

	/**
	 * Gets chunk runtime requirements.
	 * @param {Chunk} chunk the chunk
	 * @returns {ReadOnlyRuntimeRequirements} runtime requirements
	 */
	getChunkRuntimeRequirements(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		const runtimeRequirements = cgc.runtimeRequirements;
		return runtimeRequirements === undefined ? EMPTY_SET : runtimeRequirements;
	}

	/**
	 * Gets module graph hash.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {boolean} withConnections include connections
	 * @returns {string} hash
	 */
	getModuleGraphHash(module, runtime, withConnections = true) {
		const cgm = this._getChunkGraphModule(module);
		return withConnections
			? this._getModuleGraphHashWithConnections(cgm, module, runtime)
			: this._getModuleGraphHashBigInt(cgm, module, runtime).toString(16);
	}

	/**
	 * Gets module graph hash big int.
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {boolean} withConnections include connections
	 * @returns {bigint} hash
	 */
	getModuleGraphHashBigInt(module, runtime, withConnections = true) {
		const cgm = this._getChunkGraphModule(module);
		return withConnections
			? BigInt(
					`0x${this._getModuleGraphHashWithConnections(cgm, module, runtime)}`
				)
			: this._getModuleGraphHashBigInt(cgm, module, runtime);
	}

	/**
	 * Get module graph hash big int.
	 * @param {ChunkGraphModule} cgm the ChunkGraphModule
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {bigint} hash as big int
	 */
	_getModuleGraphHashBigInt(cgm, module, runtime) {
		let hashes = cgm.graphHashes;
		if (hashes === undefined) {
			cgm.graphHashes = hashes = new ModuleGraphHashes();
		} else {
			const cached = hashes.get(runtime);
			if (cached !== undefined) return cached;
			// Only a miss needs private storage. Both the old and new graph can
			// query runtimes not covered by the reuse comparison.
			if (hashes.shared) {
				cgm.graphHashes = hashes = new ModuleGraphHashes(hashes);
			}
		}
		const graphHash = hashes.provide(runtime, () => {
			const hash = createHash(this._hashFunction);
			hash.update(`${cgm.id}${this.moduleGraph.isAsync(module)}`);
			const sourceTypes = this._getOverwrittenModuleSourceTypes(module);
			if (sourceTypes !== undefined) {
				for (const type of sourceTypes) hash.update(type);
			}
			this.moduleGraph.getExportsInfo(module).updateHash(hash, runtime);
			return BigInt(`0x${hash.digest("hex")}`);
		});
		return graphHash;
	}

	/**
	 * Get module graph hash with connections.
	 * @param {ChunkGraphModule} cgm the ChunkGraphModule
	 * @param {Module} module the module
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {string} hash
	 */
	_getModuleGraphHashWithConnections(cgm, module, runtime) {
		if (cgm.graphHashesWithConnections === undefined) {
			cgm.graphHashesWithConnections = new RuntimeSpecMap();
		}

		return cgm.graphHashesWithConnections.provide(runtime, () => {
			const strict =
				module.buildMeta &&
				/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
					.strictHarmonyModule;
			const graphHash = this._getModuleGraphHashBigInt(
				cgm,
				module,
				runtime
			).toString(16);
			const connections = this.moduleGraph.getOutgoingConnections(module);
			/** @type {Set<Module>} */
			const activeNamespaceModules = new Set();
			/** @type {Map<string, Module | Set<Module>>} */
			const connectedModules = new Map();
			// a dependency whose target is missing has no connection, so without
			// these it hashes like one whose target is inactive, while templates
			// print a missing-module throw only for the first
			/** @type {string[] | undefined} */
			let inactiveRequests;
			/**
			 * Records an inactive connection by its request, as templates print nothing of its target.
			 * @param {ModuleGraphConnection} connection inactive connection
			 */
			const addInactive = (connection) => {
				// only connections without an origin module lack a dependency
				const dependency = /** @type {Dependency} */ (connection.dependency);
				(inactiveRequests || (inactiveRequests = [])).push(
					`${dependency.getResourceIdentifier()}`
				);
			};
			/**
			 * Process connection.
			 * @param {ModuleGraphConnection} connection connection
			 * @param {string} stateInfo state info
			 */
			const processConnection = (connection, stateInfo) => {
				const module = connection.module;
				stateInfo += module.getExportsType(this.moduleGraph, strict);
				// cspell:word Tnamespace
				if (stateInfo === "Tnamespace") {
					activeNamespaceModules.add(module);
				} else {
					const oldModule = connectedModules.get(stateInfo);
					if (oldModule === undefined) {
						connectedModules.set(stateInfo, module);
					} else if (oldModule instanceof Set) {
						oldModule.add(module);
					} else if (oldModule !== module) {
						connectedModules.set(stateInfo, new Set([oldModule, module]));
					}
				}
			};
			if (runtime === undefined || typeof runtime === "string") {
				for (const connection of connections) {
					const state = connection.getActiveState(runtime);
					if (state === false) {
						addInactive(connection);
						continue;
					}
					processConnection(connection, state === true ? "T" : "O");
				}
			} else {
				// cspell:word Tnamespace
				// the runtime is sorted once, so every connection reads it in the same order
				runtime.sort();
				for (const connection of connections) {
					/** @type {ConnectionState | undefined} */
					let firstState;
					let sameState = true;
					let stateInfo = "";
					for (const runtimeName of runtime) {
						const state = connection.getActiveState(runtimeName);
						if (firstState === undefined) {
							firstState = state;
						} else if (state !== firstState) {
							sameState = false;
						}
						stateInfo += activeStateToString(state) + runtimeName;
					}
					if (sameState) {
						if (firstState === false) {
							addInactive(connection);
							continue;
						}
						stateInfo = activeStateToString(
							/** @type {ConnectionState} */
							(firstState)
						);
					}
					processConnection(connection, stateInfo);
				}
			}
			// cspell:word Tnamespace
			if (
				activeNamespaceModules.size === 0 &&
				connectedModules.size === 0 &&
				inactiveRequests === undefined
			) {
				return graphHash;
			}
			const connectedModulesInOrder =
				connectedModules.size > 1
					? [...connectedModules].sort(([a], [b]) => (a < b ? -1 : 1))
					: connectedModules;
			const hash = createHash(this._hashFunction);
			/**
			 * Adds module to hash.
			 * @param {Module} module module
			 */
			const addModuleToHash = (module) => {
				hash.update(
					this._getModuleGraphHashBigInt(
						this._getChunkGraphModule(module),
						module,
						runtime
					).toString(16)
				);
			};
			/**
			 * Adds modules to hash.
			 * @param {Set<Module>} modules modules
			 */
			const addModulesToHash = (modules) => {
				let xor = ZERO_BIG_INT;
				for (const m of modules) {
					xor ^= this._getModuleGraphHashBigInt(
						this._getChunkGraphModule(m),
						m,
						runtime
					);
				}
				hash.update(xor.toString(16));
			};
			if (activeNamespaceModules.size === 1) {
				addModuleToHash(
					/** @type {Module} */ (activeNamespaceModules.values().next().value)
				);
			} else if (activeNamespaceModules.size > 1) {
				addModulesToHash(activeNamespaceModules);
			}
			for (const [stateInfo, modules] of connectedModulesInOrder) {
				hash.update(stateInfo);
				if (modules instanceof Set) {
					addModulesToHash(modules);
				} else {
					addModuleToHash(modules);
				}
			}
			if (inactiveRequests !== undefined) {
				// connections arrive as resolutions finish, so sort like connectedModules
				if (inactiveRequests.length > 1) inactiveRequests.sort();
				hash.update(JSON.stringify(inactiveRequests));
			}
			hash.update(graphHash);
			return hash.digest("hex");
		});
	}

	/**
	 * Gets tree runtime requirements.
	 * @param {Chunk} chunk the chunk
	 * @returns {ReadOnlyRuntimeRequirements} runtime requirements
	 */
	getTreeRuntimeRequirements(chunk) {
		const cgc = this._getChunkGraphChunk(chunk);
		return cgc.runtimeRequirementsInTree;
	}

	// TODO in the next major release: remove
	/**
	 * Gets chunk graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @param {string} deprecateMessage message for the deprecation message
	 * @param {string} deprecationCode code for the deprecation
	 * @returns {ChunkGraph} the chunk graph
	 */
	static getChunkGraphForModule(module, deprecateMessage, deprecationCode) {
		const fn = deprecateGetChunkGraphForModuleMap.get(deprecateMessage);
		if (fn) return fn(module);
		const newFn = deprecate(
			/**
			 * Handles the callback logic for this hook.
			 * @param {Module} module the module
			 * @returns {ChunkGraph} the chunk graph
			 */
			(module) => {
				const chunkGraph = chunkGraphForModuleMap.get(module);
				if (!chunkGraph) {
					throw new Error(
						`${deprecateMessage}: There was no ChunkGraph assigned to the Module for backward-compat (Use the new API)`
					);
				}
				return chunkGraph;
			},
			`${deprecateMessage}: Use new ChunkGraph API`,
			deprecationCode
		);
		deprecateGetChunkGraphForModuleMap.set(deprecateMessage, newFn);
		return newFn(module);
	}

	// TODO in the next major release: remove
	// BACKWARD-COMPAT START
	/**
	 * Sets chunk graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	static setChunkGraphForModule(module, chunkGraph) {
		chunkGraphForModuleMap.set(module, chunkGraph);
	}

	/**
	 * Clear chunk graph for module.
	 * @deprecated
	 * @param {Module} module the module
	 * @returns {void}
	 */
	static clearChunkGraphForModule(module) {
		chunkGraphForModuleMap.delete(module);
	}

	/**
	 * Gets chunk graph for chunk.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @param {string} deprecateMessage message for the deprecation message
	 * @param {string} deprecationCode code for the deprecation
	 * @returns {ChunkGraph} the chunk graph
	 */
	static getChunkGraphForChunk(chunk, deprecateMessage, deprecationCode) {
		const fn = deprecateGetChunkGraphForChunkMap.get(deprecateMessage);
		if (fn) return fn(chunk);
		const newFn = deprecate(
			/**
			 * Handles the callback logic for this hook.
			 * @param {Chunk} chunk the chunk
			 * @returns {ChunkGraph} the chunk graph
			 */
			(chunk) => {
				const chunkGraph = chunkGraphForChunkMap.get(chunk);
				if (!chunkGraph) {
					throw new Error(
						`${deprecateMessage}There was no ChunkGraph assigned to the Chunk for backward-compat (Use the new API)`
					);
				}
				return chunkGraph;
			},
			`${deprecateMessage}: Use new ChunkGraph API`,
			deprecationCode
		);
		deprecateGetChunkGraphForChunkMap.set(deprecateMessage, newFn);
		return newFn(chunk);
	}

	/**
	 * Sets chunk graph for chunk.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @returns {void}
	 */
	static setChunkGraphForChunk(chunk, chunkGraph) {
		chunkGraphForChunkMap.set(chunk, chunkGraph);
	}

	/**
	 * Clear chunk graph for chunk.
	 * @deprecated
	 * @param {Chunk} chunk the chunk
	 * @returns {void}
	 */
	static clearChunkGraphForChunk(chunk) {
		chunkGraphForChunkMap.delete(chunk);
	}
	// BACKWARD-COMPAT END
}

// TODO in the next major release: remove
/** @type {WeakMap<Module, ChunkGraph>} */
const chunkGraphForModuleMap = new WeakMap();

// TODO in the next major release: remove
/** @type {WeakMap<Chunk, ChunkGraph>} */
const chunkGraphForChunkMap = new WeakMap();

// TODO in the next major release: remove
/** @type {Map<string, (module: Module) => ChunkGraph>} */
const deprecateGetChunkGraphForModuleMap = new Map();

// TODO in the next major release: remove
/** @type {Map<string, (chunk: Chunk) => ChunkGraph>} */
const deprecateGetChunkGraphForChunkMap = new Map();

module.exports = ChunkGraph;
