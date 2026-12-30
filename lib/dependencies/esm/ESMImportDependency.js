/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const {
	getAsyncCycle,
	getAsyncCyclePeers
} = require("../../async-modules/AsyncModuleHelpers");
const AwaitDependenciesInitFragment = require("../../async-modules/AwaitDependenciesInitFragment");
const isGeneratorLowered = require("../../async-modules/isGeneratorLowered");
const ESMLinkingError = require("../../errors/ESMLinkingError");
const Dependency = require("../../graph/Dependency");
const isDependencyKind = require("../../graph/isDependencyKind");
const { JSON_MODULE_TYPE } = require("../../module/ModuleTypeConstants");
const LazyMake = require("../../optimize/LazyMake");
const ConditionalInitFragment = require("../../template/ConditionalInitFragment");
const InitFragment = require("../../template/InitFragment");
const Template = require("../../template/Template");
const memoize = require("../../util/memoize");
const {
	filterRuntime,
	forEachRuntime,
	mergeRuntime,
	runtimeConditionToString
} = require("../../util/runtime");
const { ImportPhase, ImportPhaseUtils } = require("../core/ImportPhase");
const ModuleDependency = require("../core/ModuleDependency");

const getLinkedBindings = memoize(() => require("../../esm/linkedBindings"));

/** @import { ReplaceSource } from "webpack-sources" */
/**
 * @import {
 * 	JavascriptParserOptions
 * } from "../../../declarations/WebpackOptions.js"
 */
/** @import { ReferencedExports, DependencyKinds, LazyRole, UpdateHashContext } from "../../graph/Dependency.js" */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import ExportsInfo from "../../graph/ExportsInfo.js" */
/** @import Module, { BuildMeta } from "../../module/Module.js" */
/** @import { JavascriptModuleBuildMeta } from "../../javascript/JavascriptModule.js" */
/** @import ChunkGraph from "../../graph/ChunkGraph.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @import { ImportAttributes } from "../../javascript/JavascriptParser.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../../serialization/ObjectMiddleware.js"
 */
/** @import Hash from "../../util/Hash.js" */
/** @import { RuntimeCondition, RuntimeSpec } from "../../util/runtime.js" */
/** @import { ComplexSerializableType } from "../../serialization/types.js" */

/** @typedef {0 | 1 | 2 | 3} ExportPresenceMode */

const ExportPresenceModes = {
	NONE: /** @type {ExportPresenceMode} */ (0),
	WARN: /** @type {ExportPresenceMode} */ (1),
	AUTO: /** @type {ExportPresenceMode} */ (2),
	ERROR: /** @type {ExportPresenceMode} */ (3),
	/**
	 * Returns result.
	 * @param {string | false} str param
	 * @returns {ExportPresenceMode} result
	 */
	fromUserOption(str) {
		switch (str) {
			case "error":
				return ExportPresenceModes.ERROR;
			case "warn":
				return ExportPresenceModes.WARN;
			case "auto":
				return ExportPresenceModes.AUTO;
			case false:
				return ExportPresenceModes.NONE;
			default:
				throw new Error(`Invalid export presence value ${str}`);
		}
	},
	/**
	 * Resolve export presence mode from parser options with a specific key and shared fallbacks.
	 * @param {string | false | undefined} specificValue the type-specific option value (e.g. importExportsPresence or reexportExportsPresence)
	 * @param {JavascriptParserOptions} options parser options
	 * @returns {ExportPresenceMode} resolved mode
	 */
	resolveFromOptions(specificValue, options) {
		if (specificValue !== undefined) {
			return ExportPresenceModes.fromUserOption(specificValue);
		}
		if (options.exportsPresence !== undefined) {
			return ExportPresenceModes.fromUserOption(options.exportsPresence);
		}
		return options.strictExportPresence
			? ExportPresenceModes.ERROR
			: ExportPresenceModes.AUTO;
	}
};

/**
 * Get the non-optional leading part of a member chain.
 * @param {string[]} members members
 * @param {boolean[]} membersOptionals optionality for each member
 * @returns {string[]} the non-optional prefix
 */
const getNonOptionalPart = (members, membersOptionals) => {
	let i = 0;
	while (i < members.length && membersOptionals[i] === false) i++;
	return i !== members.length ? members.slice(0, i) : members;
};

