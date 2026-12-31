/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const ModuleGraph = require("../graph/ModuleGraph");
const LazySet = require("../util/LazySet");
const asyncLib = require("../util/async");
const { replayOptimizationBailouts } = require("../util/buildDiagnostics");
const requestKeepingTaps = require("./requestKeepingTaps");

/** @import Compilation, { DependenciesBlockLike, DependencyConstructor } from "../Compilation.js" */
/** @import { EntryOptions } from "../graph/Entrypoint.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import { GroupOptions } from "../graph/AsyncDependenciesBlock.js" */
/** @import DependenciesBlock from "../graph/DependenciesBlock.js" */
/** @import Compiler from "../Compiler.js" */
/** @import LazyMake from "../optimize/LazyMake.js" */
/** @import Module, { NeedBuildContext } from "../module/Module.js" */
/** @import NormalModule, { NormalModuleBuildInfo } from "../module/NormalModule.js" */
/** @import NormalModuleFactory from "../module/NormalModuleFactory.js" */
/** @import ModuleFactory from "../module/ModuleFactory.js" */

/** @typedef {Parameters<Compilation["handleModuleCreation"]>[0]} HandleModuleCreationOptions */

/**
 * Paths a resolution read: a set, or the sets a lazy set only queued, which other records share.
 * @typedef {Set<string> | Set<string>[]} ReadPaths
 */

/**
 * @typedef {object} ResolutionProbes
 * @property {ReadPaths | undefined} fileDependencies files resolving read
 * @property {ReadPaths | undefined} contextDependencies directories resolving read
 * @property {ReadPaths | undefined} missingDependencies paths resolving found missing
 * @property {string | null | undefined} resource the resource of the module the request resolved to, not the module, which a reuse would keep alive
 * @property {string | null} originDirectory the directory the context module that resolved the request lists, which it builds again when that changes
 * @property {boolean} cacheable false when the factory asked to resolve the request on every build
 * @property {Dependency} dependency the first dependency resolved, whose probe a reuse resolving it again replaces
 */

/**
 * Connect a module's dependencies in a new graph as `make` connected them in the previous one.
 * The new graph shares no records with the previous one, which its `Stats` still read.
 * @param {ModuleGraph} previousGraph the previous build's graph
 * @param {ModuleGraph} moduleGraph the new graph
 * @param {Module} module the module
 * @returns {void}
 */
const forkConnections = (previousGraph, moduleGraph, module) => {
	const connections = previousGraph.getOutgoingConnections(module);
	/** @type {Set<Dependency> | undefined} */
	let copied;
	for (const connection of connections) {
		// `seal` retargets a dependency through clones; one pointing back to
		// what `make` resolved sits after the original
		if (connection.module !== connection.resolvedModule) {
			copied = new Set();
			break;
		}
	}
	for (const connection of connections) {
		if (connection.module !== connection.resolvedModule) continue;
		const dependency = /** @type {Dependency} */ (connection.dependency);
		if (copied !== undefined) {
			if (copied.has(dependency)) continue;
			copied.add(dependency);
		}
		moduleGraph.setResolvedModule(
			module,
			dependency,
			connection.resolvedModule
		);
	}
};

/** @type {WeakMap<Compiler, string>} */
const fallbackReasons = new WeakMap();

/**
 * @typedef {object} ProbedPaths
 * @property {Map<string, number>} files how many kept probes read each file
 * @property {Map<string, number>} contexts how many kept probes read each directory
 * @property {Map<string, number>} missing how many kept probes found each path missing
 * @property {Map<string, number>} ownFiles how many kept probes read each file as the resource they resolved to
 */

/**
 * Count, or uncount, the paths a resolution read.
 * @param {Map<string, number>} counts paths and how many probes read them
 * @param {ReadPaths | undefined} paths paths one probe read
 * @param {1 | -1} delta 1 to count the probe, -1 to drop it
 * @param {Map<string, number>=} ownCounts files and how many probes read them as their own
 * @param {string | null=} resource the resource the probe resolved to
 * @param {string | null=} originDirectory the directory the context module that resolved the request lists
 * @returns {void}
 */
const countPaths = (
	counts,
	paths,
	delta,
	ownCounts,
	resource,
	originDirectory
) => {
	if (paths === undefined) return;
	/** @type {Iterable<string> | undefined} */
	let distinct = /** @type {Iterable<string>} */ (paths);
	if (Array.isArray(paths)) {
		// sets of different resolutions may share a path
		/** @type {Set<string>} */
		const merged = new Set();
		for (const part of paths) {
			for (const path of part) merged.add(path);
		}
		distinct = merged;
	} else if (paths instanceof LazySet) {
		distinct = paths._set;
		const queued = paths._toMerge;
		if (queued !== undefined && queued.size > 0) {
			// WHY: iterating merges the queued sets into a copy the probe then keeps
			// for good; a throwaway set counts each path once all the same, before
			// and after something else merges it.
			const merged = new Set(distinct);
			for (const part of queued) {
				for (const path of part) merged.add(path);
			}
			distinct = merged;
		}
		if (distinct === undefined) return;
	}
	for (const path of distinct) {
		const count = (counts.get(path) || 0) + delta;
		if (count === 0) counts.delete(path);
		else counts.set(path, count);
		if (
			ownCounts !== undefined &&
			(path === resource || path === originDirectory)
		) {
			const own = (ownCounts.get(path) || 0) + delta;
			if (own === 0) ownCounts.delete(path);
			else ownCounts.set(path, own);
		}
	}
};

/**
 * Whether a resolution read a path, without merging a lazy set's queued sets into a copy it keeps for good.
 * @param {ReadPaths} paths paths one probe read
 * @param {string} path a path
 * @returns {boolean} true, when the probe read the path
 */
const hasPath = (paths, path) => {
	if (Array.isArray(paths)) return paths.some((part) => part.has(path));
	if (!(paths instanceof LazySet)) return paths.has(path);
	if (paths._set !== undefined && paths._set.has(path)) return true;
	const queued = paths._toMerge;
	if (queued !== undefined) {
		for (const part of queued) {
			if (part instanceof Set) {
				if (part.has(path)) return true;
				continue;
			}
			for (const item of part) {
				if (item === path) return true;
			}
		}
	}
	return false;
};

/**
 * The smallest set holding the paths a resolution read: a probe keeps it until the next build replaces it.
 * @param {ReadPaths | undefined} paths paths one resolution read
 * @returns {ReadPaths | undefined} `undefined` for none, the sets a lazy set only queued, or the paths
 */
const compactPaths = (paths) => {
	if (!(paths instanceof LazySet)) return paths;
	const own = paths._set;
	const queued = paths._toMerge;
	if (queued === undefined || queued.size === 0) {
		return own === undefined || own.size === 0 ? undefined : own;
	}
	if (own !== undefined && own.size > 0) return paths;
	for (const part of queued) {
		if (!(part instanceof Set)) return paths;
	}
	// spread sizes the array exactly; `push` would reserve 17 slots
	const parts = /** @type {Set<string>[]} */ ([...queued]);
	return parts.length === 1 ? parts[0] : parts;
};

/**
 * Watch the paths a resolution read in a build.
 * @param {Compilation["fileDependencies"]} watched the paths the build watches
 * @param {ReadPaths | undefined} paths paths one resolution read
 * @returns {void}
 */
const watchPaths = (watched, paths) => {
	if (paths === undefined) return;
	if (!Array.isArray(paths)) {
		watched.addAll(paths);
		return;
	}
	for (const part of paths) watched.addAll(part);
};

/**
 * Count, or uncount, the paths each probe of a list read.
 * @param {ProbedPaths} probed counted paths
 * @param {ResolutionProbes[]} list probes of a module or root dependency
 * @param {1 | -1} delta 1 to count the probes, -1 to drop them
 * @returns {void}
 */
const countProbes = (probed, list, delta) => {
	for (const probes of list) {
		countPaths(
			probed.files,
			probes.fileDependencies,
			delta,
			probed.ownFiles,
			probes.resource,
			probes.originDirectory
		);
		countPaths(probed.contexts, probes.contextDependencies, delta);
		countPaths(probed.missing, probes.missingDependencies, delta);
	}
};

/**
 * Names the directory a context module lists, which its snapshot covers.
 * @param {Module | null | undefined} module a module
 * @returns {string | null} the directory, for a context module of one directory
 */
const contextDirectory = (module) =>
	module && module.is("context") ? module.context : null;

/**
 * Names the path resolving a request to the module led to, which resolving it reads as well.
 * @param {Module} module a module
 * @returns {string | null} its resource, a consume-shared module's fallback, or a context module's directory
 */
const resolvedPath = (module) => {
	const resource = module.nameForCondition();
	if (resource !== null) return resource;
	if (module.is("consume-shared")) {
		const { importResolved } = module.options;
		return importResolved !== undefined ? importResolved : null;
	}
	return contextDirectory(module);
};

/**
 * Whether the path a module resolved to changed since the previous build.
 * @param {Module} module module
 * @param {ReadonlySet<string>} modifiedFiles files changed since the previous build
 * @returns {boolean} true when its resource, or a context module's directory, is one of them
 */
const isModified = (module, modifiedFiles) => {
	const path = resolvedPath(module);
	return path !== null && modifiedFiles.has(path);
};

/**
 * Whether a module resolved any import in the given graph.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {Module} module module
 * @returns {boolean} true when it has an outgoing connection
 */
const hasOutgoingConnections = (moduleGraph, module) =>
	!moduleGraph.getOutgoingConnections(module)[Symbol.iterator]().next().done;

/**
 * Whether a module may be a lazy barrel, which defers the dependencies no importer requests.
 * @param {Module} module a module
 * @returns {boolean} true, when its package or rule marks it side-effect-free
 */
const mayDefer = (module) =>
	module.factoryMeta !== undefined &&
	Boolean(module.factoryMeta.sideEffectFree);

/**
 * Tells whether a built module may defer its imports, as a lazy barrel does.
 * @param {Module} module a built module
 * @returns {boolean} true when it is side-effect-free and imports others; an ignored module imports none
 */
const defersImports = (module) =>
	mayDefer(module) &&
	(module.dependencies.length > 0 || module.blocks.length > 0);

/**
 * Keys a root dependency by where it resolves, so no context and layer pair shares another's key.
 * @param {string | undefined} context its context
 * @param {string | undefined} layer its issuer layer
 * @returns {string} the key
 */
