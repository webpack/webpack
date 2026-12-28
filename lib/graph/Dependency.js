/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { JAVASCRIPT_TYPE } = require("../module/ModuleSourceTypeConstants");
const memoize = require("../util/memoize");

/** @import ChunkGraph from "./ChunkGraph.js" */
/** @import ESMImportBareSideEffectDependency from "../dependencies/esm/ESMImportBareSideEffectDependency.js" */
/** @import ESMImportSpecifierDependency from "../dependencies/esm/ESMImportSpecifierDependency.js" */
/** @import ESMEvaluatedImportSpecifierDependency from "../dependencies/esm/ESMEvaluatedImportSpecifierDependency.js" */
/** @import ESMCompatibilityDependency from "../dependencies/esm/ESMCompatibilityDependency.js" */
/** @import CommonJsRequireDependency from "../dependencies/commonjs/CommonJsRequireDependency.js" */
/** @import CommonJsExportRequireDependency from "../dependencies/commonjs/CommonJsExportRequireDependency.js" */
/** @import CommonJsFullRequireDependency from "../dependencies/commonjs/CommonJsFullRequireDependency.js" */
/** @import URLDependency from "../dependencies/url/URLDependency.js" */
/** @import ImportMetaResolveDependency from "../dependencies/url/ImportMetaResolveDependency.js" */
/** @import CssUrlDependency from "../dependencies/css/CssUrlDependency.js" */
/** @import HtmlSourceDependency from "../dependencies/html/HtmlSourceDependency.js" */
/** @import HtmlEntryDependency from "../dependencies/html/HtmlEntryDependency.js" */
/** @import HtmlInlineStyleDependency from "../dependencies/html/HtmlInlineStyleDependency.js" */
/** @import HtmlCssModuleDependency from "../dependencies/html/HtmlCssModuleDependency.js" */
/** @import WorkerDependency from "../dependencies/worker/WorkerDependency.js" */
/** @import WebAssemblyImportDependency from "../dependencies/wasm/WebAssemblyImportDependency.js" */
/** @import WebAssemblyExportImportedDependency from "../dependencies/wasm/WebAssemblyExportImportedDependency.js" */
/** @import ConsumeSharedFallbackDependency from "../sharing/ConsumeSharedFallbackDependency.js" */
/** @import ProvideForSharedDependency from "../sharing/ProvideForSharedDependency.js" */
/** @import ProvidedDependency from "../provide/ProvidedDependency.js" */
/** @import LocalModuleDependency from "../dependencies/amd/LocalModuleDependency.js" */
/** @import StaticExportsDependency from "../dependencies/core/StaticExportsDependency.js" */
/** @import LoaderImportDependency from "../loaders/LoaderImportDependency.js" */
/** @import CssIcssImportDependency from "../dependencies/css/CssIcssImportDependency.js" */
/** @import CssIcssExportDependency from "../dependencies/css/CssIcssExportDependency.js" */
/** @import ContextElementDependency from "../dependencies/context/ContextElementDependency.js" */
/** @import EntryDependency from "../entry/EntryDependency.js" */
/** @import CssImportDependency from "../dependencies/css/CssImportDependency.js" */
/** @import ESMImportDependency from "../dependencies/esm/ESMImportDependency.js" */
/** @import ImportDependency from "../dependencies/import/ImportDependency.js" */
/** @import ESMExportImportedSpecifierDependency from "../dependencies/esm/ESMExportImportedSpecifierDependency.js" */
/** @import ESMExportSpecifierDependency from "../dependencies/esm/ESMExportSpecifierDependency.js" */
/** @import ESMLiveExportDependency from "../dependencies/esm/ESMLiveExportDependency.js" */
/** @import ESMImportSideEffectDependency from "../dependencies/esm/ESMImportSideEffectDependency.js" */
/** @import DependenciesBlock from "./DependenciesBlock.js" */
/** @import Module, { SourceType } from "../module/Module.js" */
/** @import ModuleGraph from "./ModuleGraph.js" */
/**
 * @import ModuleGraphConnection, {
 * 	ConnectionState
 * } from "./ModuleGraphConnection.js"
 */