/** @typedef {string[]} Ids */

/**
 * Export names a lazy barrel still defers, so they are missing from its provided
 * exports without being absent from the module. Follows built star re-exports into nested barrels.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {string} id the requested export name
 * @param {Set<Module>=} visited modules already searched, against star re-export cycles
 * @returns {Set<string> | true | undefined} deferred names, true when a deferred star re-export may provide `id`, undefined when none
 */
const getDeferredExports = (moduleGraph, module, id, visited) => {
	const factoryMeta = module.factoryMeta;
	if (factoryMeta === undefined || !factoryMeta.sideEffectFree) return;
	/** @type {Set<string> | undefined} */
	let names;
	for (const dep of module.dependencies) {
		const role = dep.lazyRole;
		if (!LazyMake.isLazy(moduleGraph, dep)) {
			if (role !== Dependency.LAZY_STAR_REEXPORT) continue;
			const target = moduleGraph.getModule(dep);
			if (target === null) continue;
			if (visited === undefined) visited = new Set([module]);
			if (visited.has(target)) continue;
			visited.add(target);
			const nested = getDeferredExports(moduleGraph, target, id, visited);
			if (nested === true) return true;
			if (nested === undefined) continue;
			if (names === undefined) names = new Set();
			// `export *` never re-exports a default
			for (const name of nested) if (name !== "default") names.add(name);
			continue;
		}
		if (role === Dependency.LAZY_STAR_REEXPORT) {
			if (id !== "default") return true;
			continue;
		}
		if (role !== Dependency.LAZY_NAMED_REEXPORT) continue;
		if (names === undefined) names = new Set();
		names.add(/** @type {string} */ (dep.lazyName));
	}
	return names;
};

/**
 * Whether a module provides a name, or its `export *` sources lead to one that
 * does without entering a visited module, as a cycle contributes nothing.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module to search
 * @param {string} name the export name
 * @param {Set<Module>} visited modules already searched, extended by this call
 * @returns {boolean} true when the module contributes the name
 */
const contributesExport = (moduleGraph, module, name, visited) => {
	if (moduleGraph.isExportProvided(module, name) === true) return true;
	visited.add(module);
	for (const dep of module.dependencies) {
		if (dep.lazyRole !== Dependency.LAZY_STAR_REEXPORT) continue;
		const source = moduleGraph.getModule(dep);
		if (
			source &&
			!visited.has(source) &&
			contributesExport(moduleGraph, source, name, visited)
		) {
			return true;
		}
	}
	return false;
};

/**
 * Describes the `export *` sources that conflict on a name. A lone source only
 * passes the conflict on, so it is followed to the module that has it.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module the name is ambiguous in
 * @param {string} name the ambiguous name
 * @returns {string} quoted requests in source order, with the module they are in when it is not `module`
 */
const describeConflictingStars = (moduleGraph, module, name) => {
	let location = "";
	/** @type {Set<Module>} */
	const visited = new Set();
	for (;;) {
		visited.add(module);
		/** @type {string[]} */
		const requests = [];
		/** @type {Module | undefined} */
		let lastSource;
		for (const dep of module.dependencies) {
			if (dep.lazyRole !== Dependency.LAZY_STAR_REEXPORT) continue;
			const source = moduleGraph.getModule(dep);
			if (
				!source ||
				visited.has(source) ||
				!contributesExport(moduleGraph, source, name, new Set(visited))
			) {
				continue;
			}
			lastSource = source;
			requests.push(`'${/** @type {ModuleDependency} */ (dep).request}'`);
		}
		if (requests.length !== 1 || lastSource === undefined) {
			return `${requests.join(", ")}${location}`;
		}
		location = ` in ${requests[0]}`;
		module = lastSource;
	}
};

class ESMImportDependency extends ModuleDependency {
	/**
	 * Creates an instance of ESMImportDependency.
	 * @param {string} request request string
	 * @param {number} sourceOrder source order
	 * @param {ImportPhaseType=} phase import phase
	 * @param {ImportAttributes=} attributes import attributes
	 */
	constructor(
		request,
		sourceOrder,
		phase = ImportPhase.Evaluation,
		attributes = undefined
	) {
		super(request, sourceOrder);
		/** @type {ImportPhaseType} */
		this.phase = phase;
		/** @type {ImportAttributes | undefined} */
		this.attributes = attributes;
	}

