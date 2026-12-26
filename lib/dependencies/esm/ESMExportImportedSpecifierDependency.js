/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ESMLinkingError = require("../../errors/ESMLinkingError");
const Dependency = require("../../graph/Dependency");
const { UsageState } = require("../../graph/ExportsInfo");
const {
	isExportInlined,
	isInlineEnabled,
	isInlineExportsEnabled,
	isInlinedUsedName
} = require("../../optimize/InlineExports");
const LazyMake = require("../../optimize/LazyMake");
const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const ConditionalInitFragment = require("../../template/ConditionalInitFragment");
const InitFragment = require("../../template/InitFragment");
const Template = require("../../template/Template");
const { countIterable } = require("../../util/IterableHelpers");
const { combine, first } = require("../../util/SetHelpers");
const makeSerializable = require("../../util/makeSerializable");
const memoize = require("../../util/memoize");
const {
	defineOwnProtoProperty,
	propertyAccess,
	propertyName
} = require("../../util/property");
const {
	filterRuntime,
	getRuntimeKey,
	keyToRuntime
} = require("../../util/runtime");
const { ImportPhaseUtils } = require("../core/ImportPhase");
const processExportInfo = require("../helpers/processExportInfo");
const ESMExportInitFragment = require("./ESMExportInitFragment");
const ESMImportDependency = require("./ESMImportDependency");

const { ExportBindingType } = ESMExportInitFragment;

const getDeferredRuntime = memoize(() =>
	require("../../runtime/MakeDeferredNamespaceObjectRuntime")
);

const getLinkedBindings = memoize(() => require("../../esm/linkedBindings"));

const getInsertedNames = memoize(() =>
	require("../../javascript/insertedNames")
);
/** @import { ReplaceSource } from "webpack-sources" */
/** @import ChunkGraph from "../../graph/ChunkGraph.js" */
/**
 * @import {
 * 	ExportsSpec,
 * 	GetConditionFn,
 * 	LazyRole,
 * 	RawReferencedExports,
 * 	ReferencedExports,
 * 	TRANSITIVE,
 * 	ExportInfoName,
 * 	UpdateHashContext,
 * 	DependencyKinds
 * } from "../../graph/Dependency.js"
 */
/** @import { DependencyTemplateContext } from "../../template/DependencyTemplate.js" */
/** @import ExportsInfo, { UsedName } from "../../graph/ExportsInfo.js" */
/** @typedef {InstanceType<typeof import("../../graph/ExportsInfo.js").ExportInfo>} ExportInfo */
/** @import { GenerateContext } from "../../module/Generator.js" */
/**
 * @import Module, {
 * 	BuildMeta,
 * 	RuntimeRequirements,
 * 	ExportsType
 * } from "../../module/Module.js"
 */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import Hash from "../../util/Hash.js" */
/** @import { InsertedName } from "../../javascript/insertedNames.js" */
/** @import { ChunkRenderContext } from "../../javascript/JavascriptModulesPlugin.js" */
/**
 * @import ModuleGraphConnection, {
 * 	ConnectionState
 * } from "../../graph/ModuleGraphConnection.js"
 */
/** @import RuntimeTemplate from "../../template/RuntimeTemplate.js" */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @import { ImportAttributes } from "../../javascript/JavascriptParser.js" */
/** @typedef {ReadonlyArray<ESMExportImportedSpecifierDependency> | number | null} OtherStarExports */
/** @typedef {[Ids, string | null, Set<string>, OtherStarExports, ExportPresenceMode, ESMStarExportsList | null]} SerializedData */
/** @typedef {GenericObjectDeserializerContext<SerializedData>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<SerializedData>} ObjectSerializerContext */
/** @typedef {GenericObjectDeserializerContext<[ESMExportImportedSpecifierDependency[]]>} StarListDeserializerContext */
/** @typedef {GenericObjectSerializerContext<[ESMExportImportedSpecifierDependency[]]>} StarListSerializerContext */
/** @import { RuntimeSpec } from "../../util/runtime.js" */
/** @import { Ids, ExportPresenceMode } from "./ESMImportDependency.js" */
/** @import { ExportMap } from "./ESMExportInitFragment.js" */
/** @import { ImportPhaseType } from "../core/ImportPhase.js" */
/**
 * @import {
 * 	JavascriptModuleBuildMeta
 * } from "../../javascript/JavascriptModule.js"
 */
/** @import ConcatenationScope from "../../optimize/ConcatenationScope.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../../serialization/ObjectMiddleware.js" */
/** @import { InlinedUsedName } from "../../optimize/InlineExports.js" */

/** @typedef {"missing" | "unused" | "empty-star" | "reexport-dynamic-default" | "reexport-named-default" | "reexport-namespace-object" | "reexport-fake-namespace-object" | "reexport-undefined" | "normal-reexport" | "dynamic-reexport"} ExportModeType */

const { ExportPresenceModes } = ESMImportDependency;

/** @type {symbol} */
const idsSymbol = Symbol("ESMExportImportedSpecifierDependency.ids");

/** @type {WeakMap<ModuleGraph, GetConditionFn>} */
const conditionsByModuleGraph = new WeakMap();

class NormalReexportItem {
	/**
	 * Creates an instance of NormalReexportItem.
	 * @param {string} name export name
	 * @param {Ids} ids reexported ids from other module
	 * @param {ExportInfo} exportInfo export info from other module
	 * @param {boolean} checked true, if it should be checked at runtime if this export exists
	 * @param {boolean} hidden true, if it is hidden behind another active export in the same module
	 */
	constructor(name, ids, exportInfo, checked, hidden) {
		/** @type {string} */
		this.name = name;
		/** @type {Ids} */
		this.ids = ids;
		/** @type {ExportInfo} */
		this.exportInfo = exportInfo;
		/** @type {boolean} */
		this.checked = checked;
		/** @type {boolean} */
		this.hidden = hidden;
	}
}

/** @typedef {Set<string>} ExportModeIgnored */
/** @typedef {Set<string>} ExportModeHidden */

class ExportMode {
	/**
	 * Creates an instance of ExportMode.
	 * @param {ExportModeType} type type of the mode
	 */
	constructor(type) {
		/** @type {ExportModeType} */
		this.type = type;

		// for "normal-reexport":
		/** @type {NormalReexportItem[] | null} */
		this.items = null;

		// for "reexport-named-default" | "reexport-fake-namespace-object" | "reexport-namespace-object"
		/** @type {string | null} */
		this.name = null;
		/** @type {ExportInfo | null} */
		this.partialNamespaceExportInfo = null;

		// for "reexport-undefined": the name resolves through a circular
		// reexport chain rather than being absent from a non-harmony module
		/** @type {boolean} */
		this.circular = false;

		// for "dynamic-reexport":
		/** @type {ExportModeIgnored | null} */
		this.ignored = null;

		// for "dynamic-reexport" | "empty-star":
		/** @type {ExportModeHidden | undefined | null} */
		this.hidden = null;

		// for "missing":
		/** @type {string | null} */
		this.userRequest = null;

		// for "reexport-fake-namespace-object":
		/** @type {number} */
		this.fakeType = 0;
	}
}

/** @typedef {number[]} DependencyIndices */

const RETURNS_TRUE = () => true;

/**
 * Detect a per-name cycle when collecting `export *` contributions from
 * `exportInfo`'s module into `parentModule`. The TC39 `ResolveExport`
 * algorithm tracks a `resolveSet` of `(module, exportName)` pairs and
 * returns null when an entry is revisited - letting the `StarExportEntries`
 * loop fall through to a non-cyclic source. Webpack's static export graph
 * does not run that resolution algorithm, so we approximate it: if the
 * imported module's same-named export ultimately re-exports from
 * `parentModule` under the same name, the star contribution is cyclic and
 * must be skipped. The non-cyclic alternative (a sibling `export *` that
 * provides a real binding) then wins.
 *
 * We walk the target chain one hop at a time using `findTarget` with a
 * "match anything" filter so we can guard against namespace targets
 * (`export * as ns from`, where `target.export` is undefined) and against
 * unrelated cycles in the graph that would otherwise loop forever inside
 * `_findTarget`.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ExportInfo} exportInfo export info on the imported module
 * @param {Module} parentModule the module that contains the star reexport
 * @returns {boolean} true when this export reexports back to the parent module under the same name
 */