/** @import RuntimeTemplate from "../template/RuntimeTemplate.js" */
/** @import WebpackError from "../errors/WebpackError.js" */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import Hash from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import ModuleDependency from "../dependencies/core/ModuleDependency.js" */
/** @import { InlinedValue } from "../optimize/InlineExports.js" */
/**
 * Defines the update hash context type used by this module.
 * @typedef {object} UpdateHashContext
 * @property {ChunkGraph} chunkGraph
 * @property {RuntimeSpec} runtime
 * @property {RuntimeTemplate=} runtimeTemplate
 */

/**
 * Defines the source position type used by this module.
 * @typedef {object} SourcePosition
 * @property {number} line
 * @property {number=} column
 */

/**
 * Defines the real dependency location type used by this module.
 * @typedef {object} RealDependencyLocation
 * @property {SourcePosition} start
 * @property {SourcePosition=} end
 * @property {number=} index
 */

/**
 * Defines the synthetic dependency location type used by this module.
 * @typedef {object} SyntheticDependencyLocation
 * @property {string} name
 * @property {number=} index
 */

/** @typedef {SyntheticDependencyLocation | RealDependencyLocation} DependencyLocation */

/** @typedef {string} ExportInfoName */

/**
 * Defines the export spec type used by this module.
 * @typedef {object} ExportSpec
 * @property {ExportInfoName} name the name of the export
 * @property {boolean=} canMangle can the export be renamed (defaults to true)
 * @property {boolean=} terminalBinding is the export a terminal binding that should be checked for export star conflicts
 * @property {boolean=} isPure calling this export has no observable side effects
 * @property {(string | ExportSpec)[]=} exports nested exports
 * @property {ModuleGraphConnection=} from when reexported: from which module
 * @property {string[] | null=} export when reexported: from which export
 * @property {number=} priority when reexported: with which priority
 * @property {boolean=} hidden export is not visible, because another export blends over it
 * @property {InlinedValue=} inlined when set: the export binds to a small primitive constant eligible for inlining
 */

/** @typedef {Set<string>} ExportsSpecExcludeExports */

/**
 * Defines the exports spec type used by this module.
 * @typedef {object} ExportsSpec
 * @property {(string | ExportSpec)[] | true | null} exports exported names, true for unknown exports or null for no exports
 * @property {ExportsSpecExcludeExports=} excludeExports when exports = true, list of unaffected exports
 * @property {(Set<string> | null)=} hideExports list of maybe prior exposed, but now hidden exports
 * @property {Set<string>=} ambiguousExports names whose `export *` sources provide conflicting bindings, so they resolve to no binding
 * @property {ModuleGraphConnection=} from when reexported: from which module
 * @property {number=} priority when reexported: with which priority
 * @property {boolean=} canMangle can the export be renamed (defaults to true)
 * @property {boolean=} terminalBinding are the exports terminal bindings that should be checked for export star conflicts
 * @property {boolean=} isPure calling these exports has no observable side effects
 * @property {Module[]=} dependencies module on which the result depends on
 */

/**
 * Defines the referenced export type used by this module.
 * @typedef {object} ReferencedExport
 * @property {string[]} name name of the referenced export
 * @property {boolean=} canMangle when false, referenced export can not be mangled, defaults to true
 * @property {boolean=} canInline when false, the referenced export can not be substituted with an inlined literal at this site, defaults to true
 * @property {boolean=} written whether this site may replace the referenced export's value from outside its module; defaults to false for a named export and to true for the whole exports object, which escapes
 */

/** @typedef {string[][]} RawReferencedExports */
/**
 * @typedef {object} ReferencedCall
 * @property {string[]} names member path of the called method
 * @property {boolean} namespaceObjectAsContext whether the call observes its receiver through this
 */
/** @typedef {(string[] | ReferencedCall)[]} ReferencedSpecifiers */
/** @typedef {(string[] | ReferencedExport)[]} ReferencedExports */

/** @typedef {(moduleGraphConnection: ModuleGraphConnection, runtime: RuntimeSpec) => ConnectionState} GetConditionFn */

/**
 * Lazy barrel classification of a dependency within a side-effect-free module.
 * `LAZY_LOCAL_EXPORT`: locally provided export name (`lazyName`), requesting it requires no dependency.
 * `LAZY_NAMED_REEXPORT`: named re-export (`lazyName`) deferred until the export name is requested.
 * `LAZY_STAR_REEXPORT`: star re-export, deferred until an unknown name or all names are requested.
 * `LAZY_REEXPORT_SIDE_EFFECT`: evaluation of the module an `export ... from` names, deferred together with its re-exports.
 * `LAZY_IMPORT_DECLARATION`: import declaration, deferred while only re-exported names are requested.
 * @typedef {"local" | "id" | "*" | "@" | "import"} LazyRole
 */