const rootKey = (context, layer) =>
	// a layer's length marks where it ends; an absent layer starts with `|`
	layer === undefined ? `|${context}` : `${layer.length}:${layer}|${context}`;

/**
 * Tells whether the cache keeps modules a build can take back instead of building them again.
 * @param {Compilation["options"]["cache"]} cache the normalized cache options
 * @returns {boolean} false, without a cache or with a read-only filesystem cache that keeps none in memory
 */
const restoresModules = (cache) =>
	cache !== false &&
	!(
		cache.type === "filesystem" &&
		cache.readonly === true &&
		cache.maxMemoryGenerations === 0
	);

/**
 * Reads the resolve options a module resolves its dependencies with.
 * @param {Module} module a module
 * @returns {NormalModule["resolveOptions"] | undefined} its resolve options, for a normal module
 */
const resolveOptionsOf = (module) =>
	module.is("normal") ? module.resolveOptions : undefined;

/**
 * Tells whether a `stillValidModule` tap is one of webpack's own, which keep what a module requests.
 * @param {Compilation["hooks"]["stillValidModule"]["taps"][number]} tap a tap of the hook
 * @returns {boolean} true, when the tap can't change what a kept module resolves
 */
const keepsRequests = (tap) =>
	// the hook calls each tap with a module
	requestKeepingTaps.has(/** @type {(module: Module) => void} */ (tap.fn));

/**
 * Lists what resolving a module's dependencies reads from the module, and the exports they request.
 * A `stillValidModule` tap may change either.
 * @param {Module} module a module
 * @returns {string} the context, resource identifiers and requested exports as one key
 */
const resolutionKey = (module) => {
	let key = `${module.context}`;
	/** @type {DependenciesBlock[]} */
	const blocks = [module];
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		for (const dependency of block.dependencies) {
			key += `\n${dependency.getResourceIdentifier()}|${dependency.forwardId}`;
		}
		for (const child of block.blocks) blocks.push(child);
	}
	return key;
};

/**
 * Lists what a module requests from side-effect-free modules, which decides what lazy barrels defer.
 * @param {Module} module a module
 * @param {ModuleGraph} moduleGraph the graph its connections are in
 * @param {LazyMake} lazyMake the compilation's lazy make
 * @returns {string} the requests as one key, in no particular order as seal sorts dependencies
 */
const sideEffectFreeRequests = (module, moduleGraph, lazyMake) => {
	/** @type {string[]} */
	const keys = [];
	/** @type {DependenciesBlock[]} */
	const blocks = [module];
	for (let i = 0; i < blocks.length; i++) {
		const block = blocks[i];
		for (const dependency of block.dependencies) {
			if (!lazyMake.isLazy(dependency)) {
				const target = moduleGraph.getModule(dependency);
				if (target === null || !defersImports(target)) continue;
			}
			keys.push(
				`${dependency.category}|${dependency.getResourceIdentifier()}|${
					dependency.lazyRole
				}|${dependency.forwardId}`
			);
		}
		for (const child of block.blocks) blocks.push(child);
	}
	return keys.sort().join("\n");
};

const KEPT_BARREL_BUILT = "a kept side-effect-free module was built again";

/** @typedef {DependencyConstructor | Module | string | boolean | null | undefined} StructurePart */

/**
 * Append what chunk placement reads from a block's dependencies and nested blocks.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {DependenciesBlock} block the block
 * @param {StructurePart[]} parts collected parts
 * @returns {void}
 */
const collectBlockStructure = (moduleGraph, block, parts) => {
	for (const dependency of block.dependencies) {
		const { ids } =
			/** @type {Dependency & { ids?: string[] }} */
			(dependency);
		parts.push(
			/** @type {DependencyConstructor} */ (dependency.constructor),
			moduleGraph.getModule(dependency),
			Array.isArray(ids) ? ids.join("\0") : undefined
		);
	}
	for (const nested of block.blocks) {
		const { groupOptions } =
			/** @type {DependenciesBlock & { groupOptions?: GroupOptions }} */
			(nested);
		parts.push("block", JSON.stringify(groupOptions));
		collectBlockStructure(moduleGraph, nested, parts);
		parts.push(null);
	}
};

/**
 * @typedef {object} RebuiltModule
 * @property {Dependency[]} dependencies the module's dependencies before the rebuild, nested blocks' included, in `collectStructure` order
 * @property {DependenciesBlock[]} blocks its async blocks before the rebuild, nested ones included, in the same order
 * @property {Map<string, number>} sizes its size per source type before the rebuild
 * @property {Dependency[]} newDependencies its dependencies after the rebuild, in the same order
 * @property {DependenciesBlock[]} newBlocks its async blocks after the rebuild, in the same order
 */

/**
 * Flatten a block's dependencies and nested blocks in `collectStructure` order.
 * @param {DependenciesBlock} block the block
 * @param {Dependency[]} dependencies collected dependencies
 * @param {DependenciesBlock[]} blocks collected nested blocks
 * @returns {void}
 */
const flattenBlock = (block, dependencies, blocks) => {
	for (const dependency of block.dependencies) dependencies.push(dependency);
	for (const nested of block.blocks) {
		blocks.push(nested);
		flattenBlock(nested, dependencies, blocks);
	}
};

/**
 * Collect what chunk placement reads from a module, to compare it before and after a rebuild.
 * Connection activity isn't read: a walk now would cache side-effect states the rebuild changes.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module
 * @returns {StructurePart[]} the parts, equal when nothing changed
 */
const collectStructure = (moduleGraph, module) => {
	/** @type {StructurePart[]} */
	const parts = [];
	collectBlockStructure(moduleGraph, module, parts);
	const { buildMeta, factoryMeta } = module;
	parts.push(
		buildMeta && buildMeta.sideEffectFree,
		factoryMeta && factoryMeta.sideEffectFree,
		buildMeta && buildMeta.async,
		buildMeta && buildMeta.exportsType
	);
	return parts;
};

/**
 * Whether two structures collected by `collectStructure` are equal.
 * @param {StructurePart[]} a one structure
 * @param {StructurePart[]} b another structure
 * @returns {boolean} true, when they are equal
 */
const isSameStructure = (a, b) => {
	if (a.length !== b.length) return false;
	for (let i = 0; i < a.length; i++) {
		if (a[i] !== b[i]) return false;
	}
	return true;
};
const SUPERSEDED =
	"the previous build was superseded before its files were watched";

class Incremental {
	/**
	 * @param {Compilation} compilation current compilation
	 * @param {Compilation | undefined} previous reusable compilation
	 * @param {Map<string, Module>} modulesMap current module identifiers
	 */
	constructor(compilation, previous, modulesMap) {
		this._compilation = compilation;
		this._previous = previous;
		this._modulesMap = modulesMap;
		this._rebuilt = false;
		/** @type {Set<Error>} errors the next build reports again when it reuses the graph */
		this._replayedErrors = new Set();
		/** @type {boolean} true once an error reported before seal is one the next build wouldn't report again */
		this._hasUnrepeatedError = false;
		/** @type {Set<Module>} modules with an import that failed to resolve, which a reuse builds again */
		this.unresolvedModules = new Set();
		/** @type {ReadonlySet<Module> | undefined} modules of the previous build with an import that failed to resolve */
		this._previousUnresolved = undefined;
		// a plugin ran a module outside a loader, which a reuse may not repeat
		this.executedModules = false;
		/** @type {Map<Dependency, Module>} root dependencies loaders added while their module built, as `importModule` does, with that module */
		this._loaderDependencies = new Map();
		/** @type {boolean} true once `capture` left out modules only loaders loaded, which may be issuers of kept ones */
		this._leftOutLoaded = false;
		this.rebuilding = previous !== undefined;
		this.retainedModules =
			previous && previous._incremental
				? previous._incremental.modules
				: undefined;
		/** @type {Set<Module> | undefined} */
		this.modules = undefined;
		this._sealed = false;
		/** @type {{ entry: Dependency, options: EntryOptions, module: Module }[]} */
		this.retainedEntries = [];
		/** @type {Map<Dependency, string>} dependencies this build added without an origin module, with their context */
		this.rootDependencies = new Map();
		/** @type {Map<Dependency, string> | undefined} */
		this.previousRootDependencies =
			previous &&
			/** @type {Incremental} */ (previous._incremental).rootDependencies;
		/** @type {Map<Module | Dependency, ResolutionProbes[]>} what each module or root dependency resolved, so a reuse can watch it again */
		this.resolutionProbes = new Map();
		/** @type {Map<Module | Dependency, ResolutionProbes[]> | undefined} */
		this.previousResolutionProbes =
			previous &&
			/** @type {Incremental} */ (previous._incremental).resolutionProbes;
		/** @type {Set<Module | Dependency>} keys of `resolutionProbes` with a probe the factory asked to resolve on every build */
		this.uncacheableOrigins = new Set();
		/** @type {Set<Module | Dependency> | undefined} */
		this.previousUncacheableOrigins =
			previous &&
			/** @type {Incremental} */ (previous._incremental).uncacheableOrigins;
		/** @type {Incremental | undefined} */
		this._previousIncremental = previous && previous._incremental;
		/** @type {ProbedPaths | undefined} paths of the probe lists kept from the previous build, counted once rather than queued per probe */
		this._probedPaths = undefined;
		/** @type {Set<ResolutionProbes[]> | undefined} probe lists this build kept, so the next one counts only the others */
		this._keptProbeLists = undefined;
		/** @type {ReadonlySet<string> | undefined | null} */
		this._fallbackReasonFor = null;
		/** @type {string | undefined} */
		this._fallbackReason = undefined;
		/** @type {Set<Module>} kept modules a factory created again in this build */
		this._adopted = new Set();
		/** @type {Set<Module>} modules of the roots `_reportStillValid` walked from */
		this._walkedRootModules = new Set();
		/** @type {Set<Module> | undefined} kept modules the build queue passed before pruning */
		this._deferredStillValid = undefined;
		/** @type {number} how many times imports are being resolved again right now */
		this._resolvingAgain = 0;
		/** @type {Map<Module, ((error?: Error | null) => void)[]>} kept modules whose imports are being resolved again, with who waits to run them */
		this._resolvingOrigins = new Map();
		/** @type {Map<Module, string>} what the changed files' modules requested from side-effect-free modules before this build */
		this._sideEffectFreeRequests = new Map();
		/** @type {Set<Module>} kept modules whose file was removed, which this build never builds */
		this._removedModules = new Set();
		/** @type {Set<Module>} kept modules whose imports this build resolved again */
		this._resolvedOrigins = new Set();
		/** @type {ModuleGraph | undefined} the previous build's graph, until pruning compared this one with it */
		this._previousGraph = undefined;
		/** @type {Set<string> | undefined} files plugins read before make, which no module's build or resolution records */
		this._filesReadBeforeMake = undefined;
		// a fresh build must replace this one, as the reused graph can't match it
		this.restart = false;
		/** @type {boolean} true once a reused graph's rebuild changed no module, import or async block a chunk depends on */
		this.noStructuralChange = false;
		/** @type {Map<Dependency, Module | null>} what each import resolved again pointed to before */
		this._resolvedAgainTargets = new Map();
		/** @type {number} how many modules the reused graph kept, before this build changed any */
		this._keptModuleCount = 0;
		/** @type {Map<Module, RebuiltModule>} the rebuilt modules as they were, once `noStructuralChange` is set */
		this.rebuiltModules = new Map();
		/** @type {Map<Module, StructurePart[]>} what chunk placement read from each module that may rebuild, before it does */
		this._structures = new Map();
		/** @type {Map<Module, RebuiltModule>} each module that may rebuild, before it does */
		this._before = new Map();
		/** @type {boolean} set once a rebuild kept the graph, until `checkStructure` compares it */
		this._structureToCheck = false;
	}