const isStarReexportBackToParent = (moduleGraph, exportInfo, parentModule) => {
	// Fast path: probe the first hop directly. The overwhelmingly common case
	// in real builds is a terminal local binding (no `_target`) - `findTarget`
	// returns `undefined` and we exit without allocating a `visited` set.
	const firstTarget = exportInfo.findTarget(moduleGraph, RETURNS_TRUE);
	if (!firstTarget || typeof firstTarget !== "object") return false;
	const name = exportInfo.name;
	if (
		firstTarget.module === parentModule &&
		Array.isArray(firstTarget.export) &&
		firstTarget.export.length === 1 &&
		firstTarget.export[0] === name
	) {
		return true;
	}
	if (!Array.isArray(firstTarget.export) || firstTarget.export.length === 0) {
		return false;
	}
	// Multi-hop chain - allocate visited tracking now. The set protects against
	// unrelated cycles in the graph that would otherwise spin inside
	// `_findTarget` (its `alreadyVisited` is only seeded for the entry node).
	let current = moduleGraph
		.getExportsInfo(firstTarget.module)
		.getReadOnlyExportInfo(firstTarget.export[0]);
	// Allocated lazily: a single-extra-hop chain that terminates (the common
	// `barrel -> leaf local binding` case) returns before `next` is ever
	// computed, so the visited set is pure waste there.
	/** @type {Set<ExportInfo> | undefined} */
	let visited;
	for (;;) {
		const target = current.findTarget(moduleGraph, RETURNS_TRUE);
		if (!target || typeof target !== "object") return false;
		if (
			target.module === parentModule &&
			Array.isArray(target.export) &&
			target.export.length === 1 &&
			target.export[0] === name
		) {
			return true;
		}
		if (!Array.isArray(target.export) || target.export.length === 0) {
			return false;
		}
		const next = moduleGraph
			.getExportsInfo(target.module)
			.getReadOnlyExportInfo(target.export[0]);
		if (visited === undefined) visited = new Set([exportInfo, current]);
		if (visited.has(next)) return false;
		visited.add(next);
		current = next;
	}
};

/**
 * Two `export *` sources are ambiguous for a name when they resolve to
 * different bindings; a diamond re-export of the same binding is not.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {ExportInfo} previous export info of the star source that first provided the name
 * @param {ExportInfo} exportInfo export info of a later star source providing the same name
 * @returns {boolean} true when the two sources provide different bindings
 */
const isAmbiguousWith = (moduleGraph, previous, exportInfo) => {
	const previousBinding = previous.getTerminalBinding(moduleGraph);
	if (!previousBinding) return false;
	const binding = exportInfo.getTerminalBinding(moduleGraph);
	if (!binding) return false;
	return previousBinding !== binding;
};

/**
 * Determine export assignments.
 * @param {ModuleGraph} moduleGraph module graph
 * @param {ESMExportImportedSpecifierDependency[]} dependencies dependencies
 * @param {ESMExportImportedSpecifierDependency=} additionalDependency additional dependency
 * @returns {{ names: ExportInfoName[], positions: Map<ExportInfoName, number>, dependencyIndices: DependencyIndices, conflicting: Set<ExportInfoName> | undefined }} result
 */
const determineExportAssignments = (
	moduleGraph,
	dependencies,
	additionalDependency
) => {
	/** @type {Map<ExportInfoName, number>} */
	const positions = new Map();
	/** @type {DependencyIndices} */
	const dependencyIndices = [];
	/** @type {Map<ExportInfoName, ExportInfo>} */
	const firstProvider = new Map();
	/** @type {Set<ExportInfoName> | undefined} */
	let conflicting;

	if (additionalDependency) {
		dependencies = [...dependencies, additionalDependency];
	}

	const referenceDep = dependencies[0] || additionalDependency;
	const parentModule = referenceDep
		? moduleGraph.getParentModule(referenceDep)
		: null;

	for (const dep of dependencies) {
		const i = dependencyIndices.length;
		dependencyIndices[i] = positions.size;
		const otherImportedModule = moduleGraph.getModule(dep);
		if (otherImportedModule && otherImportedModule !== parentModule) {
			const exportsInfo = moduleGraph.getExportsInfo(otherImportedModule);
			for (const exportInfo of exportsInfo.exports) {
				if (exportInfo.provided !== true || exportInfo.name === "default") {
					continue;
				}
				if (positions.has(exportInfo.name)) {
					const previous =
						/** @type {ExportInfo} */
						(firstProvider.get(exportInfo.name));
					if (
						isAmbiguousWith(moduleGraph, previous, exportInfo) &&
						// A cyclic contribution resolves to nothing, so it never competes
						// with the binding a sibling `export *` provides.
						!(
							parentModule &&
							isStarReexportBackToParent(moduleGraph, exportInfo, parentModule)
						)
					) {
						if (conflicting === undefined) conflicting = new Set();
						conflicting.add(exportInfo.name);
					}
					continue;
				}
				if (
					parentModule &&
					isStarReexportBackToParent(moduleGraph, exportInfo, parentModule)
				) {
					continue;
				}
				positions.set(exportInfo.name, positions.size);
				firstProvider.set(exportInfo.name, exportInfo);
				dependencyIndices[i] = positions.size;
			}
			// A name ambiguous in a source stays ambiguous here (ResolveExport 10.d.ii).
			const { ambiguousExports } = exportsInfo;
			if (ambiguousExports !== undefined) {
				if (conflicting === undefined) conflicting = new Set();
				for (const name of ambiguousExports) conflicting.add(name);
			}
		}
	}
	dependencyIndices.push(positions.size);

	return {
		names: [...positions.keys()],
		positions,
		dependencyIndices,
		conflicting
	};
};

/**
 * Finds dependency for name.
 * @param {object} options options
 * @param {ExportInfoName[]} options.names names
 * @param {DependencyIndices} options.dependencyIndices dependency indices
 * @param {string} name name
 * @param {ReadonlyArray<ESMExportImportedSpecifierDependency>} dependencies dependencies
 * @returns {ESMExportImportedSpecifierDependency | undefined} found dependency or nothing
 */
const findDependencyForName = (
	{ names, dependencyIndices },
	name,
	dependencies
) => {
	const dependenciesIt = dependencies[Symbol.iterator]();
	const dependencyIndicesIt = dependencyIndices[Symbol.iterator]();
	let dependenciesItResult = dependenciesIt.next();
	let dependencyIndicesItResult = dependencyIndicesIt.next();
	if (dependencyIndicesItResult.done) return;
	for (let i = 0; i < names.length; i++) {
		while (i >= dependencyIndicesItResult.value) {
			dependenciesItResult = dependenciesIt.next();
			dependencyIndicesItResult = dependencyIndicesIt.next();
			if (dependencyIndicesItResult.done) return;
		}
		if (names[i] === name) return dependenciesItResult.value;
	}
	return undefined;
};

/**
 * Returns the export mode.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ESMExportImportedSpecifierDependency} dep the dependency
 * @param {string} runtimeKey the runtime key
 * @returns {ExportMode} the export mode
 */