/** @type {"local"} */
const LAZY_LOCAL_EXPORT = "local";
/** @type {"id"} */
const LAZY_NAMED_REEXPORT = "id";
/** @type {"*"} */
const LAZY_STAR_REEXPORT = "*";
/** @type {"@"} */
const LAZY_REEXPORT_SIDE_EFFECT = "@";
/** @type {"import"} */
const LAZY_IMPORT_DECLARATION = "import";

/**
 * The category used by dependencies created from ECMAScript module syntax.
 * @type {"esm"}
 */
const ESM_CATEGORY = "esm";

/** @type {symbol} */
const TRANSITIVE = Symbol("transitive");

const getIgnoredModule = memoize(() => {
	const RawModule = require("../module/RawModule");

	const module = new RawModule("/* (ignored) */", "ignored", "(ignored)");
	module.factoryMeta = { sideEffectFree: true };
	return module;
});

/**
 * The kinds a dependency can be, each naming the class `is(kind)` narrows to.
 * @typedef {{
 * "module-dependency": ModuleDependency,
 * "esm-import": ESMImportDependency,
 * provided: ProvidedDependency,
 * "dynamic-import": ImportDependency,
 * "esm-reexport": ESMExportImportedSpecifierDependency,
 * "esm-export-specifier": ESMExportSpecifierDependency,
 * "esm-live-export": ESMLiveExportDependency,
 * "esm-side-effect-import": ESMImportSideEffectDependency,
 * "css-import": CssImportDependency,
 * entry: EntryDependency,
 * "context-element": ContextElementDependency,
 * "esm-bare-side-effect-import": ESMImportBareSideEffectDependency,
 * "esm-import-specifier": ESMImportSpecifierDependency,
 * "esm-evaluated-import-specifier": ESMEvaluatedImportSpecifierDependency,
 * "esm-compatibility": ESMCompatibilityDependency,
 * "commonjs-require": CommonJsRequireDependency | CommonJsFullRequireDependency,
 * "commonjs-export-require": CommonJsExportRequireDependency,
 * url: URLDependency,
 * "import-meta-resolve": ImportMetaResolveDependency,
 * "css-url": CssUrlDependency,
 * "html-source": HtmlSourceDependency,
 * "html-entry": HtmlEntryDependency,
 * "html-inline-style": HtmlInlineStyleDependency,
 * "html-css-module": HtmlCssModuleDependency,
 * worker: WorkerDependency,
 * "webassembly-import": WebAssemblyImportDependency,
 * "webassembly-export-imported": WebAssemblyExportImportedDependency,
 * "sharing-request": ConsumeSharedFallbackDependency | ProvideForSharedDependency,
 * "local-module": LocalModuleDependency,
 * "static-exports": StaticExportsDependency,
 * "loader-import": LoaderImportDependency,
 * "css-icss-import": CssIcssImportDependency,
 * "css-icss-export": CssIcssExportDependency,
 * }} DependencyKinds
 */

class Dependency {
	constructor() {
		/** @type {Module | undefined} */
		this._parentModule = undefined;
		/** @type {DependenciesBlock | undefined} */
		this._parentDependenciesBlock = undefined;
		/** @type {number} */
		this._parentDependenciesBlockIndex = -1;
		// stays on base: also set on ContextDependency, which is not a ModuleDependency
		/** @type {boolean | undefined} */
		this.optional = false;
		/** @type {number} */
		this._locSL = 0;
		/** @type {number} */
		this._locSC = 0;
		/** @type {number} */
		this._locEL = 0;
		/** @type {number} */
		this._locEC = 0;
		/** @type {undefined | number} */
		this._locI = undefined;
		/** @type {undefined | string} */
		this._locN = undefined;
		/** @type {undefined | DependencyLocation} */
		this._loc = undefined;
	}

	/**
	 * Returns a display name for the type of dependency.
	 * @returns {string} a display name for the type of dependency
	 */
	get type() {
		return "unknown";
	}

	/**
	 * Returns a dependency category, typical categories are "commonjs", "amd", "esm".
	 * @returns {string} a dependency category, typical categories are "commonjs", "amd", "esm"
	 */
	get category() {
		return "unknown";
	}