	get category() {
		return "esm";
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// neither a deferred nor a missing target has a connection, yet only a
		// missing one renders a throw
		if (LazyMake.isLazy(context.chunkGraph.moduleGraph, this)) {
			hash.update("lazy");
		}
		const { runtimeTemplate } = context;
		if (runtimeTemplate !== undefined && runtimeTemplate._crossChunkImports) {
			getLinkedBindings().updateLinkedHash(
				hash,
				context.chunkGraph,
				context.chunkGraph.moduleGraph.getModule(this)
			);
		}
		// the template awaits these too, so a new member must regenerate the importer
		const peers = getWaitedCyclePeers(
			context.chunkGraph.moduleGraph,
			context.chunkGraph,
			this,
			context.runtime
		);
		if (peers !== null) {
			const { chunkGraph } = context;
			let guarded = false;
			for (const { peer, condition } of peers) {
				hash.update(
					`cycle${chunkGraph.getModuleId(peer)}:${runtimeConditionToString(condition)}|`
				);
				if (typeof condition !== "boolean") guarded = true;
			}
			// a guard compares runtime ids, those it excludes too, and an id can
			// change while its runtime keeps the same name
			if (guarded) {
				forEachRuntime(context.runtime, (r) => {
					hash.update(`:${chunkGraph.getRuntimeId(/** @type {string} */ (r))}`);
				});
			}
		}
	}

	/**
	 * Returns how this dependency may be deferred when its parent module is side-effect-free (lazy barrel optimization).
	 * @returns {LazyRole | null} lazy classification, null when it must be processed eagerly
	 */
	get lazyRole() {
		return Dependency.LAZY_IMPORT_DECLARATION;
	}

	/**
	 * Returns true if this dependency can be concatenated
	 * @param {boolean} concatenateCommonJsModules whether optimization.concatenateModules.commonjs is enabled
	 * @param {Module | null=} module the module this dependency resolved to
	 * @returns {boolean} true if this dependency can be concatenated
	 */
	canConcatenate(concatenateCommonJsModules, module) {
		return true;
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		let str = super.getResourceIdentifier();
		// We specifically use this check to avoid writing the default (`evaluation` or `0`) value and save memory
		if (this.phase) {
			str += `|phase${ImportPhaseUtils.stringify(this.phase)}`;
		}
		if (this.attributes) {
			str += `|attributes${JSON.stringify(this.attributes)}`;
		}
		return str;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		return Dependency.NO_EXPORTS_REFERENCED;
	}

	/**
	 * Returns name of the variable for the import.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {string} name of the variable for the import
	 */
	getImportVar(moduleGraph) {
		const module = /** @type {Module} */ (moduleGraph.getParentModule(this));
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(this));
		const meta = moduleGraph.getMeta(module);

		// An async external is a promise webpack awaits, not a module record with
		// an evaluating state, so deferring its namespace would never throw.
		const isDeferred =
			ImportPhaseUtils.isDefer(this.phase) &&
			!(
				/** @type {BuildMeta} */ (importedModule.buildMeta).async &&
				importedModule.is("external")
			);

		const metaKey = isDeferred ? "deferredImportVarMap" : "importVarMap";
		let importVarMap = meta[metaKey];
		if (!importVarMap) {
			meta[metaKey] = importVarMap =
				/** @type {Map<Module, string>} */
				(new Map());
		}

