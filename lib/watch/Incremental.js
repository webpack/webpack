/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Sebastian Beltran @bjohansebas
*/

"use strict";

const ModuleGraph = require("../graph/ModuleGraph");
const asyncLib = require("../util/async");
const { replayOptimizationBailouts } = require("../util/buildDiagnostics");

/** @import Compilation, { DependenciesBlockLike } from "../Compilation.js" */
/** @import { EntryOptions } from "../graph/Entrypoint.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/** @import NormalModuleFactory from "../module/NormalModuleFactory.js" */

// Built-in `make` taps that add no module outside the static entries; any
// other tap may add modules or entries, so it disables graph reuse.
const REUSE_SAFE_MAKE_TAPS = new Set([
	"EntryPlugin",
	"LoaderOptionsCachePlugin",
	"WorkerAndWorkletPlugin"
]);

/** @type {WeakMap<Compiler, string>} */
const fallbackReasons = new WeakMap();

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
		this._hasPrunedModules = false;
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
		/** @type {ReadonlySet<string> | undefined | null} */
		this._fallbackReasonFor = null;
		/** @type {string | undefined} */
		this._fallbackReason = undefined;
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
	 * Copy entry data so a build never changes the previous build's entries.
	 * @param {Compilation["entries"]} entries previous entries
	 * @returns {Compilation["entries"]} entries owned by the new build
	 */
	static copyEntries(entries) {
		/** @type {Compilation["entries"]} */
		const copy = new Map();
		for (const [name, entryData] of entries) {
			copy.set(name, {
				dependencies: [...entryData.dependencies],
				includeDependencies: [...entryData.includeDependencies],
				options: { ...entryData.options }
			});
		}
		return copy;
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
		if (options.optimization.sideEffects !== false) {
			return "optimization.sideEffects is enabled";
		}
		if (options.optimization.concatenateModules !== false) {
			return "optimization.concatenateModules is enabled";
		}
		if (options.module.rules.length > 0) return "module.rules are set";
		if (options.module.unsafeCache === true) {
			return "module.unsafeCache is true";
		}
		if (options.experiments.deferImport) {
			return "experiments.deferImport is enabled";
		}
		if (typeof options.entry === "function") return "entry is a function";
		if (compilation.errors.length > 0) return "the previous build had errors";
		if (compilation.children.length > 0) {
			return "the previous build had child compilations";
		}
		if (this._hasPrunedModules) return "the previous build removed modules";
		if (this.modules === undefined || !this._sealed) {
			return "the previous build did not finish sealing";
		}
		// WHY: a reused graph would rewrite the connections of stats that an
		// async iterator still holds and its consumer has not received yet.
		const unread = compiler.watching && compiler.watching._latestResult;
		if (unread && !unread.done && unread.value.compilation === compilation) {
			return "the previous build's stats are not read yet";
		}
		const { modifiedFiles, removedFiles } = compiler;
		if (modifiedFiles === undefined || removedFiles === undefined) {
			return "the changed files are unknown";
		}
		if (removedFiles.size > 0) return "a file was removed";
		if (modifiedFiles.size !== 1) {
			return `${modifiedFiles.size} files changed, not one`;
		}
		for (const tap of compiler.hooks.make.taps) {
			if (!REUSE_SAFE_MAKE_TAPS.has(tap.name)) {
				return `the "${tap.name}" plugin taps compiler.hooks.make`;
			}
		}
		if (
			compilation.globalEntry.dependencies.length > 0 ||
			compilation.globalEntry.includeDependencies.length > 0
		) {
			return "global entries are used";
		}
		for (const entry of compilation.entries.values()) {
			if (entry.includeDependencies.length > 0) {
				return "entries include dependencies";
			}
		}
		const { requestShortener } = compilation;
		/** @type {Set<string>} */
		const resources = new Set();
		for (const module of this.modules) {
			const name = module.readableIdentifier(requestShortener);
			const sourceTypes = module.getSourceTypes();
			if (sourceTypes.size !== 1 || !sourceTypes.has("javascript")) {
				return `module "${name}" emits more than JavaScript`;
			}
			// An external's `needBuild` reads no file, so keeping it is safe.
			if (module.is("external")) continue;
			if (!module.is("normal")) {
				return `module "${name}" is not a normal or external module`;
			}
			if (module.loaders.length > 0) return `module "${name}" uses loaders`;
			if (!module.buildInfo || !module.buildInfo.cacheable) {
				return `module "${name}" is not cacheable`;
			}
			const resolveData = module.resourceResolveData;
			if (
				resolveData &&
				resolveData.descriptionFilePath &&
				modifiedFiles.has(resolveData.descriptionFilePath)
			) {
				return `the description file of module "${name}" changed`;
			}
			const resource = module.nameForCondition();
			if (resource) resources.add(resource);
		}
		for (const file of modifiedFiles) {
			if (!resources.has(file)) {
				return `"${requestShortener.shorten(file)}" is not a module resource`;
			}
		}
		return undefined;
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
		if (!previous) {
			const reason = fallbackReasons.get(compiler);
			fallbackReasons.delete(compiler);
			if (reason !== undefined) {
				logger.log(`Rebuilding the module graph: ${reason}`);
			}
			return compiler.hooks.make.callAsync(compilation, callback);
		}
		logger.log("Reusing the module graph");
		const { moduleGraph, modules } = compilation;
		moduleGraph.unfreeze();
		for (const module of previous.modules) {
			if (!modules.has(module)) moduleGraph._removeModule(module);
		}
		moduleGraph.removeAllModuleAttributes();
		// Preserve resolution probes for modules whose factories are skipped.
		compilation.fileDependencies.addAll([...previous.fileDependencies]);
		compilation.contextDependencies.addAll([...previous.contextDependencies]);
		compilation.missingDependencies.addAll([...previous.missingDependencies]);
		/** @type {Set<string>} */
		const types = new Set();
		for (const module of modules) {
			if (module.is("normal")) types.add(module.type);
			moduleGraph.getOptimizationBailout(module).length = 0;
			const exportsInfo = moduleGraph.getExportsInfo(module);
			exportsInfo._resetProvidedExports();
			exportsInfo._resetUsedExports();
			// Seal and code generation write all module meta; drop every key.
			const meta = moduleGraph.getMetaIfExisting(module);
			if (meta) {
				for (const key of Object.keys(meta)) {
					delete meta[/** @type {keyof typeof meta} */ (key)];
				}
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
				// WHY: `make` taps set state that `needBuild` and builds read
				// (`valueCacheVersions`, restored loader options), as they do
				// before any build completes in a fresh compilation.
				compiler.hooks.make.callAsync(compilation, (error) => {
					if (error) return callback(error);
					/** @type {Map<Module, DependenciesBlockLike>} */
					const changed = new Map();
					asyncLib.eachLimit(
						[...modules],
						1,
						(module, done) => {
							if (compilation.builtModules.has(module)) return done();
							module.needBuild(
								{
									compilation,
									fileSystemInfo: compilation.fileSystemInfo,
									valueCacheVersions: compilation.valueCacheVersions
								},
								(error, needed) => {
									if (error) return done(error);
									if (needed) {
										changed.set(module, {
											dependencies: [...module.dependencies],
											blocks: [...module.blocks]
										});
									}
									done();
								}
							);
						},
						(error) => {
							if (error) return callback(error);
							this._rebuild(changed, callback);
						}
					);
				});
			}
		);
	}

	/**
	 * Rebuild the changed modules, then drop the connections of their old dependencies.
	 * @param {Map<Module, DependenciesBlockLike>} changed changed modules and their old dependencies and blocks
	 * @param {(error?: Error | null) => void} callback completion callback
	 * @returns {void}
	 */
	_rebuild(changed, callback) {
		const compilation = this._compilation;
		const { moduleGraph, modules } = compilation;
		asyncLib.eachLimit(
			[...changed.keys()],
			1,
			(module, done) => {
				// WHY: a rebuild can reach a changed module through a dependency and
				// build it without `rebuildModule`'s cleanup of old connections; it
				// gets that cleanup below instead.
				if (compilation.builtModules.has(module)) return done();
				changed.delete(module);
				compilation.rebuildModule(module, done);
			},
			(error) => {
				if (error) return callback(error);
				for (const [module, oldBlock] of changed) {
					compilation.removeReasonsOfDependencyBlock(module, oldBlock);
				}
				// WHY: entry consumers must see the rebuilt entry module, as
				// `succeedEntry` follows the entry's build in a fresh graph.
				for (const { entry, options, module } of this.retainedEntries) {
					compilation.hooks.succeedEntry.call(entry, options, module);
				}
				this.retainedEntries.length = 0;
				this._prune();
				for (const module of modules) {
					if (!compilation.buildQueue.isDone(module)) {
						replayOptimizationBailouts(moduleGraph, module);
						compilation.hooks.stillValidModule.call(module);
					}
				}
				callback();
			}
		);
	}

	/**
	 * Remove modules no longer reachable from the static entries.
	 * @returns {void}
	 */
	_prune() {
		const compilation = this._compilation;
		const { moduleGraph } = compilation;
		/** @type {Set<Module>} */
		const reachable = new Set();
		for (const entry of compilation.entries.values()) {
			for (const dependency of entry.dependencies) {
				const module = moduleGraph.getModule(dependency);
				if (module) {
					reachable.add(module);
					moduleGraph.setIssuer(module, null);
				}
			}
		}
		for (const module of reachable) {
			for (const connection of moduleGraph.getOutgoingConnections(module)) {
				if (connection.module && !reachable.has(connection.module)) {
					reachable.add(connection.module);
					moduleGraph.setIssuer(connection.module, module);
				}
			}
		}
		for (const module of compilation.modules) {
			if (reachable.has(module)) continue;
			// The next build must drop resolution probes from discarded subtrees.
			this._hasPrunedModules = true;
			compilation.modules.delete(module);
			this._modulesMap.delete(module.identifier());
			moduleGraph._removeModule(module);
			ModuleGraph.clearModuleGraphForModule(module);
			module.invalidateBuild();
			module.cleanupForCache();
		}
	}

	/**
	 * Keep only make's modules; seal still runs completely on every build.
	 * @returns {void}
	 */
	capture() {
		if (this.modules === undefined) {
			this.modules = new Set(this._compilation.modules);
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