	/**
	 * Returns the source type this dependency reads from the module it references:
	 * `javascript` for anything going through the module wrapper, `asset-url` for a
	 * bare url embedded into non-javascript output (css, html, a manifest).
	 * @returns {SourceType} the source type read from the referenced module
	 */
	get referencedSourceType() {
		return JAVASCRIPT_TYPE;
	}

	/**
	 * Returns location.
	 * @returns {DependencyLocation} location
	 */
	get loc() {
		if (this._loc !== undefined) return this._loc;

		/** @type {Partial<SyntheticDependencyLocation & RealDependencyLocation>} */
		const loc = {};

		if (this._locSL > 0) {
			loc.start = { line: this._locSL, column: this._locSC };
		}
		if (this._locEL > 0) {
			loc.end = { line: this._locEL, column: this._locEC };
		}
		if (this._locN !== undefined) {
			loc.name = this._locN;
		}
		if (this._locI !== undefined) {
			loc.index = this._locI;
		}

		return (this._loc = /** @type {DependencyLocation} */ (loc));
	}

	set loc(loc) {
		if ("start" in loc && typeof loc.start === "object") {
			this._locSL = loc.start.line || 0;
			this._locSC = loc.start.column || 0;
		} else {
			this._locSL = 0;
			this._locSC = 0;
		}
		if ("end" in loc && typeof loc.end === "object") {
			this._locEL = loc.end.line || 0;
			this._locEC = loc.end.column || 0;
		} else {
			this._locEL = 0;
			this._locEC = 0;
		}
		this._locI = "index" in loc ? loc.index : undefined;
		this._locN = "name" in loc ? loc.name : undefined;
		// Don't retain the passed object; `get loc` rebuilds it from the numbers
		// above on demand, so dependencies whose loc is never read hold 4 numbers
		// instead of a SourceLocation + two Position objects.
		this._loc = undefined;
	}

	/**
	 * Updates loc using the provided start line.
	 * @param {number} startLine start line
	 * @param {number} startColumn start column
	 * @param {number} endLine end line
	 * @param {number} endColumn end column
	 */
	setLoc(startLine, startColumn, endLine, endColumn) {
		this._locSL = startLine;
		this._locSC = startColumn;
		this._locEL = endLine;
		this._locEC = endColumn;
		this._locI = undefined;
		this._locN = undefined;
		this._loc = undefined;
	}

	/**
	 * Whether the dependency starts and ends where `loc` does, compared
	 * without building its `loc` object.
	 * @param {RealDependencyLocation} loc a location
	 * @returns {boolean} whether the dependency's start and end are those of `loc`
	 */
	isLocatedAt(loc) {
		const { start, end } = loc;
		if (this._locSL !== start.line || this._locSC !== start.column) {
			return false;
		}
		if (end === undefined) return this._locEL === 0;
		return this._locEL === end.line && this._locEC === end.column;
	}

	/**
	 * Updates loc from a source location plus an explicit index, without
	 * materializing the `loc` object (keeps `get loc` lazy). Replaces the
	 * `dep.loc = Object.create(loc); dep.loc.index = i` pattern, which both
	 * allocated a copy and stored the index outside the serialized fields.
	 * @param {DependencyLocation} loc source location (start/end/name read from it)
	 * @param {number} index dependency index within the statement
	 */
	setLocWithIndex(loc, index) {
		this.loc = loc;
		this._locI = index;
	}

	/**
	 * Compares two dependencies by source location for sorting a module's
	 * `dependencies`, without materializing the `loc` objects (`get loc` caches
	 * its result, so comparing through it would retain a location object on every
	 * sorted dependency). These dependencies always carry a real source position,
	 * so only start (line, column) and the within-statement index are compared; a
	 * dependency without an index sorts after one that has an index at the same
	 * position.
	 * @param {Dependency} a first dependency
	 * @param {Dependency} b second dependency
	 * @returns {-1 | 0 | 1} compare result
	 */
	static compareLocations(a, b) {
		if (a._locSL !== b._locSL) return a._locSL < b._locSL ? -1 : 1;
		if (a._locSC !== b._locSC) return a._locSC < b._locSC ? -1 : 1;
		const ai = a._locI;
		const bi = b._locI;
		if (ai === bi) return 0;
		if (ai === undefined) return 1;
		if (bi === undefined) return -1;
		return ai < bi ? -1 : 1;
	}