const getMode = (moduleGraph, dep, runtimeKey) => {
	const importedModule = moduleGraph.getModule(dep);

	if (!importedModule) {
		const mode = new ExportMode("missing");

		mode.userRequest = dep.userRequest;

		return mode;
	}

	const name = dep.name;
	const runtime = keyToRuntime(runtimeKey);
	const parentModule = /** @type {Module} */ (moduleGraph.getParentModule(dep));
	const exportsInfo = moduleGraph.getExportsInfo(parentModule);

	if (
		name !== null
			? exportsInfo.getUsed(name, runtime) === UsageState.Unused
			: !exportsInfo.isUsed(runtime)
	) {
		const mode = new ExportMode("unused");

		mode.name = name === null ? "*" : name;

		return mode;
	}

	const importedExportsType = importedModule.getExportsType(
		moduleGraph,
		/** @type {JavascriptModuleBuildMeta} */
		(parentModule.buildMeta).strictHarmonyModule
	);

	const ids = dep.getIds(moduleGraph);

	// Special handling for reexporting the default export
	// from non-namespace modules
	if (name !== null && ids.length > 0 && ids[0] === "default") {
		switch (importedExportsType) {
			case "dynamic": {
				const mode = new ExportMode("reexport-dynamic-default");

				mode.name = name;

				return mode;
			}
			case "default-only":
			case "default-with-named": {
				const exportInfo = exportsInfo.getReadOnlyExportInfo(name);
				const mode = new ExportMode("reexport-named-default");

				mode.name = name;
				mode.partialNamespaceExportInfo = exportInfo;

				return mode;
			}
		}
	}

	// reexporting with a fixed name
	if (name !== null) {
		/** @type {ExportMode} */
		let mode;
		const exportInfo = exportsInfo.getReadOnlyExportInfo(name);

		if (ids.length > 0) {
			// export { name as name }
			switch (importedExportsType) {
				case "default-only":
					mode = new ExportMode("reexport-undefined");
					mode.name = name;
					break;
				default:
					// forwarding to a circular chain would recurse until the stack
					// blows, so the name resolves to undefined like a missing one
					if (exportInfo.hasCircularTarget(moduleGraph)) {
						mode = new ExportMode("reexport-undefined");
						mode.name = name;
						mode.circular = true;
						break;
					}
					mode = new ExportMode("normal-reexport");
					mode.items = [
						new NormalReexportItem(name, ids, exportInfo, false, false)
					];
					break;
			}
		} else {
			// export * as name
			switch (importedExportsType) {
				case "default-only":
					mode = new ExportMode("reexport-fake-namespace-object");
					mode.name = name;
					mode.partialNamespaceExportInfo = exportInfo;
					mode.fakeType = 0;
					break;
				case "default-with-named":
					mode = new ExportMode("reexport-fake-namespace-object");
					mode.name = name;
					mode.partialNamespaceExportInfo = exportInfo;
					mode.fakeType = 2;
					break;
				case "dynamic":
				default:
					mode = new ExportMode("reexport-namespace-object");
					mode.name = name;
					mode.partialNamespaceExportInfo = exportInfo;
			}
		}

		return mode;
	}

	// A module's `export *` from itself resolves to nothing;
	// as a target it would make each of its names look circular.
	if (importedModule === parentModule) return new ExportMode("empty-star");

	// Star reexporting
	const { ignoredExports, exports, checked, hidden } = dep.getStarReexports(
		moduleGraph,
		runtime,
		exportsInfo,
		importedModule
	);
	if (!exports) {
		// We have too few info about the modules
		// Delegate the logic to the runtime code

		const mode = new ExportMode("dynamic-reexport");
		mode.ignored = ignoredExports;
		mode.hidden = hidden;

		return mode;
	}

	if (exports.size === 0) {
		const mode = new ExportMode("empty-star");
		mode.hidden = hidden;

		return mode;
	}

	const mode = new ExportMode("normal-reexport");

	mode.items = Array.from(
		exports,
		(exportName) =>
			new NormalReexportItem(
				exportName,
				[exportName],
				exportsInfo.getReadOnlyExportInfo(exportName),
				/** @type {Checked} */
				(checked).has(exportName),
				false
			)
	);
	if (hidden !== undefined) {
		for (const exportName of hidden) {
			mode.items.push(
				new NormalReexportItem(
					exportName,
					[exportName],
					exportsInfo.getReadOnlyExportInfo(exportName),
					false,
					true
				)
			);
		}
	}

	return mode;
};

/** @typedef {Set<string>} Exports */
/** @typedef {Set<string>} Checked */
/** @typedef {Set<string>} Hidden */
/** @typedef {Set<string>} IgnoredExports */

class ESMExportImportedSpecifierDependency extends ESMImportDependency {
	/**
	 * Creates an instance of ESMExportImportedSpecifierDependency.
	 * @param {string} request the request string
	 * @param {number} sourceOrder the order in the original source file
	 * @param {Ids} ids the requested export name of the imported module
	 * @param {string | null} name the export name of for this module
	 * @param {Set<string>} activeExports other named exports in the module
	 * @param {OtherStarExports} otherStarExports earlier star exports, or their count in allStarExports
	 * @param {ExportPresenceMode} exportPresenceMode mode of checking export names
	 * @param {ESMStarExportsList | null} allStarExports all star exports in the module
	 * @param {ImportPhaseType} phase import phase
	 * @param {ImportAttributes=} attributes import attributes
	 */
	constructor(
		request,
		sourceOrder,
		ids,
		name,
		activeExports,
		otherStarExports,
		exportPresenceMode,
		allStarExports,
		phase,
		attributes
	) {
		super(request, sourceOrder, phase, attributes);

		/** @type {Ids} */
		this.ids = ids;
		/** @type {string | null} */
		this.name = name;
		/** @type {Set<string>} */
		this.activeExports = activeExports;
		/** @type {OtherStarExports} */
		this._otherStarExports = otherStarExports;
		/** @type {ExportPresenceMode} */
		this.exportPresenceMode = exportPresenceMode;
		/** @type {ESMStarExportsList | null} */
		this.allStarExports = allStarExports;
	}

	/**
	 * Earlier star exports, materialized only when a plugin reads the list.
	 * @returns {ReadonlyArray<ESMExportImportedSpecifierDependency> | null} earlier star exports
	 */
	get otherStarExports() {
		if (typeof this._otherStarExports === "number") {
			this._otherStarExports = /** @type {ESMStarExportsList} */ (
				this.allStarExports
			).dependencies.slice(0, this._otherStarExports);
		}
		return this._otherStarExports;
	}

	/**
	 * @param {ReadonlyArray<ESMExportImportedSpecifierDependency> | null} value earlier star exports
	 */
	set otherStarExports(value) {
		this._otherStarExports = value;
	}

	/**
	 * Could affect referencing module.
	 * @returns {boolean | typeof TRANSITIVE} true, when changes to the referenced module could affect the referencing module; TRANSITIVE, when changes to the referenced module could affect referencing modules of the referencing module
	 */
	couldAffectReferencingModule() {
		return Dependency.TRANSITIVE;
	}

	// TODO in the next major release: remove
	/**
	 * Returns id.
	 * @deprecated
	 */
	get id() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	// TODO in the next major release: remove
	/**
	 * Returns id.
	 * @deprecated
	 */
	getId() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	// TODO in the next major release: remove
	/**
	 * Updates id.
	 * @deprecated
	 */
	setId() {
		throw new Error("id was renamed to ids and type changed to string[]");
	}

	get type() {
		return "harmony export imported specifier";
	}

	/**
	 * Returns the export name this dependency requests from its target module (lazy barrel optimization).
	 * @returns {string | true | null} export name, true for all exports, null for none
	 */
	get forwardId() {
		return this.ids.length > 0 ? this.ids[0] : true;
	}

	/**
	 * Returns how this dependency may be deferred when its parent module is side-effect-free (lazy barrel optimization).
	 * @returns {LazyRole | null} lazy classification, null when it must be processed eagerly
	 */
	get lazyRole() {
		return this.name !== null
			? Dependency.LAZY_NAMED_REEXPORT
			: Dependency.LAZY_STAR_REEXPORT;
	}

	/**
	 * Returns the export name for a `LAZY_LOCAL_EXPORT`/`LAZY_NAMED_REEXPORT` classification (lazy barrel optimization).
	 * @returns {string | null} export name, null when not applicable
	 */
	get lazyName() {
		return this.name;
	}

	/**
	 * Returns the imported id.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {Ids} the imported id
	 */
	getIds(moduleGraph) {
		const meta = moduleGraph.getMetaIfExisting(this);
		if (meta === undefined) return this.ids;
		const ids = meta[idsSymbol];
		return ids !== undefined ? ids : this.ids;
	}

	/**
	 * Updates ids using the provided module graph.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {Ids} ids the imported ids
	 * @returns {void}
	 */
	setIds(moduleGraph, ids) {
		moduleGraph.getMeta(this)[idsSymbol] = ids;
	}

	/**
	 * Returns the export mode.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {ExportMode} the export mode
	 */
	getMode(moduleGraph, runtime) {
		return moduleGraph.dependencyCacheProvide(
			this,
			getRuntimeKey(runtime),
			getMode
		);
	}