		let importVar = importVarMap.get(importedModule);
		if (importVar) return importVar;
		importVar = `${Template.toIdentifier(this.userRequest)}__WEBPACK_${
			isDeferred ? "DEFERRED_" : ""
		}IMPORTED_MODULE_${importVarMap.size}__`;
		importVarMap.set(importedModule, importVar);
		return importVar;
	}

	/**
	 * Gets module exports.
	 * @param {DependencyTemplateContext} context the template context
	 * @returns {string} the expression
	 */
	getModuleExports({
		runtimeTemplate,
		moduleGraph,
		chunkGraph,
		runtimeRequirements
	}) {
		return runtimeTemplate.moduleExports({
			module: moduleGraph.getModule(this),
			chunkGraph,
			request: this.request,
			runtimeRequirements
		});
	}

	/**
	 * Gets import statement.
	 * @param {boolean} update create new variables or update existing one
	 * @param {DependencyTemplateContext} templateContext the template context
	 * @returns {[string, string]} the import statement and the compat statement
	 */
	getImportStatement(
		update,
		{
			runtimeTemplate,
			module,
			moduleGraph,
			chunkGraph,
			runtimeRequirements,
			chunkInitFragments
		}
	) {
		return runtimeTemplate.importStatement({
			update,
			module: /** @type {Module} */ (moduleGraph.getModule(this)),
			moduleGraph,
			chunkGraph,
			importVar: this.getImportVar(moduleGraph),
			request: this.request,
			originModule: module,
			runtimeRequirements,
			dependency: this,
			chunkInitFragments
		});
	}

	/**
	 * Gets linking errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {Ids} ids imported ids
	 * @param {string} additionalMessage extra info included in the error message
	 * @returns {WebpackError[] | undefined} errors
	 */
	getLinkingErrors(moduleGraph, ids, additionalMessage) {
		// Source phase imports don't have exports to check
		if (ImportPhaseUtils.isSource(this.phase)) {
			return;
		}

		const importedModule = moduleGraph.getModule(this);
		// ignore errors for missing or failed modules
		if (!importedModule || importedModule.getNumberOfErrors() > 0) {
			return;
		}

		const parentModule =
			/** @type {Module} */
			(moduleGraph.getParentModule(this));
		const exportsType = importedModule.getExportsType(
			moduleGraph,
			/** @type {JavascriptModuleBuildMeta} */ (parentModule.buildMeta)
				.strictHarmonyModule
		);
		if (exportsType === "namespace" || exportsType === "default-with-named") {
			if (ids.length === 0) {
				return;
			}

			if (
				(exportsType !== "default-with-named" || ids[0] !== "default") &&
				moduleGraph.isExportProvided(importedModule, ids) === false
			) {
				const deferredExports = getDeferredExports(
					moduleGraph,
					importedModule,
					ids[0]
				);

				if (
					deferredExports !== true &&
					(deferredExports === undefined || !deferredExports.has(ids[0]))
				) {
					// We are sure that it's not provided

					// Try to provide detailed info in the error message
					let pos = 0;
					let exportsInfo = moduleGraph.getExportsInfo(importedModule);
					// the module whose namespace `exportsInfo` describes, when it is one
					/** @type {Module | undefined} */
					let namespaceModule = importedModule;
					while (pos < ids.length && exportsInfo) {
						const id = ids[pos++];
						const exportInfo = exportsInfo.getReadOnlyExportInfo(id);
						if (exportInfo.provided === false) {
							// We are sure that it's not provided
							let providedExports = exportsInfo.getProvidedExports();
							// only the first level names the imported module itself
							if (
								pos === 1 &&
								deferredExports !== undefined &&
								Array.isArray(providedExports)
							) {
								providedExports = [...providedExports, ...deferredExports];
							}
							const { ambiguousExports } = exportsInfo;
							const moreInfo =
								namespaceModule !== undefined &&
								ambiguousExports !== undefined &&
								ambiguousExports.has(id)
									? ` (conflicting star exports from ${describeConflictingStars(
											moduleGraph,
											namespaceModule,
											id
										)})`
									: !Array.isArray(providedExports)
										? " (possible exports unknown)"
										: providedExports.length === 0
											? " (module has no exports)"
											: ` (possible exports: ${providedExports.join(", ")})`;
							return [
								new ESMLinkingError(
									`export ${ids
										.slice(0, pos)
										.map((id) => `'${id}'`)
										.join(".")} ${additionalMessage} was not found in '${
										this.userRequest
									}'${moreInfo}`
								)
							];
						}
						const target = exportInfo.getTarget(moduleGraph);
						// require() returns the JSON value. Its keys are ordinary properties.
						if (
							target &&
							target.module.type === JSON_MODULE_TYPE &&
							target.connection.dependency &&
							isDependencyKind(
								target.connection.dependency,
								"commonjs-export-require"
							)
						) {
							return;
						}
						namespaceModule =
							target && !target.export ? target.module : undefined;
						exportsInfo =
							/** @type {ExportsInfo} */
							(exportInfo.getNestedExportsInfo());
					}

					// General error message
					return [
						new ESMLinkingError(
							`export ${ids
								.map((id) => `'${id}'`)
								.join(".")} ${additionalMessage} was not found in '${
								this.userRequest
							}'`
						)
					];
				}
			}
		}
		switch (exportsType) {
			case "default-only":
				// It's has only a default export
				if (ids.length > 0 && ids[0] !== "default") {
					// In strict harmony modules we only support the default export
					return [
						new ESMLinkingError(
							`Can't import the named export ${ids
								.map((id) => `'${id}'`)
								.join(
									"."
								)} ${additionalMessage} from default-exporting module (only default export is available)`
						)
					];
				}
				break;
			case "default-with-named":
				// It has a default export and named properties redirect
				// In some cases we still want to warn here
				if (
					ids.length > 0 &&
					ids[0] !== "default" &&
					/** @type {BuildMeta} */
					(importedModule.buildMeta).defaultObject === "redirect-warn"
				) {
					// For these modules only the default export is supported
					return [
						new ESMLinkingError(
							`Should not import the named export ${ids
								.map((id) => `'${id}'`)
								.join(
									"."
								)} ${additionalMessage} from default-exporting module (only default export is available soon)`
						)
					];
				}
				break;
		}
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		const { write } = context;
		write(this.attributes);
		write(this.phase);
		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// This class reads its fields before its base class does.
		const c0 =
			/** @type {ObjectDeserializerContext<[ESMImportDependency["attributes"], ESMImportDependency["phase"], ...ComplexSerializableType[]]>} */
			(context);
		this.attributes = c0.read();
		const c1 = c0.rest;
		this.phase = c1.read();
		const c2 = c1.rest;
		super.deserialize(c2);
	}
}