	/**
	 * Returns a request context.
	 * @returns {string | undefined} a request context
	 */
	getContext() {
		return undefined;
	}

	/**
	 * Returns whether this dependency is of the given kind; a subclass is every kind its parent is.
	 * @template {keyof DependencyKinds} K
	 * @param {K} kind a dependency kind
	 * @returns {this is DependencyKinds[K]} true when this dependency is of that kind
	 */
	is(kind) {
		return /** @type {typeof Dependency} */ (this.constructor).KINDS.has(kind);
	}

	/**
	 * Returns an identifier to merge equal requests.
	 * @returns {string | null} an identifier to merge equal requests
	 */
	getResourceIdentifier() {
		return null;
	}

	/**
	 * Could affect referencing module.
	 * @returns {boolean | typeof TRANSITIVE} true, when changes to the referenced module could affect the referencing module; TRANSITIVE, when changes to the referenced module could affect referencing modules of the referencing module
	 */
	couldAffectReferencingModule() {
		return TRANSITIVE;
	}

	/**
	 * Returns the export name this dependency requests from its target module (lazy barrel optimization).
	 * @returns {string | true | null} export name, true for all exports, null for none
	 */
	get forwardId() {
		// unknown dependency types conservatively request all exports
		return true;
	}

	/**
	 * Returns how this dependency may be deferred when its parent module is side-effect-free (lazy barrel optimization).
	 * @returns {LazyRole | null} lazy classification, null when it must be processed eagerly
	 */
	get lazyRole() {
		return null;
	}

	/**
	 * Returns the export name for a `LAZY_LOCAL_EXPORT`/`LAZY_NAMED_REEXPORT` classification (lazy barrel optimization).
	 * @returns {string | null} export name, null when not applicable
	 */
	get lazyName() {
		return null;
	}

	/**
	 * Returns the referenced module and export
	 * @deprecated
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {never} throws error
	 */
	getReference(moduleGraph) {
		throw new Error(
			"Dependency.getReference was removed in favor of Dependency.getReferencedExports, ModuleGraph.getModule, ModuleGraph.getConnection(), and ModuleGraphConnection.getActiveState(runtime)"
		);
	}

	/**
	 * Returns list of exports referenced by this dependency
	 * @param {ModuleGraph} moduleGraph module graph
	 * @param {RuntimeSpec} runtime the runtime for which the module is analysed
	 * @returns {ReferencedExports} referenced exports
	 */
	getReferencedExports(moduleGraph, runtime) {
		return Dependency.EXPORTS_OBJECT_REFERENCED;
	}

	/**
	 * Returns function to determine if the connection is active.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {null | false | GetConditionFn} function to determine if the connection is active
	 */
	getCondition(moduleGraph) {
		return null;
	}

	/**
	 * Returns the exported names
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {ExportsSpec | undefined} export names
	 */
	getExports(moduleGraph) {
		return undefined;
	}

	/**
	 * Returns warnings.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} warnings
	 */
	getWarnings(moduleGraph) {
		return null;
	}