	/**
	 * Gets star reexports.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {ExportsInfo} exportsInfo exports info about the current module (optional)
	 * @param {Module} importedModule the imported module (optional)
	 * @returns {{ exports?: Exports, checked?: Checked, ignoredExports: IgnoredExports, hidden?: Hidden }} information
	 */
	getStarReexports(
		moduleGraph,
		runtime,
		exportsInfo = moduleGraph.getExportsInfo(
			/** @type {Module} */ (moduleGraph.getParentModule(this))
		),
		importedModule = /** @type {Module} */ (moduleGraph.getModule(this))
	) {
		const importedExportsInfo = moduleGraph.getExportsInfo(importedModule);
		const noExtraExports =
			importedExportsInfo.otherExportsInfo.provided === false;
		const noExtraImports =
			exportsInfo.otherExportsInfo.getUsed(runtime) === UsageState.Unused;

		/** @type {IgnoredExports} */
		const ignoredExports = new Set(this.activeExports);
		ignoredExports.add("default");
		const otherStarExports =
			this._discoverActiveExportsFromOtherStarExports(moduleGraph);
		// An ambiguous name resolves to no binding at all, so no `export *` in this
		// module may contribute it - not even the first one.
		const conflicting =
			this.allStarExports && otherStarExports !== undefined
				? otherStarExports.conflicting
				: this._getConflictingStarExportNames(moduleGraph);
		if (conflicting !== undefined) {
			for (const name of conflicting) ignoredExports.add(name);
		}
		// Names found ambiguous earlier in this build stay so, like provided ones.
		const { ambiguousExports } = exportsInfo;
		if (ambiguousExports !== undefined) {
			for (const name of ambiguousExports) ignoredExports.add(name);
		}

		if (!noExtraExports && !noExtraImports) {
			/** @type {Hidden | undefined} */
			let hiddenExports;
			if (otherStarExports !== undefined) {
				hiddenExports = new Set();
				for (let i = 0; i < otherStarExports.namesSlice; i++) {
					hiddenExports.add(otherStarExports.names[i]);
				}
				for (const e of ignoredExports) hiddenExports.delete(e);
			}
			return {
				ignoredExports,
				hidden: hiddenExports
			};
		}

		const positions =
			otherStarExports !== undefined ? otherStarExports.positions : undefined;
		const namesSlice =
			otherStarExports !== undefined ? otherStarExports.namesSlice : 0;

		/** @type {Exports} */
		const exports = new Set();
		/** @type {Checked} */
		const checked = new Set();
		/** @type {Hidden | undefined} */
		const hidden = positions !== undefined ? new Set() : undefined;

		const parentModule = /** @type {Module} */ (
			moduleGraph.getParentModule(this)
		);

		if (noExtraImports) {
			for (const exportInfo of exportsInfo.orderedExports) {
				const name = exportInfo.name;
				if (ignoredExports.has(name)) continue;
				if (exportInfo.getUsed(runtime) === UsageState.Unused) continue;
				const importedExportInfo =
					importedExportsInfo.getReadOnlyExportInfo(name);
				if (importedExportInfo.provided === false) continue;
				const position =
					positions !== undefined ? positions.get(name) : undefined;
				if (position !== undefined && position < namesSlice) {
					// Earlier star deps already provided this name non-cyclically
					// (`determineExportAssignments` filters cyclic candidates), so
					// the cycle check below would be wasted work.
					/** @type {Hidden} */
					(hidden).add(name);
					continue;
				}
				if (
					isStarReexportBackToParent(
						moduleGraph,
						importedExportInfo,
						parentModule
					)
				) {
					continue;
				}
				exports.add(name);
				if (importedExportInfo.provided === true) continue;
				checked.add(name);
			}
		} else if (noExtraExports) {
			for (const importedExportInfo of importedExportsInfo.orderedExports) {
				const name = importedExportInfo.name;
				if (ignoredExports.has(name)) continue;
				if (importedExportInfo.provided === false) continue;
				const exportInfo = exportsInfo.getReadOnlyExportInfo(name);
				if (exportInfo.getUsed(runtime) === UsageState.Unused) continue;
				const position =
					positions !== undefined ? positions.get(name) : undefined;
				if (position !== undefined && position < namesSlice) {
					/** @type {ExportModeHidden} */
					(hidden).add(name);
					continue;
				}
				if (
					isStarReexportBackToParent(
						moduleGraph,
						importedExportInfo,
						parentModule
					)
				) {
					continue;
				}
				exports.add(name);
				if (importedExportInfo.provided === true) continue;
				checked.add(name);
			}
		}

		return { ignoredExports, exports, checked, hidden };
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		const cached = conditionsByModuleGraph.get(moduleGraph);
		if (cached !== undefined) return cached;
		/** @type {GetConditionFn} */
		const condition = (connection, runtime) => {
			// ModuleGraph pairs the condition with this dependency's connection.
			const dependency = /** @type {ESMExportImportedSpecifierDependency} */ (
				connection.dependency
			);
			const mode = dependency.getMode(moduleGraph, runtime);
			const active = mode.type !== "unused" && mode.type !== "empty-star";
			if (!active) return active;

			const module = connection.module;
			if (!isInlineEnabled(module)) return true;
			if (mode.type !== "normal-reexport") return true;
			const exportsInfo = moduleGraph.getExportsInfo(module);
			if (exportsInfo.otherExportsInfo.getUsed(runtime) !== UsageState.Unused) {
				return true;
			}
			for (const item of /** @type {NormalReexportItem[]} */ (mode.items)) {
				// Hidden/checked items can't be statically inlined away
				if (item.hidden || item.checked) return true;
				if (!isExportInlined(moduleGraph, module, item.ids, runtime)) {
					return true;
				}
			}
			return false;
		};
		conditionsByModuleGraph.set(moduleGraph, condition);
		return condition;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {
		// the base hashes where the target is linked and the cycle peers awaited
		super.updateHash(hash, context);
		const { chunkGraph, runtime } = context;
		const moduleGraph = chunkGraph.moduleGraph;
		if (!isInlineExportsEnabled(moduleGraph)) return;
		const module = moduleGraph.getModule(this);
		if (!module || !isInlineEnabled(module)) return;
		const mode = this.getMode(moduleGraph, runtime);
		if (mode.type !== "normal-reexport") return;
		const exportsInfo = moduleGraph.getExportsInfo(module);
		for (const item of /** @type {NormalReexportItem[]} */ (mode.items)) {
			if (item.hidden || item.checked) continue;
			const usedName = exportsInfo.getUsedName(item.ids, runtime);
			if (isInlinedUsedName(usedName)) {
				hash.update(`${item.name}:${item.ids.join(".")}:`);
				usedName.updateHash(hash);
			}
		}
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		return false;
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		const mode = this.getMode(moduleGraph, runtime);

		switch (mode.type) {
			case "missing":
			case "unused":
			case "empty-star":
			case "reexport-undefined":
				return Dependency.NO_EXPORTS_REFERENCED;

			case "reexport-dynamic-default":
				return Dependency.EXPORTS_OBJECT_REFERENCED;

			case "reexport-named-default": {
				if (!mode.partialNamespaceExportInfo) {
					return Dependency.EXPORTS_OBJECT_REFERENCED;
				}
				/** @type {RawReferencedExports} */
				const referencedExports = [];
				processExportInfo(
					runtime,
					referencedExports,
					[],
					mode.partialNamespaceExportInfo
				);
				return referencedExports;
			}

			case "reexport-namespace-object":
			case "reexport-fake-namespace-object": {
				if (!mode.partialNamespaceExportInfo) {
					return Dependency.EXPORTS_OBJECT_REFERENCED;
				}
				/** @type {RawReferencedExports} */
				const referencedExports = [];
				processExportInfo(
					runtime,
					referencedExports,
					[],
					mode.partialNamespaceExportInfo,
					mode.type === "reexport-fake-namespace-object"
				);
				return referencedExports;
			}

			case "dynamic-reexport":
				return Dependency.EXPORTS_OBJECT_REFERENCED;

			case "normal-reexport": {
				/** @type {RawReferencedExports} */
				const referencedExports = [];
				for (const {
					ids,
					exportInfo,
					hidden
				} of /** @type {NormalReexportItem[]} */ (mode.items)) {
					if (hidden) continue;
					processExportInfo(runtime, referencedExports, ids, exportInfo, false);
				}
				return referencedExports;
			}

			default:
				throw new Error(`Unknown mode ${mode.type}`);
		}
	}

	/**
	 * Names this module's `export *` sources provide with conflicting bindings.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ReadonlySet<ExportInfoName> | undefined} ambiguous names, or nothing when there are none
	 */
	_getConflictingStarExportNames(moduleGraph) {
		if (!this.allStarExports) return;
		// Every `export *` carries the module's full star list; a lone one has
		// nothing to be ambiguous with, so it only passes on its source's names.
		const { dependencies } = this.allStarExports;
		if (dependencies.length === 1) {
			const importedModule = moduleGraph.getModule(dependencies[0]);
			if (!importedModule) return;
			return moduleGraph.getExportsInfo(importedModule).ambiguousExports;
		}
		return moduleGraph.cached(determineExportAssignments, dependencies)
			.conflicting;
	}

	/**
	 * Names that are ambiguous in this module: its `export *` sources conflict
	 * on them and no named export of the module shadows them.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {Set<ExportInfoName> | undefined} ambiguous names, or nothing when there are none
	 */
	_getAmbiguousExportNames(moduleGraph) {
		const conflicting = this._getConflictingStarExportNames(moduleGraph);
		if (conflicting === undefined) return;
		/** @type {Set<ExportInfoName> | undefined} */
		let ambiguous;
		for (const name of conflicting) {
			if (this.activeExports.has(name)) continue;
			if (ambiguous === undefined) ambiguous = new Set();
			ambiguous.add(name);
		}
		return ambiguous;
	}

	/**
	 * Discover active exports from other star exports.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {{ names: ExportInfoName[], positions: Map<ExportInfoName, number>, namesSlice: number, dependencyIndices: DependencyIndices, dependencyIndex: number, conflicting?: Set<ExportInfoName> } | undefined} exported names and their origin dependency
	 */
	_discoverActiveExportsFromOtherStarExports(moduleGraph) {
		const otherStarExports = this._otherStarExports;
		if (!otherStarExports) return;

		const i =
			typeof otherStarExports === "number"
				? otherStarExports
				: "length" in otherStarExports
					? otherStarExports.length
					: countIterable(otherStarExports);
		if (i === 0) return;

		if (this.allStarExports) {
			const { names, positions, dependencyIndices, conflicting } =
				moduleGraph.cached(
					determineExportAssignments,
					this.allStarExports.dependencies
				);

			return {
				names,
				positions,
				namesSlice: dependencyIndices[i - 1],
				dependencyIndices,
				dependencyIndex: i,
				conflicting
			};
		}

		const { names, positions, dependencyIndices } = moduleGraph.cached(
			determineExportAssignments,
			/** @type {ESMExportImportedSpecifierDependency[]} */
			(this.otherStarExports),
			this
		);

		return {
			names,
			positions,
			namesSlice: dependencyIndices[i - 1],
			dependencyIndices,
			dependencyIndex: i
		};
	}

	/**
	 * Returns the exported names
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportsSpec | undefined} export names
	 */
	getExports(moduleGraph) {
		const mode = this.getMode(moduleGraph, undefined);

		switch (mode.type) {
			case "missing":
				// The target may appear on a later build, so this export set cannot be cached.
				return { exports: [], dependencies: [] };
			case "dynamic-reexport": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: true,
					from,
					canMangle: false,
					excludeExports: mode.hidden
						? combine(
								/** @type {ExportModeIgnored} */ (mode.ignored),
								mode.hidden
							)
						: /** @type {ExportModeIgnored} */ (mode.ignored),
					hideExports: mode.hidden,
					ambiguousExports: this._getAmbiguousExportNames(moduleGraph),
					dependencies: [from.module]
				};
			}
			case "empty-star":
				return {
					exports: [],
					hideExports: mode.hidden,
					ambiguousExports: this._getAmbiguousExportNames(moduleGraph),
					dependencies: [/** @type {Module} */ (moduleGraph.getModule(this))]
				};
			// falls through
			case "normal-reexport": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: Array.from(
						/** @type {NormalReexportItem[]} */ (mode.items),
						(item) => ({
							name: item.name,
							from,
							export: item.ids,
							hidden: item.hidden
						})
					),
					priority: 1,
					ambiguousExports: this.name
						? undefined
						: this._getAmbiguousExportNames(moduleGraph),
					dependencies: [from.module]
				};
			}
			case "reexport-dynamic-default": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: [
						{
							name: /** @type {string} */ (mode.name),
							from,
							export: ["default"]
						}
					],
					priority: 1,
					dependencies: [from.module]
				};
			}
			case "reexport-undefined":
				return {
					exports: [/** @type {string} */ (mode.name)],
					dependencies: [/** @type {Module} */ (moduleGraph.getModule(this))]
				};
			case "reexport-fake-namespace-object": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: [
						{
							name: /** @type {string} */ (mode.name),
							from,
							export: null,
							exports: [
								{
									name: "default",
									canMangle: false,
									from,
									export: null
								}
							]
						}
					],
					priority: 1,
					dependencies: [from.module]
				};
			}
			case "reexport-namespace-object": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: [
						{
							name: /** @type {string} */ (mode.name),
							from,
							export: null
						}
					],
					priority: 1,
					dependencies: [from.module]
				};
			}
			case "reexport-named-default": {
				const from =
					/** @type {ModuleGraphConnection} */
					(moduleGraph.getConnection(this));
				return {
					exports: [
						{
							name: /** @type {string} */ (mode.name),
							from,
							export: ["default"]
						}
					],
					priority: 1,
					dependencies: [from.module]
				};
			}
			default:
				throw new Error(`Unknown mode ${mode.type}`);
		}
	}

	/**
	 * Get effective export presence level.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportPresenceMode} effective mode
	 */
	_getEffectiveExportPresenceLevel(moduleGraph) {
		if (this.exportPresenceMode !== ExportPresenceModes.AUTO) {
			return this.exportPresenceMode;
		}
		const module = /** @type {Module} */ (moduleGraph.getParentModule(this));
		// a runtime rejects named imports of JSON modules in any module
		return /** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
			.strictHarmonyModule ||
			(this.attributes !== undefined && this.attributes.type === "json")
			? ExportPresenceModes.ERROR
			: ExportPresenceModes.WARN;
	}

	/**
	 * Returns warnings.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} warnings
	 */
	getWarnings(moduleGraph) {
		const exportsPresence = this._getEffectiveExportPresenceLevel(moduleGraph);
		const circular =
			this._getCircularReexportPresenceLevel() === ExportPresenceModes.WARN
				? this._getCircularReexportErrors(moduleGraph)
				: undefined;
		if (exportsPresence === ExportPresenceModes.WARN) {
			const errors = this._getErrors(moduleGraph);
			if (!circular) return errors;
			return errors ? [...errors, ...circular] : circular;
		}
		return circular;
	}

	/**
	 * Reporting level for a circular reexport chain. It skips the promotion to
	 * an error that AUTO gives a strict harmony module - a cycle warns by
	 * default - but an explicit setting still says whether and how to report.
	 * @returns {ExportPresenceMode} effective mode
	 */
	_getCircularReexportPresenceLevel() {
		return this.exportPresenceMode === ExportPresenceModes.AUTO
			? ExportPresenceModes.WARN
			: this.exportPresenceMode;
	}

	/**
	 * Returns errors for a name resolving through a circular reexport chain.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | undefined} errors
	 */
	_getCircularReexportErrors(moduleGraph) {
		const ids = this.getIds(moduleGraph);
		if (ids.length === 0 || this.name === null) return;
		const parentModule = /** @type {Module} */ (
			moduleGraph.getParentModule(this)
		);
		const exportInfo = moduleGraph
			.getExportsInfo(parentModule)
			.getReadOnlyExportInfo(this.name);
		if (!exportInfo.hasCircularTarget(moduleGraph)) return;
		return [
			new ESMLinkingError(
				`export '${ids.join(".")}' (reexported as '${
					this.name
				}') is part of a circular reexport chain in '${
					this.userRequest
				}' and is undefined`
			)
		];
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} errors
	 */
	getErrors(moduleGraph) {
		const exportsPresence = this._getEffectiveExportPresenceLevel(moduleGraph);
		const errors =
			exportsPresence === ExportPresenceModes.ERROR
				? this._getErrors(moduleGraph)
				: null;
		if (
			this._getCircularReexportPresenceLevel() !== ExportPresenceModes.ERROR
		) {
			return errors;
		}
		const circular = this._getCircularReexportErrors(moduleGraph);
		if (!circular) return errors;
		return errors ? [...errors, ...circular] : circular;
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | undefined} errors
	 */
	_getErrors(moduleGraph) {
		const ids = this.getIds(moduleGraph);
		let errors = this.getLinkingErrors(
			moduleGraph,
			ids,
			`(reexported as '${this.name}')`
		);
		if (ids.length === 0 && this.name === null) {
			const potentialConflicts =
				this._discoverActiveExportsFromOtherStarExports(moduleGraph);
			if (potentialConflicts && potentialConflicts.namesSlice > 0) {
				const ownNames = new Set(
					potentialConflicts.names.slice(
						potentialConflicts.namesSlice,
						potentialConflicts.dependencyIndices[
							potentialConflicts.dependencyIndex
						]
					)
				);
				const importedModule = moduleGraph.getModule(this);
				if (importedModule) {
					const exportsInfo = moduleGraph.getExportsInfo(importedModule);
					/** @type {Map<string, ExportInfoName[]>} */
					const conflicts = new Map();
					for (const exportInfo of exportsInfo.orderedExports) {
						if (exportInfo.provided !== true) continue;
						if (exportInfo.name === "default") continue;
						if (this.activeExports.has(exportInfo.name)) continue;
						if (ownNames.has(exportInfo.name)) continue;
						const conflictingDependency = findDependencyForName(
							potentialConflicts,
							exportInfo.name,
							this.allStarExports
								? this.allStarExports.dependencies
								: [
										.../** @type {ReadonlyArray<ESMExportImportedSpecifierDependency>} */
										(this.otherStarExports),
										this
									]
						);
						if (!conflictingDependency) continue;
						const target = exportInfo.getTerminalBinding(moduleGraph);
						if (!target) continue;
						const conflictingModule =
							/** @type {Module} */
							(moduleGraph.getModule(conflictingDependency));
						if (conflictingModule === importedModule) continue;
						const conflictingExportInfo = moduleGraph.getExportInfo(
							conflictingModule,
							exportInfo.name
						);
						const conflictingTarget =
							conflictingExportInfo.getTerminalBinding(moduleGraph);
						if (!conflictingTarget) continue;
						if (target === conflictingTarget) continue;
						const list = conflicts.get(conflictingDependency.request);
						if (list === undefined) {
							conflicts.set(conflictingDependency.request, [exportInfo.name]);
						} else {
							list.push(exportInfo.name);
						}
					}
					for (const [request, exports] of conflicts) {
						if (!errors) errors = [];
						errors.push(
							new ESMLinkingError(
								`The requested module '${
									this.request
								}' contains conflicting star exports for the ${
									exports.length > 1 ? "names" : "name"
								} ${exports
									.map((e) => `'${e}'`)
									.join(", ")} with the previous requested module '${request}'`
							)
						);
					}
				}
			}
		}
		return errors;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context.setCircularReference(this);
		context
			.write(this.ids)
			.write(this.name)
			.write(this.activeExports)
			.write(this._otherStarExports)
			.write(this.exportPresenceMode)
			.write(this.allStarExports);

		super.serialize(context);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		context.setCircularReference(this);
		this.ids = context.read();
		const c1 = context.rest;
		this.name = c1.read();
		const c2 = c1.rest;
		this.activeExports = c2.read();
		const c3 = c2.rest;
		this._otherStarExports = c3.read();
		const c4 = c3.rest;
		this.exportPresenceMode = c4.read();
		const c5 = c4.rest;
		this.allStarExports = c5.read();

		super.deserialize(c5.rest);
	}
}