/** @type {WeakMap<Module, WeakMap<Module, RuntimeSpec | boolean>>} */
const importEmittedMap = new WeakMap();

/** @typedef {{ peer: Module, condition: RuntimeCondition }} WaitedCyclePeer */

/**
 * Gets the async import cycle members an import has to wait for besides its target.
 * Waiting for them all makes an importer outside the cycle wait for the whole cycle, as the spec does.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {ChunkGraph} chunkGraph chunk graph
 * @param {ESMImportDependency} dep the import
 * @param {RuntimeSpec} runtime the runtimes the importer is generated for
 * @returns {WaitedCyclePeer[] | null} each member with the runtimes it is waited in, sorted by module id
 */
const getWaitedCyclePeers = (moduleGraph, chunkGraph, dep, runtime) => {
	if (!ImportPhaseUtils.isEvaluation(dep.phase)) return null;
	const importer = /** @type {Module} */ (moduleGraph.getParentModule(dep));
	// an active import of an async module makes its importer async, and this
	// check skips the slower connection lookup in every module without one
	if (!moduleGraph.isAsync(importer)) return null;
	const connection = moduleGraph.getConnection(dep);
	if (connection === undefined) return null;
	const referencedModule = connection.module;
	if (!moduleGraph.isAsync(referencedModule)) return null;
	const cycle = getAsyncCycle(moduleGraph, importer, referencedModule);
	if (cycle === null) return null;
	// where the import itself is inactive, its target and cycle are not loaded
	/** @type {WaitedCyclePeer[]} */
	let result;
	if (typeof runtime !== "object") {
		if (!connection.isTargetActive(runtime)) return null;
		const peers = getAsyncCyclePeers(
			moduleGraph,
			importer,
			referencedModule,
			cycle,
			runtime
		);
		if (peers === null) return null;
		result = Array.from(peers, (peer) => ({ peer, condition: true }));
	} else {
		// A chunk shared by several runtimes renders once, so each member is
		// required only in the runtimes that load it with the cycle.
		/** @type {Map<string, Set<Module>>} */
		const peersByRuntime = new Map();
		/** @type {Set<Module>} */
		const allPeers = new Set();
		for (const r of runtime) {
			if (!connection.isTargetActive(r)) continue;
			const peers = getAsyncCyclePeers(
				moduleGraph,
				importer,
				referencedModule,
				cycle,
				r
			);
			if (peers === null) continue;
			peersByRuntime.set(r, peers);
			for (const peer of peers) allPeers.add(peer);
		}
		if (allPeers.size === 0) return null;
		result = Array.from(allPeers, (peer) => ({
			peer,
			condition: filterRuntime(runtime, (r) => {
				const peers = peersByRuntime.get(/** @type {string} */ (r));
				return peers !== undefined && peers.has(peer);
			})
		}));
	}
	return result.sort(({ peer: a }, { peer: b }) => {
		const idA = `${chunkGraph.getModuleId(a)}`;
		const idB = `${chunkGraph.getModuleId(b)}`;
		// module ids are unique, so no two peers compare equal
		return idA < idB ? -1 : 1;
	});
};