	/**
	 * Names the directory a context module lists, which its snapshot covers.
	 * @param {Module | null | undefined} module a module
	 * @returns {string | null} the directory, for a context module of one directory
	 */
	static contextDirectory(module) {
		return contextDirectory(module);
	}

	/**
	 * Names the path resolving a request to the module led to, which resolving it reads as well.
	 * @param {Module} module a module
	 * @returns {string | null} its resource, or a context module's directory
	 */
	static resolvedPath(module) {
		return resolvedPath(module);
	}

	/**
	 * @param {Compiler} compiler compiler starting a build
	 * @returns {Compilation | undefined} reusable compilation
	 */
	static getPrevious(compiler) {
		const previous = compiler._lastCompilation;
		return previous &&
			previous._incremental !== undefined &&
			previous._incremental.canReuse()
			? previous
			: undefined;
	}

	/**
	 * @returns {boolean} whether the next build can retain this graph
	 */
	canReuse() {
		return this.getFallbackReason() === undefined;
	}

	/**
	 * Why the next build can't retain this graph, computed once per rebuild.
	 * @returns {string | undefined} the reason, or `undefined` when it can
	 */
	getFallbackReason() {
		const { compiler } = this._compilation;
		if (this._fallbackReasonFor !== compiler.modifiedFiles) {
			this._fallbackReasonFor = compiler.modifiedFiles;
			this._fallbackReason = this._computeFallbackReason();
			if (this._fallbackReason === undefined) {
				fallbackReasons.delete(compiler);
			} else {
				fallbackReasons.set(compiler, this._fallbackReason);
			}
		}
		return this._fallbackReason;
	}

	/**
	 * Limit the experiment to source edits without factory invalidation.
	 * @returns {string | undefined} the reason, or `undefined` when it can
	 */
	_computeFallbackReason() {
		const compilation = this._compilation;
		const { compiler, options } = compilation;
		if (!compiler.watchMode) return "not in watch mode";
		if (options.optimization.concatenateModules !== false) {
			return "optimization.concatenateModules is enabled";
		}
		const { unsafeCache } = options.module;
		if (unsafeCache === true) return "module.unsafeCache is true";
		// a custom predicate may reject modules to resolve them on every build
		if (
			typeof unsafeCache === "function" &&
			unsafeCache !== require("../config/defaults").defaultUnsafeCache
		) {
			return "module.unsafeCache is a custom function";
		}
		if (options.experiments.deferImport) {
			return "experiments.deferImport is enabled";
		}
		// WHY: what plugins report from seal on, they report again in each build.
		// When no cache restores modules, a fresh graph builds each one again, which
		// such a plugin may report from; a kept module would not.
		if (
			this._hasUnrepeatedError ||
			(!restoresModules(options.cache) &&
				this._reportsUnrepeated(compilation.errors))
		) {
			return "the previous build had errors";
		}
		// WHY: when no cache restores modules, a fresh graph builds each one again,
		// so a loader runs its child compilations again; a kept module would not
		if (compilation.children.length > 0 && !restoresModules(options.cache)) {
			return "the previous build had child compilations and no cache";
		}
		if (compilation.moduleGraph._changedAfterMake) {
			return "a plugin changed module connections after make";
		}
		if (this.executedModules) {
			return "the previous build executed modules while building";
		}
		if (this.modules === undefined || !this._sealed) {
			return "the previous build did not finish sealing";
		}
		// WHY: a build that started before the watcher covered this one may have
		// missed changes to paths only this one read, such as a new probe.
		if (!compilation._watched) return SUPERSEDED;
		const { modifiedFiles, removedFiles } = compiler;
		if (modifiedFiles === undefined || removedFiles === undefined) {
			return "the changed files are unknown";
		}
		// a removed file is checked as a changed one: its module is only dropped
		const changedFiles =
			removedFiles.size === 0
				? modifiedFiles
				: new Set([...modifiedFiles, ...removedFiles]);
		if (changedFiles.size === 0) return "no file changed";
		const { requestShortener } = compilation;
		/** @type {Set<string>} */
		const modifiedResources = new Set();
		for (const module of this.modules) {
			// An external's, a raw, DLL, delegated or shared module's `needBuild`
			// reads no file; a context module's checks a snapshot of its directory.
			if (
				module.is("external") ||
				module.is("raw") ||
				module.is("context") ||
				module.is("dll") ||
				module.is("delegated") ||
				module.is("provide-shared") ||
				module.is("consume-shared")
			) {
				continue;
			}
			// WHY: a cache gives a fresh graph a plugin's module back as well, asking
			// its `needBuild`, as the rebuild does for a kept one.
			if (
				module._isPluginModule() &&
				module.buildInfo &&
				module.buildInfo.cacheable &&
				restoresModules(options.cache)
			) {
				continue;
			}
			if (!module.is("normal")) {
				return `module "${module.readableIdentifier(
					requestShortener
				)}" is not a normal, external, raw, context, DLL, delegated or shared module`;
			}
			if (!module.buildInfo || !module.buildInfo.cacheable) {
				return `module "${module.readableIdentifier(
					requestShortener
				)}" is not cacheable`;
			}
			const resource = module.nameForCondition();
			// WHY: a kept importer wouldn't ask a rebuilt barrel again for the
			// names it requests, so the barrel couldn't defer what a fresh build does.
			if (resource && changedFiles.has(resource) && mayDefer(module)) {
				return `module "${module.readableIdentifier(
					requestShortener
				)}" is side-effect-free`;
			}
			const resolveData = module.resourceResolveData;
			if (
				resolveData &&
				resolveData.descriptionFilePath &&
				changedFiles.has(resolveData.descriptionFilePath)
			) {
				return `the description file of module "${module.readableIdentifier(
					requestShortener
				)}" changed`;
			}
			if (resource && changedFiles.has(resource)) {
				modifiedResources.add(resource);
			}
		}
		// read once per probe below, so iterate an array rather than the set
		const files = [...changedFiles];
		// WHY: a file a module's build read, as a loader's, rebuilds that module
		// through `needBuild`; a file nothing records reading may change anything.
		/** @type {string[]} */
		const buildInputs = [];
		const readBeforeMake = this._filesReadBeforeMake;
		for (const file of files) {
			// WHY: a module importing or a loader reading a file a plugin reads,
			// as a DLL manifest, doesn't rebuild what the plugin made from it.
			if (readBeforeMake !== undefined && readBeforeMake.has(file)) {
				return `a plugin read "${requestShortener.shorten(file)}" before make`;
			}
			if (modifiedResources.has(file)) continue;
			if (!this._readByModuleBuild(file)) {
				return `"${requestShortener.shorten(file)}" is not a module resource`;
			}
			buildInputs.push(file);
		}
		// WHY: a kept connection skips the factory, which may decide by what it
		// read; resolving a module reads the module's own file too, which is fine.
		const kept = this._keptProbeLists;
		const probed = this._probedPaths;
		if (kept !== undefined && probed !== undefined) {
			for (const file of files) {
				const reads = probed.files.get(file);
				if (reads !== undefined && reads !== probed.ownFiles.get(file)) {
					return `resolving a request read "${requestShortener.shorten(file)}"`;
				}
			}
		}
		const modules = this.modules;
		for (const [key, list] of this.resolutionProbes) {
			// counted above
			if (kept !== undefined && probed !== undefined && kept.has(list)) {
				continue;
			}
			for (const probes of list) {
				if (!probes.cacheable) {
					// WHY: a module's uncacheable import resolves again whatever changed,
					// so what it read can't stop a reuse; an entry's or an ignored one's
					// can, as resolving again replaces a connection.
					if (
						modules.has(/** @type {Module} */ (key)) &&
						compilation.moduleGraph.getConnection(probes.dependency)
					) {
						continue;
					}
					return "a module factory resolves a request on every build";
				}
				const { fileDependencies, contextDependencies, missingDependencies } =
					probes;
				// WHY: a path a resolution found missing may now exist, or a directory
				// it listed changed; only a path a build read, not a module resource.
				for (let i = 0; i < buildInputs.length; i++) {
					const file = buildInputs[i];
					if (
						(missingDependencies !== undefined &&
							hasPath(missingDependencies, file)) ||
						(contextDependencies !== undefined &&
							hasPath(contextDependencies, file))
					) {
						return `resolving a request probed "${requestShortener.shorten(
							file
						)}"`;
					}
				}
				if (fileDependencies === undefined) continue;
				for (let i = 0; i < files.length; i++) {
					const file = files[i];
					if (
						hasPath(fileDependencies, file) &&
						probes.resource !== file &&
						probes.originDirectory !== file
					) {
						return `resolving a request read "${requestShortener.shorten(
							file
						)}"`;
					}
				}
			}
		}
		return undefined;
	}