makeSerializable(ESMExportImportedSpecifierDependency, [
	"webpack/lib/dependencies/esm/ESMExportImportedSpecifierDependency",
	// TODO in the next major release: remove, it restores the packs written
	// under the name the file had before the ESM rename
	"webpack/lib/dependencies/HarmonyExportImportedSpecifierDependency"
]);

ESMExportImportedSpecifierDependency.Template = class ESMExportImportedSpecifierDependencyTemplate extends (
	ESMImportDependency.Template
) {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Dependency} dependency the dependency for which the template should be applied
	 * @param {ReplaceSource} source the current replace source which can be modified
	 * @param {DependencyTemplateContext} templateContext the context object
	 * @returns {void}
	 */
	apply(dependency, source, templateContext) {
		const { moduleGraph, runtime, concatenationScope } = templateContext;

		const dep = /** @type {ESMExportImportedSpecifierDependency} */ (
			dependency
		);

		const mode = dep.getMode(moduleGraph, runtime);

		// deferred by lazy barrel: never resolved, renders nothing
		if (mode.type === "missing" && LazyMake.isLazy(moduleGraph, dep)) {
			return;
		}

		if (
			concatenationScope &&
			mode.type !== "unused" &&
			mode.type !== "empty-star"
		) {
			const importedModule = moduleGraph.getModule(dep);
			if (
				importedModule !== null &&
				concatenationScope.isModuleInScope(importedModule)
			) {
				// a side-effect-free target leaves no side-effect import to do this
				this._applyWrappedImport(dep, templateContext, importedModule);
			}
		}

		// a wrapped module has no shared-scope symbols to redirect reexports to
		if (concatenationScope && !concatenationScope.isWrapped()) {
			switch (mode.type) {
				case "reexport-undefined":
					concatenationScope.registerRawExport(
						/** @type {NonNullable<ExportMode["name"]>} */ (mode.name),
						"/* reexport non-default export from non-harmony */ undefined"
					);
			}
			return;
		}

		if (mode.type !== "unused" && mode.type !== "empty-star") {
			const importedModule = moduleGraph.getModule(dep);
			// an in-scope target has no standalone module left to import from
			if (
				concatenationScope === undefined ||
				importedModule === null ||
				!concatenationScope.isModuleInScope(importedModule)
			) {
				super.apply(dependency, source, templateContext);
			}

			this._addExportFragments(
				templateContext.initFragments,
				dep,
				mode,
				templateContext.module,
				moduleGraph,
				templateContext.chunkGraph,
				runtime,
				templateContext.runtimeTemplate,
				templateContext.runtimeRequirements,
				concatenationScope,
				// the getter allocates, and only a linked re-export reads the fragments
				templateContext.runtimeTemplate._crossChunkImports
					? templateContext.chunkInitFragments
					: undefined
			);
		}
	}

	/**
	 * Add export fragments.
	 * @param {InitFragment<GenerateContext>[]} initFragments target array for init fragments
	 * @param {ESMExportImportedSpecifierDependency} dep dependency
	 * @param {ExportMode} mode the export mode
	 * @param {Module} module the current module
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ChunkGraph} chunkGraph the chunk graph
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @param {ConcatenationScope=} concatenationScope concatenation scope of a wrapped module
	 * @param {InitFragment<ChunkRenderContext>[]=} chunkInitFragments chunk init fragments, which receive the native import of a target linked across chunks
	 * @returns {void}
	 */
	_addExportFragments(
		initFragments,
		dep,
		mode,
		module,
		moduleGraph,
		chunkGraph,
		runtime,
		runtimeTemplate,
		runtimeRequirements,
		concatenationScope,
		chunkInitFragments
	) {
		const importedModule = /** @type {Module} */ (moduleGraph.getModule(dep));
		// an in-scope target has no import statement, read it through a reference
		const inScope =
			concatenationScope !== undefined &&
			concatenationScope.isModuleInScope(importedModule);
		const linkedBinding =
			chunkInitFragments !== undefined && !inScope
				? getLinkedBindings().getLinkedBinding(moduleGraph, importedModule)
				: undefined;
		const importVar = inScope
			? concatenationScope.createModuleReference(importedModule, {
					asiSafe: true
				})
			: dep.getImportVar(moduleGraph);

		const defaultImportVar = inScope
			? concatenationScope.createModuleReference(importedModule, {
					ids: ["default"],
					asiSafe: true
				})
			: dep.getImportVar(moduleGraph);

		// whole-namespace modes need the original export names, not mangled ones
		const namespaceImportVar = inScope
			? concatenationScope.createModuleReference(importedModule, {
					asiSafe: true,
					mangleableNamespace: true
				})
			: importVar;
		const isDeferred =
			ImportPhaseUtils.isDefer(dep.phase) &&
			!(/** @type {BuildMeta} */ (importedModule.buildMeta).async);

		if (
			(mode.type === "reexport-namespace-object" ||
				mode.type === "reexport-fake-namespace-object") &&
			isDeferred
		) {
			initFragments.push(
				...this.getReexportDeferredNamespaceObjectFragments(
					importedModule,
					chunkGraph,
					moduleGraph
						.getExportsInfo(module)
						.getUsedName(mode.name ? mode.name : [], runtime),
					namespaceImportVar,
					importedModule.getExportsType(
						moduleGraph,
						module.buildMeta &&
							/** @type {JavascriptModuleBuildMeta} */ (module.buildMeta)
								.strictHarmonyModule
					),
					runtimeRequirements
				)
			);
			return;
		}
		switch (mode.type) {
			case "missing":
			case "empty-star":
				initFragments.push(
					new InitFragment(
						"/* empty/unused harmony star reexport */\n",
						InitFragment.STAGE_ESM_EXPORTS,
						1
					)
				);
				break;

			case "unused":
				initFragments.push(
					new InitFragment(
						`${Template.toNormalComment(
							`unused harmony reexport ${mode.name}`
						)}\n`,
						InitFragment.STAGE_ESM_EXPORTS,
						1
					)
				);
				break;

			case "reexport-dynamic-default": {
				initFragments.push(
					this.getReexportFragment(
						module,
						"reexport default from dynamic",
						moduleGraph
							.getExportsInfo(module)
							.getUsedName(/** @type {string} */ (mode.name), runtime),
						defaultImportVar,
						inScope ? "" : null,
						runtimeRequirements
					)
				);
				break;
			}

			case "reexport-fake-namespace-object":
				// `${name}_namespace_cache` needs an identifier to suffix, and an in-scope
				// target is an expression. The concatenation already memoizes the same
				// object, its interop namespace taking the mode `fakeType` mirrors.
				if (inScope) {
					initFragments.push(
						this.getReexportFragment(
							module,
							"reexport fake namespace object from non-harmony",
							moduleGraph
								.getExportsInfo(module)
								.getUsedName(/** @type {string} */ (mode.name), runtime),
							concatenationScope.createModuleReference(importedModule, {
								asiSafe: true
							}),
							"",
							runtimeRequirements
						)
					);
				} else {
					initFragments.push(
						...this.getReexportFakeNamespaceObjectFragments(
							module,
							moduleGraph
								.getExportsInfo(module)
								.getUsedName(/** @type {string} */ (mode.name), runtime),
							namespaceImportVar,
							mode.fakeType,
							runtimeRequirements
						)
					);
				}
				break;

			case "reexport-undefined":
				initFragments.push(
					this.getReexportFragment(
						module,
						mode.circular
							? "reexport circular"
							: "reexport non-default export from non-harmony",
						moduleGraph
							.getExportsInfo(module)
							.getUsedName(/** @type {string} */ (mode.name), runtime),
						"undefined",
						"",
						runtimeRequirements
					)
				);
				break;

			case "reexport-named-default":
				initFragments.push(
					this.getReexportFragment(
						module,
						"reexport default export from named module",
						moduleGraph
							.getExportsInfo(module)
							.getUsedName(/** @type {string} */ (mode.name), runtime),
						defaultImportVar,
						"",
						runtimeRequirements
					)
				);
				break;

			case "reexport-namespace-object": {
				// a linked scope exports the namespace object under the empty used name
				let value =
					linkedBinding !== undefined
						? runtimeTemplate._linkedExport(
								chunkGraph,
								linkedBinding,
								[""],
								/** @type {InitFragment<ChunkRenderContext>[]} */
								(chunkInitFragments)
							)
						: namespaceImportVar;

				// The re-exported binding is the namespace itself, so it has to be
				// the same object every importer of that module is handed.
				if (
					importedModule.buildInfo &&
					importedModule.buildInfo.specNamespaceObject
				) {
					runtimeRequirements.add(RuntimeGlobals.specNamespaceObject);
					value = `${RuntimeGlobals.specNamespaceObject}(${value})`;
				}

				initFragments.push(
					this.getReexportFragment(
						module,
						"reexport module object",
						moduleGraph
							.getExportsInfo(module)
							.getUsedName(/** @type {string} */ (mode.name), runtime),
						value,
						"",
						runtimeRequirements
					)
				);
				break;
			}

			case "normal-reexport": {
				// loop-invariants hoisted out of the per-item loop below (a barrel
				// re-exporting N names otherwise repeats these lookups N times)
				const connection = moduleGraph.getConnection(dep);
				const selfExportsInfo = moduleGraph.getExportsInfo(module);
				const importedExportsInfo = moduleGraph.getExportsInfo(importedModule);
				for (const {
					name,
					ids,
					checked,
					hidden
				} of /** @type {NormalReexportItem[]} */ (mode.items)) {
					if (hidden) continue;
					if (checked) {
						const key = `harmony reexport (checked) ${importVar} ${name}`;
						const runtimeCondition = dep.weak
							? false
							: connection
								? filterRuntime(runtime, (r) => connection.isTargetActive(r))
								: true;
						initFragments.push(
							new ConditionalInitFragment(
								`/* harmony reexport (checked) */ ${this.getConditionalReexportStatement(
									module,
									name,
									importVar,
									ids,
									runtimeRequirements,
									runtimeTemplate
								)}`,
								moduleGraph.isAsync(importedModule)
									? InitFragment.STAGE_ASYNC_ESM_IMPORTS
									: InitFragment.STAGE_ESM_IMPORTS,
								/** @type {number} */ (dep.sourceOrder),
								key,
								runtimeCondition
							)
						);
					} else {
						const used = importedExportsInfo.getUsedName(ids, runtime);
						// a linked export is a native binding of its own, not a property
						const linked =
							linkedBinding !== undefined &&
							used !== false &&
							!isInlinedUsedName(used);
						initFragments.push(
							this.getReexportFragment(
								module,
								"reexport safe",
								selfExportsInfo.getUsedName(name, runtime),
								linked
									? runtimeTemplate._linkedExport(
											chunkGraph,
											linkedBinding,
											Array.isArray(used) ? used : [used],
											/** @type {InitFragment<ChunkRenderContext>[]} */
											(chunkInitFragments)
										)
									: importVar,
								linked ? "" : used,
								runtimeRequirements,
								ids
							)
						);
					}
				}
				break;
			}

			case "dynamic-reexport": {
				/** @type {InsertedName[]} */
				const names = [
					["var", "__WEBPACK_REEXPORT_OBJECT__", true],
					[runtimeTemplate.renderConst(), "__WEBPACK_IMPORT_KEY__", true]
				];
				initFragments.push(
					getInsertedNames().logFragment(
						new InitFragment(
							this.getDynamicReexportStatement(
								mode,
								namespaceImportVar,
								module.exportsArgument,
								runtimeTemplate,
								runtimeRequirements
							),
							moduleGraph.isAsync(importedModule)
								? InitFragment.STAGE_ASYNC_ESM_IMPORTS
								: InitFragment.STAGE_ESM_IMPORTS,
							/** @type {number} */ (dep.sourceOrder)
						),
						names
					)
				);
				break;
			}

			default:
				throw new Error(`Unknown mode ${mode.type}`);
		}
	}

	/**
	 * Renders the copy of every export a `export *` target only has at runtime.
	 * @param {ExportMode} mode the "dynamic-reexport" mode of the dependency
	 * @param {string} namespaceImportVar expression of the target's exports object
	 * @param {string} exportsName expression of the object receiving the getters
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @returns {string} the statements
	 */
	getDynamicReexportStatement(
		mode,
		namespaceImportVar,
		exportsName,
		runtimeTemplate,
		runtimeRequirements
	) {
		const ignored = mode.hidden
			? combine(
					/** @type {ExportModeIgnored} */
					(mode.ignored),
					mode.hidden
				)
			: /** @type {ExportModeIgnored} */ (mode.ignored);
		let content =
			"/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = Object.create(null);\n" +
			`/* harmony reexport (unknown) */ for(${runtimeTemplate.renderConst()} __WEBPACK_IMPORT_KEY__ in ${namespaceImportVar}) `;

		// Filter out exports which are defined by other exports
		// and filter out default export because it cannot be reexported with *
		if (ignored.size > 1) {
			content += `if(${JSON.stringify([
				...ignored
			])}.indexOf(__WEBPACK_IMPORT_KEY__) < 0) `;
		} else if (ignored.size === 1) {
			content += `if(__WEBPACK_IMPORT_KEY__ !== ${JSON.stringify(
				first(ignored)
			)}) `;
		}

		content += "__WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = ";
		content +=
			runtimeTemplate.supportsArrowFunction() && runtimeTemplate.supportsConst()
				? `() => ${namespaceImportVar}[__WEBPACK_IMPORT_KEY__]`
				: `function(key) { return ${namespaceImportVar}[key]; }.bind(0, __WEBPACK_IMPORT_KEY__)`;

		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);

		return `${content}\n/* harmony reexport (unknown) */ ${RuntimeGlobals.definePropertyGetters}(${exportsName}, __WEBPACK_REEXPORT_OBJECT__);\n`;
	}

	/**
	 * Gets reexport fragment.
	 * @param {Module} module the current module
	 * @param {string} comment comment
	 * @param {UsedName} key key
	 * @param {string} name name
	 * @param {UsedName | null} valueKey value key
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @param {string[]=} ids original ids on the imported side (for inline-rendering comment)
	 * @returns {ESMExportInitFragment} harmony export init fragment
	 */
	getReexportFragment(
		module,
		comment,
		key,
		name,
		valueKey,
		runtimeRequirements,
		ids
	) {
		const returnValue = this.getReturnValue(name, valueKey, ids);

		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);

		/** @type {ExportMap} */
		const map = new Map();
		map.set(key, {
			value: `/* ${comment} */ ${returnValue}`,
			type: ExportBindingType.Getter
		});

		return new ESMExportInitFragment(module.exportsArgument, map);
	}

	/**
	 * Gets reexport fake namespace object fragments.
	 * @param {Module} module module
	 * @param {UsedName} key key
	 * @param {string} name name
	 * @param {number} fakeType fake type
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @returns {[InitFragment<GenerateContext>, ESMExportInitFragment]} init fragments
	 */
	getReexportFakeNamespaceObjectFragments(
		module,
		key,
		name,
		fakeType,
		runtimeRequirements
	) {
		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
		runtimeRequirements.add(RuntimeGlobals.createFakeNamespaceObject);

		/** @type {ExportMap} */
		const map = new Map();
		map.set(key, {
			value: `/* reexport fake namespace object from non-harmony */ ${name}_namespace_cache || (${name}_namespace_cache = ${
				RuntimeGlobals.createFakeNamespaceObject
			}(${name}${fakeType ? `, ${fakeType}` : ""}))`,
			type: ExportBindingType.Getter
		});

		return [
			new InitFragment(
				`var ${name}_namespace_cache;\n`,
				InitFragment.STAGE_CONSTANTS,
				-1,
				`${name}_namespace_cache`
			),
			new ESMExportInitFragment(module.exportsArgument, map)
		];
	}

	/**
	 * Gets reexport deferred namespace object fragments.
	 * @param {Module} module module
	 * @param {ChunkGraph} chunkGraph chunkGraph
	 * @param {UsedName} key key
	 * @param {string} name name
	 * @param {ExportsType} exportsType exportsType
	 * @param {RuntimeRequirements} runtimeRequirements runtimeRequirements
	 * @returns {InitFragment<GenerateContext>[]} fragments
	 */
	getReexportDeferredNamespaceObjectFragments(
		module,
		chunkGraph,
		key,
		name,
		exportsType,
		runtimeRequirements
	) {
		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
		runtimeRequirements.add(RuntimeGlobals.makeDeferredNamespaceObject);

		/** @type {ExportMap} */
		const map = new Map();
		const { getKnownExportNames, getMakeDeferredNamespaceModeFromExportsType } =
			getDeferredRuntime();
		const moduleId = JSON.stringify(chunkGraph.getModuleId(module));
		const mode = getMakeDeferredNamespaceModeFromExportsType(exportsType);
		const names = getKnownExportNames(
			chunkGraph.moduleGraph,
			module,
			exportsType
		);
		runtimeRequirements.add(
			names
				? RuntimeGlobals.hasSealedDeferredNamespace
				: RuntimeGlobals.hasSynthesizedDeferredNamespace
		);
		map.set(key, {
			value: `/* reexport deferred namespace object */ ${name}_deferred_namespace_cache || (${name}_deferred_namespace_cache = ${
				RuntimeGlobals.makeDeferredNamespaceObject
			}(${moduleId}, ${mode}${names ? `, ${JSON.stringify(names)}` : ""}))`,
			type: ExportBindingType.Getter
		});

		return [
			new InitFragment(
				`var ${name}_deferred_namespace_cache;\n`,
				InitFragment.STAGE_CONSTANTS,
				-1,
				`${name}_deferred_namespace_cache`
			),
			new ESMExportInitFragment(module.exportsArgument, map)
		];
	}

	/**
	 * Gets conditional reexport statement.
	 * @param {Module} module module
	 * @param {string} key key
	 * @param {string} name name
	 * @param {string | string[] | false} valueKey value key
	 * @param {RuntimeRequirements} runtimeRequirements runtime requirements
	 * @param {RuntimeTemplate} runtimeTemplate the runtime template
	 * @returns {string} result
	 */
	getConditionalReexportStatement(
		module,
		key,
		name,
		valueKey,
		runtimeRequirements,
		runtimeTemplate
	) {
		if (valueKey === false) {
			return "/* unused export */\n";
		}

		const exportsName = module.exportsArgument;
		const returnValue = this.getReturnValue(name, valueKey);

		runtimeRequirements.add(RuntimeGlobals.exports);
		runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
		runtimeRequirements.add(RuntimeGlobals.hasOwnProperty);

		const getter = `function() { return ${returnValue}; }`;
		const definition =
			key === "__proto__" && !runtimeTemplate.supportsComputedPropertyKey()
				? defineOwnProtoProperty("{}", getter)
				: `{ ${propertyName(key)}: ${getter} }`;
		return `if(${RuntimeGlobals.hasOwnProperty}(${name}, ${JSON.stringify(
			valueKey[0]
		)})) ${
			RuntimeGlobals.definePropertyGetters
		}(${exportsName}, ${definition});\n`;
	}

	/**
	 * Returns value.
	 * @param {string} name name
	 * @param {null | false | string | string[] | InlinedUsedName} valueKey value key
	 * @param {string[]=} ids original imported ids (for inline-rendering comment)
	 * @returns {string | undefined} value
	 */
	getReturnValue(name, valueKey, ids) {
		if (valueKey === null) {
			return `${name}_default.a`;
		}

		if (valueKey === "") {
			return name;
		}

		if (valueKey === false) {
			return "/* unused export */ undefined";
		}

		if (isInlinedUsedName(valueKey)) {
			// Re-export forwards the source export's inlined literal as its own runtime value
			return valueKey.render(
				Template.toNormalComment(`inlined export ${propertyAccess(ids || [])}`)
			);
		}

		return `${name}${propertyAccess(
			Array.isArray(valueKey) ? valueKey : [valueKey]
		)}`;
	}
};