	/**
	 * Returns errors.
	 * @param {ModuleGraph} moduleGraph module graph
	 * @returns {WebpackError[] | null | undefined} errors
	 */
	getErrors(moduleGraph) {
		return null;
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash to be updated
	 * @param {UpdateHashContext} context context
	 * @returns {void}
	 */
	updateHash(hash, context) {}

	/**
	 * implement this method to allow the occurrence order plugin to count correctly
	 * @returns {number} count how often the id is used in this dependency
	 */
	getNumberOfIdOccurrences() {
		return 1;
	}

	/**
	 * Gets module evaluation side effects state.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {ConnectionState} how this dependency connects the module to referencing modules
	 */
	getModuleEvaluationSideEffectsState(moduleGraph) {
		return true;
	}

	/**
	 * Creates an ignored module.
	 * @param {string} context context directory
	 * @returns {Module} ignored module
	 */
	createIgnoredModule(context) {
		return getIgnoredModule();
	}

	/**
	 * Returns true if this dependency can be concatenated
	 * @param {boolean} concatenateCommonJsModules whether optimization.concatenateModules.commonjs is enabled
	 * @param {Module | null=} module the module this dependency resolved to
	 * @returns {boolean} true if this dependency can be concatenated
	 */
	canConcatenate(concatenateCommonJsModules, module) {
		return false;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize({ write }) {
		write(this.optional);
		write(this._locSL);
		write(this._locSC);
		write(this._locEL);
		write(this._locEC);
		write(this._locI);
		write(this._locN);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 */
	deserialize(context) {
		// A subclass reads its own fields first; this class's fields close the stream.
		const c0 =
			/** @type {ObjectDeserializerContext<[Dependency["optional"], number, number, number, number, Dependency["_locI"], Dependency["_locN"]]>} */
			(context);
		this.optional = c0.read();
		const c1 = c0.rest;
		this._locSL = c1.read();
		const c2 = c1.rest;
		this._locSC = c2.read();
		const c3 = c2.rest;
		this._locEL = c3.read();
		const c4 = c3.rest;
		this._locEC = c4.read();
		const c5 = c4.rest;
		this._locI = c5.read();
		this._locN = c5.rest.read();
	}
}

/** @type {RawReferencedExports} */
Dependency.NO_EXPORTS_REFERENCED = [];
/** @type {RawReferencedExports} */
Dependency.EXPORTS_OBJECT_REFERENCED = [[]];
// Like EXPORTS_OBJECT_REFERENCED, but the reference can be rendered as a
// decoupled namespace object, so the module's exports stay mangleable.
// Same shape as EXPORTS_OBJECT_REFERENCED; only distinguished by identity.
/** @type {RawReferencedExports} */
Dependency.EXPORTS_OBJECT_REFERENCED_MANGLEABLE = [[]];

// TODO in the next major release: remove
Object.defineProperty(Dependency.prototype, "module", {
	/**
	 * Returns throws.
	 * @deprecated
	 * @returns {void} throws
	 */
	get() {
		throw new Error(
			"module property was removed from Dependency (use compilation.moduleGraph.getModule(dependency) instead)"
		);
	},

	/**
	 * Updates module.
	 * @deprecated
	 * @returns {never} throws
	 */
	set() {
		throw new Error(
			"module property was removed from Dependency (use compilation.moduleGraph.updateModule(dependency, module) instead)"
		);
	}
});

/**
 * Returns true if the dependency is a low priority dependency.
 * @param {Dependency} dependency dep
 * @returns {boolean} true if the dependency is a low priority dependency
 */
Dependency.isLowPriorityDependency = (dependency) =>
	/** @type {ModuleDependency} */ (dependency).sourceOrder === Infinity;

// TODO in the next major release: call canConcatenate() directly on the dependency instance instead of using this static method.
/**
 * Returns true if the dependency can be concatenated (scope hoisting).
 * @param {Dependency} dependency dep
 * @param {boolean} concatenateCommonJsModules whether optimization.concatenateModules.commonjs is enabled
 * @param {Module | null=} module the module the dependency resolved to
 * @returns {boolean} true if this dependency supports concatenation
 */
Dependency.canConcatenate = (
	dependency,
	concatenateCommonJsModules,
	module
) => {
	if (typeof dependency.canConcatenate === "function") {
		return dependency.canConcatenate(concatenateCommonJsModules, module);
	}
	return false;
};

// TODO in the next major release: remove
Object.defineProperty(Dependency.prototype, "disconnect", {
	/**
	 * Returns throws.
	 * @deprecated
	 * @returns {void} throws
	 */
	get() {
		throw new Error(
			"disconnect was removed from Dependency (Dependency no longer carries graph specific information)"
		);
	}
});

Dependency.TRANSITIVE = TRANSITIVE;
Dependency.LAZY_LOCAL_EXPORT = LAZY_LOCAL_EXPORT;
Dependency.LAZY_NAMED_REEXPORT = LAZY_NAMED_REEXPORT;
Dependency.LAZY_STAR_REEXPORT = LAZY_STAR_REEXPORT;
Dependency.LAZY_REEXPORT_SIDE_EFFECT = LAZY_REEXPORT_SIDE_EFFECT;
Dependency.LAZY_IMPORT_DECLARATION = LAZY_IMPORT_DECLARATION;
Dependency.ESM_CATEGORY = ESM_CATEGORY;

/** @type {Set<keyof DependencyKinds>} */
Dependency.KINDS = new Set();

module.exports = Dependency;