	/**
	 * Whether a previous build's module recorded reading the file while it built, as a loader's dependency or a missing file it probed.
	 * @param {string} file a changed file that no module is matched by
	 * @returns {boolean} true when a module's `needBuild` sees the change
	 */
	_readByModuleBuild(file) {
		const paths = new Set([file]);
		for (const module of /** @type {Set<Module>} */ (this.modules)) {
			// a build ends by moving what it read into its snapshot
			const { snapshot } = /** @type {NormalModuleBuildInfo} */ (
				module.buildInfo
			);
			if (snapshot && snapshot.hasAnyPath(paths)) return true;
		}
		return false;
	}

	/**
	 * Rebuild changed modules before running the static entry hooks.
	 * @param {NormalModuleFactory} normalModuleFactory current module factory
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	make(normalModuleFactory, callback) {
		const compilation = this._compilation;
		const { compiler } = compilation;
		const previous = this._previous;
		this._previous = undefined;
		const logger = compilation.getLogger("webpack.Incremental");
		const { fileDependencies } = compilation;
		if (fileDependencies.size > 0) {
			this._filesReadBeforeMake = new Set(fileDependencies);
		}
		if (!previous) {
			const reason = fallbackReasons.get(compiler);
			fallbackReasons.delete(compiler);
			if (reason !== undefined) {
				logger.log(`Rebuilding the module graph: ${reason}`);
			}
			return compiler.hooks.make.callAsync(compilation, callback);
		}
		logger.log("Reusing the module graph");
		this._keptModuleCount = compilation.modules.size;
		this._previousGraph = previous.moduleGraph;
		this._previousUnresolved = /** @type {Incremental} */ (
			previous._incremental
		).unresolvedModules;
		const { moduleGraph, modules } = compilation;
		const previousGraph = previous.moduleGraph;
		/** @type {Set<string>} */
		const types = new Set();
		for (const module of modules) {
			// Deprecated ModuleGraph association
			if (compilation._backCompat) {
				ModuleGraph.setModuleGraphForModule(module, moduleGraph);
			}
			if (module.is("normal")) types.add(module.type);
			const profile = previousGraph.getProfile(module);
			if (profile !== undefined) moduleGraph.setProfile(module, profile);
			// loaders of a rebuild read it; `_prune` corrects it afterwards
			const issuer = previousGraph.getIssuer(module);
			if (issuer !== undefined) moduleGraph.setIssuer(module, issuer);
			forkConnections(previousGraph, moduleGraph, module);
		}
		// `_computeAffectedModules` compares again the references of these only
		if (previous.moduleMemCaches !== undefined) {
			moduleGraph._rewiredModules = new Set();
		}
		for (const dependency of /** @type {Map<Dependency, string>} */ (
			this.previousRootDependencies
		).keys()) {
			const connection = previousGraph.getConnection(dependency);
			if (connection !== undefined) {
				moduleGraph.setResolvedModule(
					null,
					dependency,
					connection.resolvedModule
				);
			}
		}
		const carried = previous._lazyMake.carried;
		previous._lazyMake.carried = undefined;
		if (carried !== undefined) compilation._lazyMake.restore(carried);
		const modifiedFiles = /** @type {ReadonlySet<string>} */ (
			compiler.modifiedFiles
		);
		const removedFiles = /** @type {ReadonlySet<string>} */ (
			compiler.removedFiles
		);
		for (const module of modules) {
			if (removedFiles.size > 0 && isModified(module, removedFiles)) {
				this._removedModules.add(module);
			} else if (isModified(module, modifiedFiles)) {
				// an entry's `make` tap may build it before the rebuild does
				this._recordBefore(module);
				this._sideEffectFreeRequests.set(
					module,
					sideEffectFreeRequests(module, moduleGraph, compilation._lazyMake)
				);
			}
		}
		asyncLib.each(
			[...types],
			(type, done) => normalModuleFactory._prepareModuleType(type, done),
			(error) => {
				if (error) return callback(error);
				for (const module of modules) {
					module._restoreParserAndGenerator(normalModuleFactory);
				}
				this._trustUnchangedSnapshots(modules);
				// WHY: `make` taps set state that `needBuild` and builds read
				// (`valueCacheVersions`, restored loader options), as they do
				// before any build completes in a fresh compilation.
				compiler.hooks.make.callAsync(compilation, (error) => {
					if (error) return callback(error);
					this._scan(callback);
				});
			}
		);
	}

	/**
	 * Mark valid the snapshots of kept modules that track no changed file, so `needBuild` skips checking their paths.
	 * The watcher reports a change to any path it watches.
	 * @param {Iterable<Module>} modules the kept modules
	 * @returns {void}
	 */
	_trustUnchangedSnapshots(modules) {
		const { compiler, fileSystemInfo } = this._compilation;
		const { watching, modifiedFiles, removedFiles } = compiler;
		// WHY: the reuse requires every changed path to be a module resource;
		// paths the watcher ignores change unreported.
		if (
			watching === undefined ||
			watching.watchOptions.ignored !== undefined ||
			modifiedFiles === undefined ||
			removedFiles === undefined
		) {
			return;
		}
		const cache = fileSystemInfo._snapshotCache;
		for (const module of modules) {
			if (!module.is("normal")) continue;
			const { snapshot } = /** @type {NormalModuleBuildInfo} */ (
				module.buildInfo
			);
			if (
				snapshot &&
				!cache.has(snapshot) &&
				!snapshot.hasAnyPath(modifiedFiles) &&
				(removedFiles.size === 0 || !snapshot.hasAnyPath(removedFiles))
			) {
				cache.set(snapshot, true);
			}
		}
	}

	/**
	 * Resolve again the imports of the changed files' modules, as resolving them read those files.
	 * A factory hook may read the target itself to pick it, so the kept connection can't decide.
	 * @param {(origin: Module) => boolean} resolvesOrigin whether to resolve again the imports of this origin
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	_resolveImportsAgain(resolvesOrigin, callback) {
		const compilation = this._compilation;
		const { moduleGraph, dependencyFactories, modules } = compilation;
		const modifiedFiles = /** @type {ReadonlySet<string>} */ (
			compilation.compiler.modifiedFiles
		);
		/** @type {Map<string, HandleModuleCreationOptions>} */
		const items = new Map();
		const removed = this._removedModules;
		/** @type {Map<ModuleFactory, number>} */
		const factoryIds = new Map();
		/**
		 * Keys a request of an origin as `Compilation` batches it: by factory first.
		 * @param {ModuleFactory} factory the factory resolving the request
		 * @param {Module} origin the importing module
		 * @param {Dependency} dependency one dependency of the request
		 * @returns {string} the key
		 */
		const itemKey = (factory, origin, dependency) => {
			let id = factoryIds.get(factory);
			if (id === undefined) {
				id = factoryIds.size;
				factoryIds.set(factory, id);
			}
			return `${id}|${origin.identifier()}|${
				dependency.category
			}|${dependency.getResourceIdentifier()}`;
		};
		for (const module of modules) {
			if (!removed.has(module) && !isModified(module, modifiedFiles)) {
				continue;
			}
			for (const connection of moduleGraph.getIncomingConnections(module)) {
				const { originModule, dependency } = connection;
				if (!originModule || !dependency || !resolvesOrigin(originModule)) {
					continue;
				}
				const factory = dependencyFactories.get(
					/** @type {DependencyConstructor} */ (dependency.constructor)
				);
				if (factory === undefined) continue;
				const key = itemKey(factory, originModule, dependency);
				const item = items.get(key);
				if (item === undefined) {
					items.set(key, {
						factory,
						dependencies: [dependency],
						context: dependency.getContext(),
						originModule
					});
				} else {
					item.dependencies.push(dependency);
				}
			}
		}
		const previousProbes =
			/** @type {Map<Module | Dependency, ResolutionProbes[]>} */
			(this.previousResolutionProbes);
		// WHY: a factory that asked to resolve a request on every build may pick
		// another module, or record what it resolved, as `ProvideSharedPlugin` does.
		// Such an origin resolves again in each build, which records it again.
		for (const key of /** @type {Set<Module | Dependency>} */ (
			this.previousUncacheableOrigins
		)) {
			const origin = /** @type {Module} */ (key);
			// one built during make, as an edited entry, resolved its imports then
			if (
				!modules.has(origin) ||
				compilation.builtModules.has(origin) ||
				!resolvesOrigin(origin)
			) {
				continue;
			}
			const list = /** @type {ResolutionProbes[]} */ (
				previousProbes.get(origin)
			);
			for (const { cacheable, dependency } of list) {
				if (cacheable) continue;
				// the factory that resolved it once
				const factory = /** @type {ModuleFactory} */ (
					dependencyFactories.get(
						/** @type {DependencyConstructor} */ (dependency.constructor)
					)
				);
				const key = itemKey(factory, origin, dependency);
				if (items.has(key)) continue;
				const { category } = dependency;
				const resource = dependency.getResourceIdentifier();
				/** @type {Dependency[]} */
				const dependencies = [];
				for (const connection of moduleGraph.getOutgoingConnections(origin)) {
					const other = connection.dependency;
					if (
						other &&
						other.category === category &&
						other.getResourceIdentifier() === resource &&
						dependencyFactories.get(
							/** @type {DependencyConstructor} */ (other.constructor)
						) === factory
					) {
						dependencies.push(other);
					}
				}
				items.set(key, {
					factory,
					dependencies,
					context: dependency.getContext(),
					originModule: origin
				});
			}
		}
		if (items.size === 0) return callback();
		/** @type {Set<Dependency>} */
		const resolvedAgain = new Set();
		for (const { dependencies } of items.values()) {
			for (const dependency of dependencies) resolvedAgain.add(dependency);
		}
		/** @type {Map<Module, number>} how many requests of each origin are left */
		const pending = new Map();
		for (const { dependencies, originModule } of items.values()) {
			const origin = /** @type {Module} */ (originModule);
			this._resolvedOrigins.add(origin);
			this._resolvingOrigins.set(origin, []);
			pending.set(origin, (pending.get(origin) || 0) + 1);
			// its other imports keep what they read; this build adds the new reads
			if (!this.resolutionProbes.has(origin)) {
				this._watchResolutionProbesNow(origin, previousProbes, resolvedAgain);
			}
			for (const dependency of dependencies) {
				this._resolvedAgainTargets.set(
					dependency,
					moduleGraph.getModule(dependency)
				);
				moduleGraph.removeConnection(dependency);
			}
		}
		/**
		 * Lets a loader run an origin once its own requests resolved, as the others may wait for that loader.
		 * @param {Module} origin the origin of a request that resolved
		 * @param {Error | null=} error error that stops the build
		 * @returns {void}
		 */
		const onResolved = (origin, error) => {
			const left = /** @type {number} */ (pending.get(origin)) - 1;
			pending.set(origin, left);
			if (left > 0) return;
			const callbacks =
				/** @type {((error?: Error | null) => void)[]} */
				(this._resolvingOrigins.get(origin));
			this._resolvingOrigins.delete(origin);
			for (const callback of callbacks) callback(error);
		};
		this._resolvingAgain++;
		asyncLib.each(
			[...items.values()],
			(item, done) =>
				compilation.handleModuleCreation(item, (error) => {
					const fatal = compilation._queuesStopped ? error : null;
					// WHY: a change may still drop the importer, so with `bail` a fresh
					// graph decides whether the import fails; it's reported already.
					if (error && !fatal && compilation.options.bail) {
						this._restart("an import failed to resolve again with bail");
					}
					onResolved(/** @type {Module} */ (item.originModule), fatal);
					done(fatal);
				}),
			(error) => {
				this._resolvingAgain--;
				callback(error);
			}
		);
	}

	/**
	 * Leave a kept module a resolution reached again to the rebuild, which builds it once its turn comes.
	 * @param {Module} module the module a factory resolved
	 * @returns {boolean} true when the module isn't built now
	 */
	defersBuild(module) {
		const retained = this.retainedModules;
		return (
			this._resolvingAgain > 0 && retained !== undefined && retained.has(module)
		);
	}

	/**
	 * Find the kept modules a build must rebuild, resolve again the imports of the others, then rebuild.
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	_scan(callback) {
		const compilation = this._compilation;
		const { modules, processDependenciesQueue } = compilation;
		const retained = /** @type {Set<Module>} */ (this.retainedModules);
		/** @type {Map<Module, DependenciesBlockLike>} */
		const changed = new Map();
		const unresolved = /** @type {ReadonlySet<Module>} */ (
			this._previousUnresolved
		);
		this._previousUnresolved = undefined;
		const removed = this._removedModules;
		/**
		 * Continues after every module was checked.
		 * @param {Error | null=} error error of a check
		 * @returns {void}
		 */
		const scanned = (error) => {
			if (error) return callback(error);
			// WHY: an origin that rebuilds resolves its imports itself, and a removed
			// one is dropped; resolving their old ones would watch what isn't imported.
			this._resolveImportsAgain(
				(origin) =>
					!changed.has(origin) &&
					!removed.has(origin) &&
					// one a loader ran did already
					!this._resolvedOrigins.has(origin),
				(error) => {
					if (error || this.restart) return callback(error);
					this._rebuild(changed, callback);
				}
			);
		};
		// modules an entry adds while the checks run aren't checked
		const list = [...modules];
		let index = 0;
		// true while `next` runs, so a check answering at once continues its loop
		let looping = false;
		// set when a check answered while `next` was still looping
		let answered = false;
		/**
		 * Records what `needBuild` answered for a module.
		 * @param {Module} module the module
		 * @param {Error | null | undefined} error error of the check
		 * @param {boolean | undefined} needed true, when the module builds again
		 * @returns {void}
		 */
		const onNeedBuild = (module, error, needed) => {
			if (error) return scanned(error);
			if (needed) {
				changed.set(module, {
					dependencies: [...module.dependencies],
					blocks: [...module.blocks]
				});
			}
			if (looping) answered = true;
			else next();
		};
		/** @type {NeedBuildContext} */
		const context = {
			compilation,
			fileSystemInfo: compilation.fileSystemInfo,
			valueCacheVersions: compilation.valueCacheVersions
		};
		/**
		 * Checks modules one after another until a check answers later.
		 * @returns {void}
		 */
		const next = () => {
			looping = true;
			for (;;) {
				if (index === list.length) {
					looping = false;
					return scanned();
				}
				const module = list[index++];
				if (compilation.builtModules.has(module)) {
					this._removeStaleConnections(module);
					// WHY: `loadModule` builds a module without its imports, and nothing
					// else resolves the new ones of a kept module its importers keep.
					if (
						retained.has(module) &&
						!processDependenciesQueue.isDone(module) &&
						!processDependenciesQueue.isProcessing(module)
					) {
						changed.set(module, { dependencies: [], blocks: [] });
					}
					continue;
				}
				// its file is gone; `_prune` drops it once its importers resolve again
				if (removed.has(module)) continue;
				// WHY: a kept module doesn't resolve its imports, so one that failed
				// to resolve builds again to report its error, as a fresh build does
				if (unresolved.has(module)) {
					changed.set(module, {
						dependencies: [...module.dependencies],
						blocks: [...module.blocks]
					});
					continue;
				}
				answered = false;
				// each check owns its callback, so a repeated answer can't take another's
				let called = false;
				module.needBuild(context, (error, needed) => {
					if (called) throw new Error("Callback was already called");
					called = true;
					onNeedBuild(module, error, needed);
				});
				if (!answered) {
					looping = false;
					return;
				}
			}
		};
		next();
	}

	/**
	 * Rebuild the changed modules, then drop the connections of their old dependencies.
	 * @param {Map<Module, DependenciesBlockLike>} changed changed modules and their old dependencies and blocks
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	_rebuild(changed, callback) {
		for (const module of changed.keys()) {
			// WHY: kept importers don't ask a rebuilt barrel again for their names
			if (mayDefer(module)) {
				return this._restart(KEPT_BARREL_BUILT, callback);
			}
		}
		const compilation = this._compilation;
		const { modules, buildQueue, processDependenciesQueue } = compilation;
		const removed = this._removedModules;
		const { hooks } = buildQueue;
		for (const module of changed.keys()) this._recordBefore(module);
		// WHY: plugins watching the queue see every module pass, as in a fresh
		// build, and may hold a rebuild until a retained module passes, so the
		// retained modules go through the queue alongside the rebuilds.
		const queueWatched =
			hooks.beforeAdd.isUsed() ||
			hooks.added.isUsed() ||
			hooks.beforeStart.isUsed() ||
			hooks.started.isUsed() ||
			hooks.result.isUsed();
		/** @type {((error?: Error | null) => void) | undefined} */
		let afterRetained;
		/** @type {{ error: Error | null | undefined } | undefined} */
		let retainedResult;
		if (queueWatched) {
			this._deferredStillValid = new Set();
			asyncLib.each(
				[...modules].filter(
					(module) => !changed.has(module) && !removed.has(module)
				),
				(module, done) =>
					compilation.buildModule(module, (error) => {
						// a plugin may force a kept module to build again
						if (error || !compilation.builtModules.has(module)) {
							return done(error);
						}
						if (mayDefer(module)) {
							this._restart(KEPT_BARREL_BUILT);
							return done();
						}
						compilation.processModuleDependencies(module, (error) => {
							if (!error) this._removeStaleConnections(module);
							done(error);
						});
					}),
				(error) => {
					if (afterRetained !== undefined) return afterRetained(error);
					retainedResult = { error };
				}
			);
		}
		/**
		 * @param {Error | null=} error error of the rebuilds
		 * @returns {void}
		 */
		const finish = (error) => {
			if (error) return callback(error);
			for (const [module, oldBlock] of changed) {
				compilation.removeReasonsOfDependencyBlock(module, oldBlock);
			}
			if (this.restart) return callback();
			for (const [module, requests] of this._sideEffectFreeRequests) {
				if (
					sideEffectFreeRequests(
						module,
						compilation.moduleGraph,
						compilation._lazyMake
					) !== requests
				) {
					return this._restart(
						"the changed module requests other exports of side-effect-free modules",
						callback
					);
				}
			}
			const conflict = compilation._lazyMake.reuseConflict;
			if (conflict !== undefined) return this._restart(conflict, callback);
			this._rebuilt = true;
			// WHY: `finishMake` taps see a graph without dropped modules, as in a
			// fresh build; the entries they add again keep what they reach.
			const roots = [
				...this.rootDependencies.keys(),
				.../** @type {Map<Dependency, string>} */ (
					this.previousRootDependencies
				).keys()
			];
			const reason = this._keepsConnectedModules(roots)
				? undefined
				: this._prune(roots);
			this._previousGraph = undefined;
			if (reason !== undefined) return this._restart(reason, callback);
			const deferred = this._deferredStillValid;
			this._deferredStillValid = undefined;
			// unreported, they are reported below as kept modules are
			if (deferred !== undefined) {
				for (const module of deferred) buildQueue.invalidate(module);
			}
			// WHY: `finishMake` taps read what `stillValidModule` reports, as for
			// a fresh graph; what only an entry they add reaches waits for it.
			this._reportStillValid(this.rootDependencies.keys());
			if (this.restart) return callback();
			// WHY: entry consumers must see the rebuilt entry module, as
			// `succeedEntry` follows the entry's build in a fresh graph.
			for (const { entry, options, module } of this.retainedEntries) {
				compilation.hooks.succeedEntry.call(entry, options, module);
			}
			this.retainedEntries.length = 0;
			this._structureToCheck = true;
			callback();
		};
		asyncLib.each(
			[...changed.keys()],
			(module, done) => {
				// WHY: the changed modules build at once, as in a fresh build, where a
				// plugin may hold one until another finishes. The queues build one
				// reached through another's dependencies once; `finish` drops the old ones.
				// a `needBuild` tap may answer once; the scan already asked it
				if (!compilation.builtModules.has(module)) {
					module.invalidateBuild();
					// a `make` tap may have found it up to date before
					if (buildQueue.isDone(module)) buildQueue.invalidate(module);
					if (processDependenciesQueue.isDone(module)) {
						processDependenciesQueue.invalidate(module);
					}
				}
				compilation.buildModule(module, (error) => {
					if (error) return done(error);
					compilation.processModuleDependencies(module, done);
				});
			},
			(error) => {
				if (error || !queueWatched) return finish(error);
				if (retainedResult !== undefined) {
					return finish(retainedResult.error);
				}
				afterRetained = finish;
			}
		);
	}

	/**
	 * Set `noStructuralChange` and `rebuiltModules` once `finishModules` taps added their dependencies.
	 * The structures before the rebuild hold what the previous build's taps added.
	 * @returns {void}
	 */
	checkStructure() {
		if (!this._structureToCheck) return;
		this._structureToCheck = false;
		this.noStructuralChange = this._keptStructure();
		if (this.noStructuralChange) {
			const { builtModules } = this._compilation;
			/** @type {Map<Module, RebuiltModule>} */
			const rebuilt = new Map();
			for (const [module, before] of this._before) {
				if (!builtModules.has(module)) continue;
				flattenBlock(module, before.newDependencies, before.newBlocks);
				rebuilt.set(module, before);
			}
			this.rebuiltModules = rebuilt;
		}
		this._structures.clear();
		this._before.clear();
	}

	/**
	 * Record a module that may rebuild as it is now: what chunk placement reads, its dependencies, async blocks and sizes.
	 * @param {Module} module a kept module
	 * @returns {void}
	 */
	_recordBefore(module) {
		if (this._structures.has(module)) return;
		this._structures.set(
			module,
			collectStructure(this._compilation.moduleGraph, module)
		);
		/** @type {Dependency[]} */
		const dependencies = [];
		/** @type {DependenciesBlock[]} */
		const blocks = [];
		flattenBlock(module, dependencies, blocks);
		/** @type {Map<string, number>} */
		const sizes = new Map();
		if (module.buildInfo !== undefined) {
			for (const type of module.getSourceTypes()) {
				sizes.set(type, module.size(type));
			}
		}
		this._before.set(module, {
			dependencies,
			blocks,
			sizes,
			newDependencies: [],
			newBlocks: []
		});
	}

	/**
	 * Whether the rebuild left the modules, imports and async blocks a chunk depends on as they were.
	 * Connection activity is compared once seal can read it.
	 * @returns {boolean} true, when nothing chunk placement reads changed
	 */
	_keptStructure() {
		const structures = this._structures;
		const compilation = this._compilation;
		const { moduleGraph, modules, builtModules } = compilation;
		if (
			this.restart ||
			this._removedModules.size > 0 ||
			modules.size !== this._keptModuleCount
		) {
			return false;
		}
		for (const module of modules) {
			if (!builtModules.has(module)) continue;
			const structure = structures.get(module);
			// a plugin may build a kept module again
			if (
				structure === undefined ||
				!isSameStructure(structure, collectStructure(moduleGraph, module))
			) {
				return false;
			}
		}
		for (const [dependency, target] of this._resolvedAgainTargets) {
			if (moduleGraph.getModule(dependency) !== target) return false;
		}
		return true;
	}

	/**
	 * Whether the given root modules reach every kept module not reported yet, as every other root's module was walked.
	 * Pruning kept only what this and the previous build's roots reach.
	 * @param {ReadonlySet<Module>} rootModules modules of the roots to walk
	 * @returns {boolean} true, when each root of this and the previous build leads to one of them or to a walked module
	 */
	_reachesAllUnreported(rootModules) {
		const { moduleGraph } = this._compilation;
		const walked = this._walkedRootModules;
		const previousRoots = this.previousRootDependencies;
		for (const roots of previousRoots === undefined
			? [this.rootDependencies]
			: [this.rootDependencies, previousRoots]) {
			for (const dependency of roots.keys()) {
				const module = moduleGraph.getModule(dependency);
				if (module && !walked.has(module) && !rootModules.has(module)) {
					return false;
				}
			}
		}
		return true;
	}

	/**
	 * Mark a kept module built and report it through `stillValidModule`.
	 * @param {Module} module a kept module the build queue has not passed
	 * @returns {void}
	 */
	_reportKept(module) {
		const { moduleGraph, buildQueue } = this._compilation;
		buildQueue._setDone(module);
		replayOptimizationBailouts(moduleGraph, module);
		this.reportStillValid(module);
	}

	/**
	 * Report the kept modules the given roots reach through `stillValidModule`, as a fresh build reports them.
	 * @param {Iterable<Dependency>} roots root dependencies
	 * @returns {void}
	 */
	_reportStillValid(roots) {
		const compilation = this._compilation;
		const { moduleGraph, buildQueue } = compilation;
		/** @type {Module[]} */
		const queue = [];
		for (const dependency of roots) {
			const module = moduleGraph.getModule(dependency);
			if (module) queue.push(module);
		}
		/** @type {Set<Module>} */
		const seen = new Set(queue);
		const walked = this._walkedRootModules;
		if (this._reachesAllUnreported(seen)) {
			for (const module of seen) walked.add(module);
			// WHY: what the walk would find is every module not reported yet; the
			// graph's order replaces the walk's, which reads each connection.
			for (const module of compilation.modules) {
				if (!buildQueue.isDone(module)) this._reportKept(module);
			}
			return;
		}
		for (const module of seen) walked.add(module);
		for (let i = 0; i < queue.length; i++) {
			const module = queue[i];
			if (!buildQueue.isDone(module)) this._reportKept(module);
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				const target = connection.module;
				if (target && !seen.has(target)) {
					seen.add(target);
					queue.push(target);
				}
			}
		}
	}

	/**
	 * Report a module through `stillValidModule`; a fresh build replaces this one when a tap changes what a kept module resolves.
	 * @param {Module} module a module the build queue found up to date
	 * @returns {void}
	 */
	reportStillValid(module) {
		const { stillValidModule } = this._compilation.hooks;
		// WHY: the keys below list every dependency of the module, a cost
		// that only a tap able to change them makes worth paying.
		if (
			!this.rebuilding ||
			(stillValidModule.interceptors.length === 0 &&
				stillValidModule.taps.every(keepsRequests))
		) {
			return stillValidModule.call(module);
		}
		const resolveOptions = resolveOptionsOf(module);
		const key = resolutionKey(module);
		stillValidModule.call(module);
		// WHY: a fresh build resolves the dependencies after the hook, so it
		// follows what the tap changed; kept connections wouldn't.
		if (resolveOptionsOf(module) !== resolveOptions) {
			this._restart(
				`a plugin changed the resolve options of module "${module.readableIdentifier(
					this._compilation.requestShortener
				)}"`
			);
		} else if (resolutionKey(module) !== key) {
			this._restart(
				`a plugin changed what module "${module.readableIdentifier(
					this._compilation.requestShortener
				)}" requests`
			);
		}
	}

	/**
	 * Update a kept module from the first module a factory creates for its identifier in this build, as a cache hit is updated.
	 * @param {Module} kept the kept module with that identifier
	 * @param {Module} created the module the factory created
	 * @returns {void}
	 */
	adoptFactoryResult(kept, created) {
		const retained = this.retainedModules;
		if (
			retained === undefined ||
			!retained.has(kept) ||
			this._adopted.has(kept)
		) {
			return;
		}
		this._adopted.add(kept);
		kept.updateCacheModule(created);
		const { builtModules, buildQueue } = this._compilation;
		// WHY: a watched queue may have found it up to date before the loader that
		// creates it ran again; a plugin's module takes its content from there.
		if (
			kept._isPluginModule() &&
			!builtModules.has(kept) &&
			buildQueue.isDone(kept)
		) {
			buildQueue.invalidate(kept);
		}
	}

	/**
	 * Hold back `stillValidModule` for a kept module until pruning shows whether an entry still reaches it.
	 * @param {Module} module a module the build queue found up to date
	 * @returns {boolean} true when the report waits for pruning
	 */
	deferStillValid(module) {
		const deferred = this._deferredStillValid;
		if (deferred === undefined) return false;
		deferred.add(module);
		return true;
	}

	/**
	 * Drop the connections of dependencies a module lost when it was built again.
	 * @param {Module} module a kept module built in this build
	 * @returns {void}
	 */
	_removeStaleConnections(module) {
		const { moduleGraph } = this._compilation;
		/** @type {Set<Dependency>} */
		const current = new Set();
		/** @type {DependenciesBlock[]} */
		const blocks = [module];
		for (let i = 0; i < blocks.length; i++) {
			for (const dependency of blocks[i].dependencies) current.add(dependency);
			for (const block of blocks[i].blocks) blocks.push(block);
		}
		// deleting the visited entry keeps a `Set` iteration going
		for (const connection of moduleGraph.getOutgoingConnections(module)) {
			const { dependency } = connection;
			if (dependency && !current.has(dependency)) {
				moduleGraph.removeConnection(dependency);
			}
		}
	}

	/**
	 * Record dependencies added without an origin module, as entries are.
	 * @param {Dependency[]} dependencies the dependencies
	 * @param {string | undefined} context their context
	 * @param {string | undefined} layer their issuer layer
	 * @param {(Module | null)=} loadedBy the module whose loader added them while it built
	 * @returns {void}
	 */
	addRootDependencies(dependencies, context, layer, loadedBy) {
		const key = rootKey(context, layer);
		for (const dependency of dependencies) {
			this.rootDependencies.set(dependency, key);
			if (loadedBy) this._loaderDependencies.set(dependency, loadedBy);
		}
	}

	/**
	 * Note that a module runs while building. What a loader runs, it runs again whenever its module builds.
	 * @param {Module} module the module to run
	 * @returns {void}
	 */
	executeModule(module) {
		const { moduleGraph } = this._compilation;
		for (const { dependency } of moduleGraph.getIncomingConnections(module)) {
			if (dependency && this._loaderDependencies.has(dependency)) return;
		}
		this.executedModules = true;
	}

	/**
	 * Whether a fresh compilation replaces this one, so that what a loader runs may miss exports kept modules defer.
	 * Its module would be stored with that result, which the fresh compilation takes back.
	 * @returns {boolean} true, when nothing may run
	 */
	isReplaced() {
		return (
			this.restart || this._compilation._lazyMake.reuseConflict !== undefined
		);
	}

	/**
	 * Build a module that is about to run, with its imports. Nothing queued a kept one that only kept modules import.
	 * @param {Module} module a module the executed one reaches
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {boolean} false when the queues have the module already
	 */
	buildForExecution(module, callback) {
		const retained = this.retainedModules;
		if (retained === undefined || !retained.has(module)) return false;
		const compilation = this._compilation;
		compilation.buildModule(module, (error) => {
			if (error) return callback(error);
			compilation.processModuleDependencies(module, (error) => {
				if (error) return callback(error);
				if (compilation.builtModules.has(module)) {
					if (mayDefer(module)) this._restart(KEPT_BARREL_BUILT);
					// it runs with what it imports now
					this._removeStaleConnections(module);
					return callback();
				}
				this._resolveImportsBeforeRun(module, callback);
			});
		});
		return true;
	}

	/**
	 * Resolve again the imports of a kept module about to run, when a changed file may lead them elsewhere.
	 * A loader runs it during `make`, before `_scan` does so for every kept module.
	 * @param {Module} module a kept module this build didn't build
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	_resolveImportsBeforeRun(module, callback) {
		const waiting = this._resolvingOrigins.get(module);
		if (waiting !== undefined) {
			waiting.push(callback);
			return;
		}
		// `_scan` or another loader did already
		if (this._resolvedOrigins.has(module)) return callback();
		const { moduleGraph, compiler } = this._compilation;
		const modifiedFiles = /** @type {ReadonlySet<string>} */ (
			compiler.modifiedFiles
		);
		const uncacheable = this.previousUncacheableOrigins;
		let needed = uncacheable !== undefined && uncacheable.has(module);
		if (!needed) {
			for (const { module: target } of moduleGraph.getOutgoingConnections(
				module
			)) {
				if (
					target &&
					(this._removedModules.has(target) ||
						isModified(target, modifiedFiles))
				) {
					needed = true;
					break;
				}
			}
		}
		if (!needed) return callback();
		this._resolveImportsAgain((origin) => origin === module, callback);
	}

	/**
	 * @param {Dependency} entry an entry dependency added to this build
	 * @param {string} context its context
	 * @param {string | undefined} layer its issuer layer
	 * @returns {boolean} true when the previous build's graph holds it in the same context
	 */
	retainEntryDependency(entry, context, layer) {
		const previous = this.previousRootDependencies;
		const { moduleGraph, compiler } = this._compilation;
		const module = moduleGraph.getModule(entry);
		if (previous === undefined || !module) return false;
		// a factory may pick the target by reading a changed or removed file
		const modifiedFiles = /** @type {ReadonlySet<string>} */ (
			compiler.modifiedFiles
		);
		if (
			// elsewhere a factory may resolve or skip it, so the copy must not stay
			previous.get(entry) !== rootKey(context, layer) ||
			this._removedModules.has(module) ||
			isModified(module, modifiedFiles)
		) {
			moduleGraph.removeConnection(entry);
			return false;
		}
		this.addRootDependencies([entry], context, layer);
		return true;
	}

	/**
	 * Report a retained entry once its module is up to date.
	 * @param {Dependency} entry the entry dependency
	 * @param {EntryOptions} options its options
	 * @param {Module} module its module
	 * @returns {void}
	 */
	retainEntry(entry, options, module) {
		if (this._rebuilt) {
			this._reportStillValid([entry]);
			this._compilation.hooks.succeedEntry.call(entry, options, module);
		} else {
			this.retainedEntries.push({ entry, options, module });
		}
	}

	/**
	 * Report the kept modules a new entry dependency reaches once `make` has reported the others.
	 * @param {Dependency} entry the entry dependency
	 * @returns {void}
	 */
	addedEntry(entry) {
		if (this._rebuilt) this._reportStillValid([entry]);
	}

	/**
	 * Drop what no entry reaches once `finishMake` taps added their entries.
	 * @returns {void}
	 */
	finishMake() {
		const { moduleGraph } = this._compilation;
		// the next build builds these again, which resolves all their imports anew
		for (const module of this.unresolvedModules) {
			this.resolutionProbes.delete(module);
		}
		const previousRootDependencies = this.previousRootDependencies;
		// what plugins connect from here on, a reused graph would keep
		moduleGraph._changedAfterMake = false;
		if (previousRootDependencies === undefined) return;
		this.previousRootDependencies = undefined;
		// WHY: `finishMake` taps may add entries that request what kept barrels defer
		const conflict = this._compilation._lazyMake.reuseConflict;
		if (conflict !== undefined) return this._restart(conflict);
		const current = this.rootDependencies;
		const compilation = this._compilation;
		let prune = false;
		/** @type {Set<Module> | undefined} */
		let currentTargets;
		for (const dependency of previousRootDependencies.keys()) {
			if (current.has(dependency)) continue;
			const module = moduleGraph.getModule(dependency);
			if (!module) continue;
			moduleGraph.removeConnection(dependency);
			if (prune) continue;
			if (currentTargets === undefined) {
				currentTargets = new Set();
				for (const root of current.keys()) {
					const target = moduleGraph.getModule(root);
					if (target) currentTargets.add(target);
				}
			}
			// WHY: an entry a plugin adds again with a new dependency still reaches
			// its module, and `_rebuild` left only what both sets of roots reach.
			if (!currentTargets.has(module)) prune = true;
		}
		if (prune) {
			const reason = this._prune(current.keys());
			if (reason !== undefined) return this._restart(reason);
		}
		const previousProbes =
			/** @type {Map<Module | Dependency, ResolutionProbes[]>} */
			(this.previousResolutionProbes);
		this.previousResolutionProbes = undefined;
		this.previousUncacheableOrigins = undefined;
		for (const module of compilation.modules) {
			if (!compilation.builtModules.has(module)) {
				this._retainResolutionProbes(module, previousProbes);
			}
		}
		for (const dependency of current.keys()) {
			this._retainResolutionProbes(dependency, previousProbes);
		}
		this._watchKeptProbes(previousProbes);
	}

	/**
	 * Watch what the probe lists kept from the previous build read, adding each path once.
	 * @param {Map<Module | Dependency, ResolutionProbes[]>} previousProbes the previous build's records
	 * @returns {void}
	 */
	_watchKeptProbes(previousProbes) {
		const previous = /** @type {Incremental} */ (this._previousIncremental);
		this._previousIncremental = undefined;
		let probed = previous._probedPaths;
		const keptBefore = previous._keptProbeLists;
		previous._probedPaths = undefined;
		previous._keptProbeLists = undefined;
		if (probed === undefined) {
			probed = {
				files: new Map(),
				contexts: new Map(),
				missing: new Map(),
				ownFiles: new Map()
			};
			for (const list of previousProbes.values()) countProbes(probed, list, 1);
		} else {
			// the counts hold the lists the previous build kept; add the ones it recorded
			for (const list of previousProbes.values()) {
				if (!(/** @type {Set<ResolutionProbes[]>} */ (keptBefore).has(list))) {
					countProbes(probed, list, 1);
				}
			}
		}
		/** @type {Set<ResolutionProbes[]>} */
		const kept = new Set();
		for (const [key, list] of previousProbes) {
			if (this.resolutionProbes.get(key) === list) kept.add(list);
			else countProbes(probed, list, -1);
		}
		this._probedPaths = probed;
		this._keptProbeLists = kept;
		const compilation = this._compilation;
		if (probed.files.size > 0) {
			compilation.fileDependencies.addAll(new Set(probed.files.keys()));
		}
		if (probed.contexts.size > 0) {
			compilation.contextDependencies.addAll(new Set(probed.contexts.keys()));
		}
		if (probed.missing.size > 0) {
			compilation.missingDependencies.addAll(new Set(probed.missing.keys()));
		}
	}

	/**
	 * Note an error of an import of a module that failed to resolve, which the next build retries by building that module again.
	 * @param {Error} error the error
	 * @param {Module} module the module whose import failed
	 * @returns {void}
	 */
	retryError(error, module) {
		this._replayedErrors.add(error);
		this.unresolvedModules.add(module);
	}

	/**
	 * Note an error a kept module reports again in the next build, so it doesn't stop a reuse.
	 * @param {Error} error the error
	 * @returns {void}
	 */
	replayError(error) {
		this._replayedErrors.add(error);
	}

	/**
	 * Note whether an error reported so far stops a reuse, once every module's errors are reported.
	 * A plugin may replace the errors later, so the next build can't tell from them.
	 * @param {Error[]} errors the errors reported before seal
	 * @returns {void}
	 */
	checkErrors(errors) {
		this._hasUnrepeatedError = this._reportsUnrepeated(errors);
	}

	/**
	 * Whether the next build wouldn't report one of the errors again.
	 * @param {Error[]} errors reported errors
	 * @returns {boolean} true, when neither a kept nor a retried module reports it
	 */
	_reportsUnrepeated(errors) {
		return errors.some((error) => !this._replayedErrors.has(error));
	}

	/**
	 * Record what resolving a dependency of a module, or a root dependency, read.
	 * @param {Module | Dependency} key origin module, or the root dependency
	 * @param {ResolutionProbes} probes what resolving read
	 * @returns {void}
	 */
	addResolutionProbes(key, probes) {
		probes.fileDependencies = compactPaths(probes.fileDependencies);
		probes.contextDependencies = compactPaths(probes.contextDependencies);
		probes.missingDependencies = compactPaths(probes.missingDependencies);
		if (!probes.cacheable) this.uncacheableOrigins.add(key);
		const list = this.resolutionProbes.get(key);
		if (list === undefined) {
			this.resolutionProbes.set(key, [probes]);
		} else {
			list.push(probes);
		}
	}

	/**
	 * Watch again what a module or root dependency resolved in the previous build, when this build skipped resolving it.
	 * @param {Module | Dependency} key retained module, or root dependency
	 * @param {Map<Module | Dependency, ResolutionProbes[]>} previousProbes the previous build's records
	 * @returns {void}
	 */
	_retainResolutionProbes(key, previousProbes) {
		if (this.resolutionProbes.has(key)) return;
		const list = previousProbes.get(key);
		if (list === undefined) return;
		this.resolutionProbes.set(key, list);
	}

	/**
	 * Keep what a module's other imports resolved in the previous build and watch it again now, as the imports of changed modules resolve again.
	 * @param {Module} key retained module
	 * @param {Map<Module | Dependency, ResolutionProbes[]>} previousProbes the previous build's records
	 * @param {ReadonlySet<Dependency>} resolvedAgain the dependencies this build resolves again
	 * @returns {void}
	 */
	_watchResolutionProbesNow(key, previousProbes, resolvedAgain) {
		if (this.resolutionProbes.has(key)) return;
		const previousList = previousProbes.get(key);
		if (previousList === undefined) return;
		// the imports resolved again record their probes anew
		const list = previousList.filter(
			(probes) => !resolvedAgain.has(probes.dependency)
		);
		this.resolutionProbes.set(key, list);
		const compilation = this._compilation;
		for (const probes of list) {
			watchPaths(compilation.fileDependencies, probes.fileDependencies);
			watchPaths(compilation.contextDependencies, probes.contextDependencies);
			watchPaths(compilation.missingDependencies, probes.missingDependencies);
		}
	}

	/**
	 * Whether each module the previous graph connected stays connected from the same module or root, so pruning would neither drop a module nor change an issuer.
	 * @param {Dependency[]} roots root dependencies of this and the previous build
	 * @returns {boolean} true, when the rebuilt modules and the imports resolved again connect the modules they connected before
	 */
	_keepsConnectedModules(roots) {
		const previousGraph = this._previousGraph;
		const retained = this.retainedModules;
		const previousRoots = this.previousRootDependencies;
		if (
			previousGraph === undefined ||
			retained === undefined ||
			previousRoots === undefined ||
			this._removedModules.size > 0 ||
			/** @type {Incremental} */ (this._previousIncremental)._leftOutLoaded
		) {
			return false;
		}
		const compilation = this._compilation;
		const { moduleGraph } = compilation;
		/** @type {Set<Module>} */
		const rootModules = new Set();
		for (const dependency of roots) {
			const module = moduleGraph.getModule(dependency);
			if (module) rootModules.add(module);
		}
		/** @type {Set<Module>} */
		const previousRootModules = new Set();
		for (const dependency of previousRoots.keys()) {
			const connection = previousGraph.getConnection(dependency);
			if (!connection) continue;
			if (!rootModules.has(connection.resolvedModule)) return false;
			previousRootModules.add(connection.resolvedModule);
		}
		// WHY: a new entry for an imported module takes its issuer.
		for (const module of rootModules) {
			if (!previousRootModules.has(module)) return false;
		}
		/**
		 * @param {Module} origin a kept module
		 * @returns {boolean} true, when it imports the modules it imported in the previous graph, and no other
		 */
		const keepsTargets = (origin) => {
			/** @type {Set<Module>} */
			const targets = new Set();
			for (const current of moduleGraph.getOutgoingConnections(origin)) {
				if (current.module) targets.add(current.module);
			}
			/** @type {Set<Module>} */
			const previousTargets = new Set();
			for (const connection of previousGraph.getOutgoingConnections(origin)) {
				// as `forkConnections` copies them
				if (connection.module !== connection.resolvedModule) continue;
				if (!targets.has(connection.resolvedModule)) return false;
				previousTargets.add(connection.resolvedModule);
			}
			// WHY: an added import may reach a kept module first, which makes the
			// origin its issuer.
			return targets.size === previousTargets.size;
		};
		// WHY: only the modules this build built, or whose imports resolved again,
		// lost connections; a module that a new one imports was reachable already.
		for (const module of compilation.modules) {
			if (
				compilation.builtModules.has(module) &&
				retained.has(module) &&
				!keepsTargets(module)
			) {
				return false;
			}
		}
		for (const module of this._resolvedOrigins) {
			if (!keepsTargets(module)) return false;
		}
		return true;
	}

	/**
	 * Remove modules no longer reachable from the given entry dependencies, unless a fresh build has to replace this one.
	 * @param {Iterable<Dependency>} roots entry dependencies
	 * @returns {string | undefined} why a fresh build has to replace this one, removing nothing
	 */
	_prune(roots) {
		const compilation = this._compilation;
		const { moduleGraph } = compilation;
		/** @type {Set<Module>} */
		const reachable = new Set();
		/** @type {Map<Module, Set<Module>>} what each module's loaders loaded */
		const loaded = new Map();
		for (const dependency of roots) {
			const module = moduleGraph.getModule(dependency);
			if (!module) continue;
			const loadedBy = this._loaderDependencies.get(dependency);
			if (loadedBy !== undefined) {
				const modules = loaded.get(loadedBy);
				if (modules === undefined) loaded.set(loadedBy, new Set([module]));
				else modules.add(module);
			} else {
				reachable.add(module);
				moduleGraph.setIssuer(module, null);
			}
		}
		const reach = () => {
			for (const module of reachable) {
				for (const connection of moduleGraph.getOutgoingConnections(module)) {
					if (connection.module && !reachable.has(connection.module)) {
						reachable.add(connection.module);
						moduleGraph.setIssuer(connection.module, module);
					}
				}
			}
		};
		reach();
		// what a dropped module loaded is dropped with it, so each pass adds only what
		// the modules reached so far loaded, with the loading module as its issuer
		let size;
		do {
			size = reachable.size;
			for (const [loadedBy, modules] of loaded) {
				if (!reachable.has(loadedBy)) continue;
				for (const module of modules) {
					if (reachable.has(module)) continue;
					reachable.add(module);
					moduleGraph.setIssuer(module, loadedBy);
				}
				loaded.delete(loadedBy);
			}
			if (size !== reachable.size) reach();
		} while (size !== reachable.size);
		const { hasDeferred } = compilation._lazyMake;
		/** @type {Module[]} */
		const dropped = [];
		let builtDropped = false;
		let resolvedDropped = false;
		for (const module of compilation.modules) {
			if (reachable.has(module)) continue;
			// WHY: a barrel kept what a dropped module requested, which a fresh
			// build defers when no other importer requests it.
			if (hasDeferred) {
				for (const connection of moduleGraph.getOutgoingConnections(module)) {
					const target = connection.module;
					if (target && reachable.has(target) && defersImports(target)) {
						return "a dropped module requested exports of side-effect-free modules";
					}
				}
			}
			// WHY: resolving the imports of a module this build built recorded their
			// errors and what they read; a fresh build never reaches it, so has none.
			if (
				!builtDropped &&
				compilation.builtModules.has(module) &&
				(compilation._modulesWithUnresolvedDependencies.has(module) ||
					hasOutgoingConnections(moduleGraph, module))
			) {
				builtDropped = true;
			}
			if (this._resolvedOrigins.has(module)) resolvedDropped = true;
			dropped.push(module);
		}
		if (builtDropped) return "a module this build built is no longer imported";
		// as for a built one: resolving its imports again recorded errors and reads
		if (resolvedDropped) {
			return "a module whose imports this build resolved again is no longer imported";
		}
		const queues = [
			compilation.addModuleQueue,
			compilation.buildQueue,
			compilation.rebuildQueue,
			compilation.processDependenciesQueue
		];
		for (const module of dropped) {
			compilation.modules.delete(module);
			this._modulesMap.delete(module.identifier());
			moduleGraph._removeModule(module);
			ModuleGraph.clearModuleGraphForModule(module);
			// a `finishMake` tap adding it again must build it and its dependencies
			for (const queue of queues) {
				if (queue.isDone(module)) queue.invalidate(module);
			}
			module.invalidateBuild();
			module.cleanupForCache();
		}
	}

	/**
	 * Release the previous build, once this one is dropped and won't reuse it.
	 * @returns {void}
	 */
	releasePrevious() {
		this._previousIncremental = undefined;
		this._previousGraph = undefined;
		this._compilation._previousSeal = undefined;
	}

	/**
	 * Has a fresh compilation replace this one, as the reused graph can't give what a fresh build does.
	 * @param {string} reason why, logged by the fresh build
	 * @param {(error?: Error | null) => void=} callback completion callback of `make`
	 * @returns {void}
	 */
	_restart(reason, callback) {
		const { compiler } = this._compilation;
		// the first reason found is the one logged
		if (this.restart) {
			if (callback !== undefined) callback();
			return;
		}
		this.restart = true;
		this.releasePrevious();
		this._fallbackReasonFor = compiler.modifiedFiles;
		this._fallbackReason = reason;
		fallbackReasons.set(compiler, reason);
		if (callback !== undefined) callback();
	}

	/**
	 * Keep only make's modules; seal still runs completely on every build.
	 * @returns {void}
	 */
	capture() {
		if (this.modules !== undefined) return;
		const { modules } = this._compilation;
		const loaded = this._findLoadedModules();
		if (loaded === undefined) {
			this.modules = new Set(modules);
			return;
		}
		/** @type {Set<Module>} */
		const kept = new Set();
		for (const module of modules) {
			// running a module adds its runtime modules
			if (!loaded.has(module) && !module.is("runtime")) kept.add(module);
		}
		this.modules = kept;
		this._leftOutLoaded = true;
		for (const module of loaded) this._dropResolutionProbes(module);
		for (const dependency of this._loaderDependencies.keys()) {
			this._dropResolutionProbes(dependency);
			this.rootDependencies.delete(dependency);
		}
	}

	/**
	 * Find the modules only loaders loaded while building. The next build leaves them out, as a fresh one does until a loader asks for them.
	 * @returns {Set<Module> | undefined} the modules, or `undefined` when no loader loaded any
	 */
	_findLoadedModules() {
		const loaders = this._loaderDependencies;
		if (loaders.size === 0) return;
		const { moduleGraph } = this._compilation;
		/**
		 * @param {Set<Module>} reached modules to walk from, which receives what they reach
		 * @param {Set<Module>=} except modules to stop at
		 * @returns {Set<Module>} the reached modules
		 */
		const walk = (reached, except) => {
			for (const module of reached) {
				for (const { module: target } of moduleGraph.getOutgoingConnections(
					module
				)) {
					if (target && (except === undefined || !except.has(target))) {
						reached.add(target);
					}
				}
			}
			return reached;
		};
		/** @type {Set<Module>} */
		const imported = new Set();
		for (const dependency of this.rootDependencies.keys()) {
			if (loaders.has(dependency)) continue;
			const module = moduleGraph.getModule(dependency);
			if (module) imported.add(module);
		}
		walk(imported);
		/** @type {Set<Module>} */
		const loaded = new Set();
		for (const dependency of loaders.keys()) {
			const module = moduleGraph.getModule(dependency);
			if (module && !imported.has(module)) loaded.add(module);
		}
		return walk(loaded, imported);
	}

	/**
	 * Forget what a module or root dependency the next build leaves out resolved.
	 * @param {Module | Dependency} key origin module, or root dependency
	 * @returns {void}
	 */
	_dropResolutionProbes(key) {
		const list = this.resolutionProbes.get(key);
		if (list === undefined) return;
		this.resolutionProbes.delete(key);
		this.uncacheableOrigins.delete(key);
		const kept = this._keptProbeLists;
		if (kept !== undefined && kept.delete(list)) {
			countProbes(/** @type {ProbedPaths} */ (this._probedPaths), list, -1);
		}
	}

	/**
	 * Mark the captured graph reusable once seal and `afterCompile` succeeded.
	 * @returns {void}
	 */
	completeSeal() {
		this._sealed = true;
	}
}

module.exports = Incremental;