class ESMStarExportsList {
	constructor() {
		/** @type {ESMExportImportedSpecifierDependency[]} */
		this.dependencies = [];
	}

	/**
	 * Processes the provided dep.
	 * @param {ESMExportImportedSpecifierDependency} dep dependency
	 * @returns {void}
	 */
	push(dep) {
		this.dependencies.push(dep);
	}

	slice() {
		return [...this.dependencies];
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {StarListSerializerContext} context context
	 */
	serialize({ write, setCircularReference }) {
		setCircularReference(this);
		write(this.dependencies);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {StarListDeserializerContext} context context
	 */
	deserialize({ read, setCircularReference }) {
		setCircularReference(this);
		this.dependencies = read();
	}
}

makeSerializable(
	ESMStarExportsList,
	[
		"webpack/lib/dependencies/esm/ESMExportImportedSpecifierDependency",
		// TODO in the next major release: remove, it restores the packs written
		// under the file's and the list's names before the ESM rename
		[
			"webpack/lib/dependencies/HarmonyExportImportedSpecifierDependency",
			"HarmonyStarExportsList"
		]
	],
	"ESMStarExportsList"
);

ESMExportImportedSpecifierDependency.ESMStarExportsList = ESMStarExportsList;
ESMExportImportedSpecifierDependency.idsSymbol = idsSymbol;

/** @type {Set<keyof DependencyKinds>} */
ESMExportImportedSpecifierDependency.KINDS = new Set([
	...ESMImportDependency.KINDS,
	"esm-reexport"
]);

module.exports = ESMExportImportedSpecifierDependency;