/**
 * Requires the async import cycle members an import has to wait for besides its target.
 * @param {ESMImportDependency} dep the import
 * @param {DependencyTemplateContext} templateContext the context object
 * @returns {Set<string> | undefined} the require expressions, or undefined when there are none
 */
const getCyclePeerRequires = (dep, templateContext) => {
	const { moduleGraph, chunkGraph, runtimeTemplate, runtime } = templateContext;
	const peers = getWaitedCyclePeers(moduleGraph, chunkGraph, dep, runtime);
	if (peers === null) return;
	const { runtimeRequirements } = templateContext;
	return new Set(
		peers.map(({ peer, condition }) => {
			const expression = runtimeTemplate.moduleRaw({
				module: peer,
				chunkGraph,
				request: peer.readableIdentifier(runtimeTemplate.requestShortener),
				runtimeRequirements
			});
			if (condition === true) return expression;
			return `${runtimeTemplate.runtimeConditionExpression({
				chunkGraph,
				runtimeCondition: condition,
				runtime,
				runtimeRequirements
			})} && ${expression}`;
		})
	);
};

ESMImportDependency.Template = class ESMImportDependencyTemplate extends (
	ModuleDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const dep = /** @type {ESMImportDependency} */ (dependency);
		const { module, chunkGraph, moduleGraph, runtime } = templateContext;

		const connection = moduleGraph.getConnection(dep);
		// deferred by lazy barrel: never resolved, must not render a missing module
		if (connection === undefined && LazyMake.isLazy(moduleGraph, dep)) {
			return;
		}
		if (connection && !connection.isTargetActive(runtime)) return;

		const referencedModule = connection && connection.module;

		if (
			connection &&
			connection.weak &&
			referencedModule &&
			chunkGraph.getModuleId(referencedModule) === null
		) {
			// in weak references, module might not be in any chunk
			// but that's ok, we don't need that logic in this case
			return;
		}

		const moduleKey = referencedModule
			? referencedModule.identifier()
			: dep.request;
		const key = `${
			ImportPhaseUtils.isDefer(dep.phase)
				? "deferred "
				: ImportPhaseUtils.isSource(dep.phase)
					? "source "
					: ""
		}harmony import ${moduleKey}`;

		const runtimeCondition = dep.weak
			? false
			: connection
				? filterRuntime(runtime, (r) => connection.isTargetActive(r))
				: true;

		if (module && referencedModule) {
			let emittedModules = importEmittedMap.get(module);
			if (emittedModules === undefined) {
				emittedModules = new WeakMap();
				importEmittedMap.set(module, emittedModules);
			}
			let mergedRuntimeCondition = runtimeCondition;
			const oldRuntimeCondition = emittedModules.get(referencedModule) || false;
			if (oldRuntimeCondition !== false && mergedRuntimeCondition !== true) {
				if (mergedRuntimeCondition === false || oldRuntimeCondition === true) {
					mergedRuntimeCondition = oldRuntimeCondition;
				} else {
					mergedRuntimeCondition = mergeRuntime(
						oldRuntimeCondition,
						mergedRuntimeCondition
					);
				}
			}
			emittedModules.set(referencedModule, mergedRuntimeCondition);
		}

		const importStatement = dep.getImportStatement(false, templateContext);
		// A module deferring itself is already evaluating: awaiting it would probe
		// the deferred namespace and force the evaluation it must not trigger.
		const isSelfDeferred =
			ImportPhaseUtils.isDefer(dep.phase) && referencedModule === module;
		if (
			referencedModule &&
			!isSelfDeferred &&
			templateContext.moduleGraph.isAsync(referencedModule)
		) {
			templateContext.initFragments.push(
				new ConditionalInitFragment(
					importStatement[0],
					InitFragment.STAGE_ESM_IMPORTS,
					/** @type {number} */ (dep.sourceOrder),
					key,
					runtimeCondition
				)
			);
			const importVar = dep.getImportVar(templateContext.moduleGraph);
			// When the consuming module is emitted as a generator (target without
			// `async`/`await`), the dependency `await` must become `yield`.
			const generatorLowered = isGeneratorLowered(
				module,
				moduleGraph,
				templateContext.runtimeTemplate
			);
			templateContext.initFragments.push(
				new AwaitDependenciesInitFragment(
					new Map([[importVar, importVar]]),
					generatorLowered,
					getCyclePeerRequires(dep, templateContext)
				)
			);
			templateContext.initFragments.push(
				new ConditionalInitFragment(
					importStatement[1],
					InitFragment.STAGE_ASYNC_ESM_IMPORTS,
					/** @type {number} */ (dep.sourceOrder),
					`${key} compat`,
					runtimeCondition
				)
			);
		} else {
			templateContext.initFragments.push(
				new ConditionalInitFragment(
					importStatement[0] + importStatement[1],
					InitFragment.STAGE_ESM_IMPORTS,
					/** @type {number} */ (dep.sourceOrder),
					key,
					runtimeCondition
				)
			);
		}
	}

	/**
	 * Evaluates an in-scope module that renders behind the lazy wrapper at this
	 * import's slot, as an ES module import would, rather than on the first read of one of its bindings.
	 * @param {ESMImportDependency} dep the import
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @param {Module} module the imported module, inside the concatenation
	 * @returns {void}
	 */
	_applyWrappedImport(dep, templateContext, module) {
		const { moduleGraph, concatenationScope, runtime, initFragments } =
			templateContext;
		if (
			!concatenationScope ||
			!concatenationScope.isModuleWrapped(module) ||
			ImportPhaseUtils.isDefer(dep.phase)
		) {
			return;
		}
		const connection = moduleGraph.getConnection(dep);
		if (!connection || !connection.isTargetActive(runtime)) return;
		// A hoisted body cannot be deferred, so its imports evaluate in their own
		// slots; calling from here would run them after everything hoisted in
		// between. Eagerness stops at one level, generation order allowing no more.
		if (concatenationScope.isWrapped()) {
			initFragments.push(
				new InitFragment(
					`${concatenationScope.createModuleReference(module, {
						moduleExportsAccess: true,
						asiSafe: true
					})};\n`,
					InitFragment.STAGE_ESM_IMPORTS,
					/** @type {number} */ (dep.sourceOrder),
					`cjs eager init ${module.identifier()}`
				)
			);
		} else {
			concatenationScope.registerEagerModule(module);
		}
	}

	/**
	 * Records what a binding the import declares reads in the generated code, so
	 * a source map's `scopes` field can name it. Only called while
	 * `dependencyTemplates.importBindingScopes` asks for it.
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @param {string} name the binding's name in the source
	 * @param {string} value the expression it reads
	 * @returns {void}
	 */
	_recordImportBinding(templateContext, name, value) {
		const data =
			/** @type {NonNullable<DependencyTemplateContext["getData"]>} */
			(templateContext.getData)();
		/** @type {Map<string, string> | undefined} */
		let bindings = data.get("importBindings");
		if (bindings === undefined) {
			bindings = new Map();
			data.set("importBindings", bindings);
		}
		bindings.set(name, value);
	}

	/**
	 * Gets import emitted runtime.
	 * @param {Module} module the module
	 * @param {Module} referencedModule the referenced module
	 * @returns {RuntimeSpec | boolean} runtimeCondition in which this import has been emitted
	 */
	static getImportEmittedRuntime(module, referencedModule) {
		const emittedModules = importEmittedMap.get(module);
		if (emittedModules === undefined) return false;
		return emittedModules.get(referencedModule) || false;
	}
};

ESMImportDependency.ExportPresenceModes = ExportPresenceModes;
ESMImportDependency.getNonOptionalPart = getNonOptionalPart;

/** @type {Set<keyof DependencyKinds>} */
ESMImportDependency.KINDS = new Set([...ModuleDependency.KINDS, "esm-import"]);

module.exports = ESMImportDependency;
