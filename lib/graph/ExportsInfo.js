/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ImportPhaseUtils } = require("../dependencies/core/ImportPhase");
const {
	InlinedUsedName,
	isInlinedUsedName
} = require("../optimize/InlineExports");
const { equals } = require("../util/ArrayHelpers");
const SortableSet = require("../util/SortableSet");
const makeSerializable = require("../util/makeSerializable");
const { isInteropDefault } = require("./interopIds");

/**
 * @import Dependency, {
 * 	ExportInfoName,
 * 	ExportsSpecExcludeExports
 * } from "./Dependency.js"
 */
/** @import ESMImportDependency from "../dependencies/esm/ESMImportDependency.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "./ModuleGraph.js" */
/** @import ModuleGraphConnection from "./ModuleGraphConnection.js" */
/** @import { InlinedValue } from "../optimize/InlineExports.js" */
/** @typedef {[RestoreProvidedDataExports[], ExportInfo["provided"], ExportInfo["canMangleProvide"], ExportInfo["terminalBinding"]]} RestoreProvidedDataTuple */
/** @typedef {GenericObjectDeserializerContext<RestoreProvidedDataTuple>} ObjectDeserializerContext */
/** @typedef {GenericObjectSerializerContext<RestoreProvidedDataTuple>} ObjectSerializerContext */
/** @import Hash from "../util/Hash.js" */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { ObjectDeserializerContext as GenericObjectDeserializerContext, ObjectSerializerContext as GenericObjectSerializerContext } from "../serialization/ObjectMiddleware.js" */

/** @typedef {typeof UsageState.OnlyPropertiesUsed | typeof UsageState.NoInfo | typeof UsageState.Unknown | typeof UsageState.Used} RuntimeUsageStateType */
/** @typedef {typeof UsageState.Unused | RuntimeUsageStateType} UsageStateType */

/** @typedef {Map<string, RuntimeUsageStateType>} UsedInRuntime */
/** @typedef {{ module: Module, connection: ModuleGraphConnection, export: ExportInfoName[], deferred: boolean }} FoundTargetItem */
/** @typedef {{ module: Module, connection: ModuleGraphConnection, export: ExportInfoName[] | undefined }} TargetItemWithConnection */
/** @typedef {(target: TargetItemWithConnection) => boolean} ResolveTargetFilter */
/** @typedef {(module: Module) => boolean} ValidTargetModuleFilter */
/** @typedef {{ connection: ModuleGraphConnection, export: ExportInfoName[], priority: number }} TargetItem */
/** @typedef {Map<Dependency | undefined, TargetItem>} Target */

/** @typedef {string | InlinedUsedName | null} ExportInfoUsedName */
/** @typedef {boolean | null} ExportInfoProvided */

/** @typedef {Map<ExportInfoName, ExportInfo>} Exports */
/** @typedef {string | string[] | InlinedUsedName | false} UsedName */
/** @typedef {Set<ExportInfo>} AlreadyVisitedExportInfo */
/**
 * An ordinary object can have keys webpack doesn't know. The `default` of an
 * interop namespace is such an object.
 * @typedef {"object" | "interop-namespace"} ValueKind
 */

/**
 * Defines the restore provided data exports type used by this module.
 * @typedef {object} RestoreProvidedDataExports
 * @property {ExportInfoName} name
 * @property {ExportInfo["provided"]} provided
 * @property {ExportInfo["canMangleProvide"]} canMangleProvide
 * @property {ExportInfo["canInlineProvide"]=} canInlineProvide
 * @property {ExportInfo["terminalBinding"]} terminalBinding
 * @property {ExportInfo["pureProvide"]=} pureProvide
 * @property {RestoreProvidedData | undefined} exportsInfo
 */

const UsageState = Object.freeze({
	Unused: /** @type {0} */ (0),
	OnlyPropertiesUsed: /** @type {1} */ (1),
	NoInfo: /** @type {2} */ (2),
	Unknown: /** @type {3} */ (3),
	Used: /** @type {4} */ (4)
});

const RETURNS_TRUE = () => true;

/**
 * Condition for `setUsedConditionally`, hoisted so no closure is made per call.
 * @param {UsageStateType} used usage state
 * @returns {boolean} true, when the export is unused
 */
const isUnused = (used) => used === UsageState.Unused;

/**
 * Condition for `setUsedConditionally`, hoisted so no closure is made per call.
 * @param {UsageStateType} used usage state
 * @returns {boolean} true, when the usage is less than unknown
 */
const isBelowUnknown = (used) => used < UsageState.Unknown;

/**
 * Sets the usage of one runtime in a per-runtime usage map.
 * @param {UsedInRuntime} usedInRuntime usage per runtime
 * @param {string} runtime the runtime
 * @param {UsageStateType} newValue new usage state
 * @param {((condition: UsageStateType) => boolean) | undefined} condition only set when it holds for the old value
 * @returns {boolean} true, when the usage changed
 */
const setUsedInRuntime = (usedInRuntime, runtime, newValue, condition) => {
	/** @type {UsageStateType | undefined} */
	let oldValue = usedInRuntime.get(runtime);
	if (oldValue === undefined) oldValue = UsageState.Unused;
	if (newValue === oldValue) return false;
	if (condition !== undefined && !condition(oldValue)) return false;
	if (newValue === UsageState.Unused) {
		usedInRuntime.delete(runtime);
	} else {
		usedInRuntime.set(runtime, newValue);
	}
	return true;
};

/**
 * Creates a per-runtime usage map holding one usage state for every runtime.
 * @param {Exclude<RuntimeSpec, undefined>} runtime the runtime
 * @param {RuntimeUsageStateType} value usage state
 * @returns {UsedInRuntime} usage per runtime
 */
const createUsedInRuntime = (runtime, value) => {
	/** @type {UsedInRuntime} */
	const usedInRuntime = new Map();
	if (typeof runtime === "string") {
		usedInRuntime.set(runtime, value);
	} else {
		for (const name of runtime) usedInRuntime.set(name, value);
	}
	return usedInRuntime;
};

// Shared empty visited-set for `findTarget`: `_findTarget` only reads
// `alreadyVisited` (`.has`), never mutates it, so a fresh `new Set()` per call
// is pure churn on the per-export reexport hot path. Must stay never-mutated.
/** @type {Set<ExportInfo>} */
const EMPTY_VISITED = new Set();

// Shared while an exportsInfo owns no exports: 1035 of 2243 modules on a
// production build of webpack itself, and a Map costs 184 bytes even empty.
// The two `set` sites swap in a real Map. Must stay never-mutated.
/** @type {Exports} */
const NO_OWN_EXPORTS = new Map();

const CIRCULAR = Symbol("circular target");

// bit layout of ExportInfo._inlineFlags
const INLINE_USE_TRUE = 1;
const INLINE_USE_FALSE = 2;
const INLINE_USE_MASK = 3;
const PURE_PROVIDE_FLAG = 4;
const WRITTEN_USE_FLAG = 8;
const OBJECT_VALUE_FLAG = 16;
const INTEROP_NAMESPACE_VALUE_FLAG = 32;
const VALUE_KIND_MASK = 48;

class RestoreProvidedData {
	/**
	 * Creates an instance of RestoreProvidedData.
	 * @param {RestoreProvidedDataExports[]} exports exports
	 * @param {ExportInfo["provided"]} otherProvided other provided
	 * @param {ExportInfo["canMangleProvide"]} otherCanMangleProvide other can mangle provide
	 * @param {ExportInfo["terminalBinding"]} otherTerminalBinding other terminal binding
	 */
	constructor(
		exports,
		otherProvided,
		otherCanMangleProvide,
		otherTerminalBinding
	) {
		/** @type {RestoreProvidedDataExports[]} */
		this.exports = exports;
		/** @type {ExportInfoProvided | undefined} */
		this.otherProvided = otherProvided;
		/** @type {boolean | undefined} */
		this.otherCanMangleProvide = otherCanMangleProvide;
		/** @type {boolean} */
		this.otherTerminalBinding = otherTerminalBinding;
	}

	/**
	 * Serializes this instance into the provided serializer context.
	 * @param {ObjectSerializerContext} context context
	 */
	serialize(context) {
		context
			.write(this.exports)
			.write(this.otherProvided)
			.write(this.otherCanMangleProvide)
			.write(this.otherTerminalBinding);
	}

	/**
	 * Restores this instance from the provided deserializer context.
	 * @param {ObjectDeserializerContext} context context
	 * @returns {RestoreProvidedData} RestoreProvidedData
	 */
	static deserialize(context) {
		const exports = context.read();
		const c1 = context.rest;
		const otherProvided = c1.read();
		const c2 = c1.rest;
		const otherCanMangleProvide = c2.read();
		const c3 = c2.rest;
		const otherTerminalBinding = c3.read();
		return new RestoreProvidedData(
			exports,
			otherProvided,
			otherCanMangleProvide,
			otherTerminalBinding
		);
	}
}

makeSerializable(
	RestoreProvidedData,
	[
		"webpack/lib/graph/ModuleGraph",
		// TODO in the next major release: remove, it restores caches written
		// before this moved into lib/graph/
		"webpack/lib/ModuleGraph"
	],
	"RestoreProvidedData"
);

class ExportsInfo {
	constructor() {
		/** @type {Exports} */
		this._exports = NO_OWN_EXPORTS;

		// WHY: a fallback entry for the unlisted exports, in two roles - the factory
		// template `getExportInfo` extends with `new ExportInfo(name, this)`, and the
		// flag for whether this exportsInfo can be statically analyzed at all.
		// Its reachable `used` values:
		// - NoInfo: no use analysis yet (`optimization#usedExports` off), or used
		//   without info
		// - Unused: analyzed, no unlisted export needed
		// - Unknown: used in an unknown way
		// - Used/OnlyPropertiesUsed: never reached
		// Its reachable `provided` values:
		// - undefined: provision not determined yet
		// - false: determined, no unlisted export is provided
		// - null: only runtime knows (dynamic or unknown exports)
		// - true: never reached
		/** @type {ExportInfo} */
		this._otherExportsInfo = new ExportInfo(null);
		/** @type {ExportInfo} */
		this._sideEffectsOnlyInfo = new ExportInfo("*side effects only*");
		/** @type {boolean} */
		this._exportsAreOrdered = false;
		/** @type {ExportsInfo=} */
		this._redirectTo = undefined;
		// fast-path flag for hasInlinedUsedName; set by InlineExportsPlugin
		/** @type {boolean} */
		this._hasInlinedExports = false;
		/** @type {Set<ExportInfoName> | undefined} */
		this._ambiguousExports = undefined;
	}

	/**
	 * Names the module's `export *` sources provide with conflicting bindings.
	 * They resolve to no binding, and so does any `export *` of this module.
	 * @returns {ReadonlySet<ExportInfoName> | undefined} ambiguous names, or nothing when there are none
	 */
	get ambiguousExports() {
		return this._ambiguousExports;
	}

	/**
	 * Records that a name is ambiguous among the module's `export *` sources.
	 * @param {ExportInfoName} name name of the export
	 * @returns {boolean} true, when the name was not recorded as ambiguous before
	 */
	addAmbiguousExport(name) {
		if (this._ambiguousExports === undefined) {
			this._ambiguousExports = new Set();
		} else if (this._ambiguousExports.has(name)) {
			return false;
		}
		this._ambiguousExports.add(name);
		return true;
	}

	/**
	 * Records that an owned export got an inlined used name.
	 * @returns {void}
	 */
	markInlinedExports() {
		this._hasInlinedExports = true;
	}

	/**
	 * Gets owned exports.
	 * @returns {Iterable<ExportInfo>} all owned exports in any order
	 */
	get ownedExports() {
		return this._exports.values();
	}

	/**
	 * Gets ordered owned exports.
	 * @returns {Iterable<ExportInfo>} all owned exports in order
	 */
	get orderedOwnedExports() {
		if (!this._exportsAreOrdered) {
			this._sortExports();
		}
		return this._exports.values();
	}

	/**
	 * Returns all exports in any order.
	 * @returns {Iterable<ExportInfo>} all exports in any order
	 */
	get exports() {
		if (this._redirectTo !== undefined) {
			const map = new Map(this._redirectTo._exports);
			for (const [key, value] of this._exports) {
				map.set(key, value);
			}
			return map.values();
		}
		return this._exports.values();
	}

	/**
	 * Gets ordered exports.
	 * @returns {Iterable<ExportInfo>} all exports in order
	 */
	get orderedExports() {
		if (!this._exportsAreOrdered) {
			this._sortExports();
		}
		if (this._redirectTo !== undefined) {
			/** @type {Exports} */
			const map = new Map(
				Array.from(this._redirectTo.orderedExports, (item) => [item.name, item])
			);
			for (const [key, value] of this._exports) {
				map.set(key, value);
			}
			// sorting should be pretty fast as map contains
			// a lot of presorted items
			this._sortExportsMap(map);
			return map.values();
		}
		return this._exports.values();
	}

	/**
	 * Gets other exports info.
	 * @returns {ExportInfo} the export info of unlisted exports
	 */
	get otherExportsInfo() {
		if (this._redirectTo !== undefined) {
			return this._redirectTo.otherExportsInfo;
		}
		return this._otherExportsInfo;
	}

	/**
	 * Processes the provided export.
	 * @param {Exports} exports exports
	 * @private
	 */
	_sortExportsMap(exports) {
		if (exports.size > 1) {
			/** @type {ExportInfoName[]} */
			const namesInOrder = Array.from(exports.values(), (entry) => entry.name);
			namesInOrder.sort();
			let i = 0;
			for (const entry of exports.values()) {
				const name = namesInOrder[i];
				if (entry.name !== name) break;
				i++;
			}
			for (; i < namesInOrder.length; i++) {
				const name = namesInOrder[i];
				const correctEntry = /** @type {ExportInfo} */ (exports.get(name));
				exports.delete(name);
				exports.set(name, correctEntry);
			}
		}
	}

	_sortExports() {
		this._sortExportsMap(this._exports);
		this._exportsAreOrdered = true;
	}

	/**
	 * Sets redirect named to.
	 * @param {ExportsInfo | undefined} exportsInfo exports info
	 * @returns {boolean} result
	 */
	setRedirectNamedTo(exportsInfo) {
		if (this._redirectTo === exportsInfo) return false;
		this._redirectTo = exportsInfo;
		return true;
	}

	setHasProvideInfo() {
		for (const exportInfo of this._exports.values()) {
			exportInfo.setHasProvideInfo();
		}
		if (this._redirectTo !== undefined) {
			this._redirectTo.setHasProvideInfo();
		} else {
			this._otherExportsInfo.setHasProvideInfo();
		}
	}

	/**
	 * Resets provide-side info so FlagDependencyExports can recompute it on an
	 * incremental rebuild against the persisted module graph (which otherwise
	 * keeps exports removed by the rebuild, since the plugin only merges).
	 * @returns {void}
	 */
	_resetProvidedExports() {
		for (const exportInfo of this._exports.values()) {
			exportInfo._resetProvideInfo();
		}
		this._redirectTo = undefined;
		this._otherExportsInfo._resetProvideInfo();
	}

	/**
	 * Resets the use-side info to the undetermined state so FlagDependencyUsage
	 * can re-trace usage on an incremental rebuild. The persisted graph keeps a
	 * module marked "used", which stops the trace re-queuing it, so exports newly
	 * used by a changed importer would never be flagged.
	 * @returns {void}
	 */
	_resetUsedExports() {
		for (const exportInfo of this._exports.values()) {
			exportInfo._resetUseInfo();
		}
		this._sideEffectsOnlyInfo._resetUseInfo();
		// every InlinedUsedName was just cleared, so drop the fast-path flag
		this._hasInlinedExports = false;
		// never follow _redirectTo: it points into another module's exports info
		// (FlagDependencyExports targets), whose own reset/re-trace owns that state
		this._otherExportsInfo._resetUseInfo();
	}

	setHasUseInfo() {
		for (const exportInfo of this._exports.values()) {
			exportInfo.setHasUseInfo();
		}
		this._sideEffectsOnlyInfo.setHasUseInfo();
		// never follow _redirectTo: FlagDependencyUsage initializes the target with
		// its own module, and a re-export cycle of redirects would never return
		if (this._redirectTo === undefined) {
			this._otherExportsInfo.setHasUseInfo();
		}
	}

	/**
	 * Gets own export info.
	 * @param {ExportInfoName} name export name
	 * @returns {ExportInfo} export info for this name
	 */
	getOwnExportInfo(name) {
		const info = this._exports.get(name);
		if (info !== undefined) return info;
		return this._createOwnExportInfo(name);
	}

	/**
	 * Adds an export info this exportsInfo owns, allocating its map for the first.
	 * @param {ExportInfoName} name export name
	 * @returns {ExportInfo} the new export info
	 * @private
	 */
	_createOwnExportInfo(name) {
		const newInfo = new ExportInfo(name, this._otherExportsInfo);
		if (this._exports === NO_OWN_EXPORTS) this._exports = new Map();
		this._exports.set(name, newInfo);
		this._exportsAreOrdered = false;
		return newInfo;
	}

	/**
	 * Returns export info for this name.
	 * @param {ExportInfoName} name export name
	 * @returns {ExportInfo} export info for this name
	 */
	getExportInfo(name) {
		const info = this._exports.get(name);
		if (info !== undefined) return info;
		if (this._redirectTo !== undefined) {
			return this._redirectTo.getExportInfo(name);
		}
		return this._createOwnExportInfo(name);
	}

	/**
	 * Gets read only export info.
	 * @param {ExportInfoName} name export name
	 * @returns {ExportInfo} export info for this name
	 */
	getReadOnlyExportInfo(name) {
		const info = this._exports.get(name);
		if (info !== undefined) return info;
		if (this._redirectTo !== undefined) {
			return this._redirectTo.getReadOnlyExportInfo(name);
		}
		return this._otherExportsInfo;
	}

	/**
	 * Gets read only export info recursive.
	 * @param {ExportInfoName[]} name export name
	 * @returns {ExportInfo | undefined} export info for this name
	 */
	getReadOnlyExportInfoRecursive(name) {
		/** @type {ExportsInfo} */
		let exportsInfo = this;
		const last = name.length - 1;
		for (let i = 0; ; i++) {
			const exportInfo = exportsInfo.getReadOnlyExportInfo(name[i]);
			if (i === last) return exportInfo;
			if (!exportInfo.exportsInfo) return;
			exportsInfo = exportInfo.exportsInfo;
		}
	}

	/**
	 * Gets nested exports info.
	 * @param {ExportInfoName[]=} name the export name
	 * @returns {ExportsInfo | undefined} the nested exports info
	 */
	getNestedExportsInfo(name) {
		if (Array.isArray(name) && name.length > 0) {
			/** @type {ExportsInfo} */
			let exportsInfo = this;
			for (let i = 0; i < name.length; i++) {
				const info = exportsInfo.getReadOnlyExportInfo(name[i]);
				if (!info.exportsInfo) return;
				exportsInfo = info.exportsInfo;
			}
			return exportsInfo;
		}
		return this;
	}

	/**
	 * Sets unknown exports provided.
	 * @param {boolean=} canMangle true, if exports can still be mangled (defaults to false)
	 * @param {ExportsSpecExcludeExports=} excludeExports list of unaffected exports
	 * @param {Dependency=} targetKey use this as key for the target
	 * @param {ModuleGraphConnection=} targetModule set this module as target
	 * @param {number=} priority priority
	 * @returns {boolean} true, if this call changed something
	 */
	setUnknownExportsProvided(
		canMangle,
		excludeExports,
		targetKey,
		targetModule,
		priority
	) {
		let changed = false;
		for (const name of excludeExports || []) {
			// Make sure these entries exist, so they can get different info
			this.getExportInfo(name);
		}
		for (const exportInfo of this._exports.values()) {
			if (!canMangle && exportInfo.canMangleProvide !== false) {
				exportInfo.canMangleProvide = false;
				changed = true;
			}
			if (excludeExports && excludeExports.has(exportInfo.name)) continue;
			if (exportInfo.provided !== true && exportInfo.provided !== null) {
				exportInfo.provided = null;
				changed = true;
			}
			if (targetKey) {
				exportInfo.setTarget(
					targetKey,
					/** @type {ModuleGraphConnection} */
					(targetModule),
					[exportInfo.name],
					-1
				);
			}
		}
		if (this._redirectTo !== undefined) {
			if (
				this._redirectTo.setUnknownExportsProvided(
					canMangle,
					excludeExports,
					targetKey,
					targetModule,
					priority
				)
			) {
				changed = true;
			}
		} else {
			if (
				this._otherExportsInfo.provided !== true &&
				this._otherExportsInfo.provided !== null
			) {
				this._otherExportsInfo.provided = null;
				changed = true;
			}
			if (!canMangle && this._otherExportsInfo.canMangleProvide !== false) {
				this._otherExportsInfo.canMangleProvide = false;
				changed = true;
			}
			if (targetKey) {
				this._otherExportsInfo.setTarget(
					targetKey,
					/** @type {ModuleGraphConnection} */ (targetModule),
					undefined,
					priority
				);
			}
		}
		return changed;
	}

	/**
	 * Sets used in unknown way.
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {boolean=} written whether the exports object escapes to code that may write it, defaults to true
	 * @returns {boolean} true, when something changed
	 */
	setUsedInUnknownWay(runtime, written = true) {
		let changed = false;
		for (const exportInfo of this._exports.values()) {
			if (exportInfo.setUsedInUnknownWay(runtime, written)) {
				changed = true;
			}
		}
		if (this._redirectTo !== undefined) {
			if (this._redirectTo.setUsedInUnknownWay(runtime, written)) {
				changed = true;
			}
		} else if (this._otherExportsInfo.setUsedInUnknownWay(runtime, written)) {
			changed = true;
		}
		return changed;
	}

	/**
	 * Sets used without info.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, when something changed
	 */
	setUsedWithoutInfo(runtime) {
		let changed = false;
		for (const exportInfo of this._exports.values()) {
			if (exportInfo.setUsedWithoutInfo(runtime)) {
				changed = true;
			}
		}
		if (this._redirectTo !== undefined) {
			if (this._redirectTo.setUsedWithoutInfo(runtime)) {
				changed = true;
			}
		} else if (this._otherExportsInfo.setUsedWithoutInfo(runtime)) {
			changed = true;
		}
		return changed;
	}

	/**
	 * Sets all known exports used.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, when something changed
	 */
	setAllKnownExportsUsed(runtime) {
		let changed = false;
		for (const exportInfo of this._exports.values()) {
			if (!exportInfo.provided) continue;
			if (exportInfo.setUsed(UsageState.Used, runtime)) {
				changed = true;
			}
		}
		return changed;
	}

	/**
	 * Sets used for side effects only.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, when something changed
	 */
	setUsedForSideEffectsOnly(runtime) {
		return this._sideEffectsOnlyInfo.setUsedConditionally(
			isUnused,
			UsageState.Used,
			runtime
		);
	}

	/**
	 * Checks whether this exports info is used.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, when the module exports are used in any way
	 */
	isUsed(runtime) {
		if (this._redirectTo !== undefined) {
			if (this._redirectTo.isUsed(runtime)) {
				return true;
			}
		} else if (this._otherExportsInfo.getUsed(runtime) !== UsageState.Unused) {
			return true;
		}
		for (const exportInfo of this._exports.values()) {
			if (exportInfo.getUsed(runtime) !== UsageState.Unused) {
				return true;
			}
		}
		return false;
	}

	/**
	 * Checks whether this exports info is module used.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {boolean} true, when the module is used in any way
	 */
	isModuleUsed(runtime) {
		if (this.isUsed(runtime)) return true;
		if (this._sideEffectsOnlyInfo.getUsed(runtime) !== UsageState.Unused) {
			return true;
		}
		return false;
	}

	/**
	 * Returns set of used exports, or true (when namespace object is used), or false (when unused), or null (when unknown).
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {SortableSet<ExportInfoName, never> | boolean | null} set of used exports, or true (when namespace object is used), or false (when unused), or null (when unknown)
	 */
	getUsedExports(runtime) {
		switch (this._otherExportsInfo.getUsed(runtime)) {
			case UsageState.NoInfo:
				return null;
			case UsageState.Unknown:
			case UsageState.OnlyPropertiesUsed:
			case UsageState.Used:
				return true;
		}

		/** @type {ExportInfoName[]} */
		const array = [];
		if (!this._exportsAreOrdered) this._sortExports();
		for (const exportInfo of this._exports.values()) {
			switch (exportInfo.getUsed(runtime)) {
				case UsageState.NoInfo:
					return null;
				case UsageState.Unknown:
					return true;
				case UsageState.OnlyPropertiesUsed:
				case UsageState.Used:
					array.push(exportInfo.name);
			}
		}
		if (this._redirectTo !== undefined) {
			const inner = this._redirectTo.getUsedExports(runtime);
			if (inner === null) return null;
			if (inner === true) return true;
			if (inner !== false) {
				for (const item of inner) {
					array.push(item);
				}
			}
		}
		if (array.length === 0) {
			switch (this._sideEffectsOnlyInfo.getUsed(runtime)) {
				case UsageState.NoInfo:
					return null;
				case UsageState.Unused:
					return false;
			}
		}
		return new SortableSet(array);
	}

	/**
	 * Gets provided exports.
	 * @returns {null | true | ExportInfoName[]} list of exports when known
	 */
	getProvidedExports() {
		switch (this._otherExportsInfo.provided) {
			case undefined:
				return null;
			case null:
				return true;
			case true:
				return true;
		}

		/** @type {ExportInfoName[]} */
		const array = [];
		if (!this._exportsAreOrdered) this._sortExports();
		for (const exportInfo of this._exports.values()) {
			switch (exportInfo.provided) {
				case undefined:
					return null;
				case null:
					return true;
				case true:
					array.push(exportInfo.name);
			}
		}
		if (this._redirectTo !== undefined) {
			const inner = this._redirectTo.getProvidedExports();
			if (inner === null) return null;
			if (inner === true) return true;
			const seen = new Set(array);
			for (const item of inner) {
				if (!seen.has(item)) {
					array.push(item);
				}
			}
		}
		return array;
	}

	/**
	 * Gets relevant exports.
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {ExportInfo[]} exports that are relevant (not unused and potential provided)
	 */
	getRelevantExports(runtime) {
		/** @type {ExportInfo[]} */
		const list = [];
		for (const exportInfo of this._exports.values()) {
			const used = exportInfo.getUsed(runtime);
			if (used === UsageState.Unused) continue;
			if (exportInfo.provided === false) continue;
			list.push(exportInfo);
		}
		if (this._redirectTo !== undefined) {
			for (const exportInfo of this._redirectTo.getRelevantExports(runtime)) {
				if (!this._exports.has(exportInfo.name)) list.push(exportInfo);
			}
		}
		if (
			this._otherExportsInfo.provided !== false &&
			this._otherExportsInfo.getUsed(runtime) !== UsageState.Unused
		) {
			list.push(this._otherExportsInfo);
		}
		return list;
	}

	/**
	 * Checks whether this exports info is export provided.
	 * @param {ExportInfoName | ExportInfoName[]} name the name of the export
	 * @returns {boolean | undefined | null} if the export is provided
	 */
	isExportProvided(name) {
		if (Array.isArray(name)) {
			/** @type {ExportsInfo} */
			let exportsInfo = this;
			const last = name.length - 1;
			/** @type {ValueKind | undefined} */
			let kind;
			for (let i = 0; ; i++) {
				if (kind === "interop-namespace" && name[i] === "default") {
					// `default` is the whole object `exportsInfo` describes
					if (i === last) return true;
					kind = "object";
					continue;
				}
				const info = exportsInfo.getReadOnlyExportInfo(name[i]);
				if (info.exportsInfo && i < last) {
					exportsInfo = info.exportsInfo;
					// what an object holds is an object too, unless it's a re-export
					if (info._target !== undefined || kind !== "object") {
						kind = info.valueKind;
					}
					continue;
				}
				if (kind === "object" && info.provided === false) return undefined;
				return info.provided ? i === last || undefined : info.provided;
			}
		}
		const info = this.getReadOnlyExportInfo(name);
		return info.provided;
	}

	/**
	 * Returns key representing the usage.
	 * @param {RuntimeSpec} runtime runtime
	 * @returns {string} key representing the usage
	 */
	getUsageKey(runtime) {
		/** @type {(string | number)[]} */
		const key = [];
		if (this._redirectTo !== undefined) {
			key.push(this._redirectTo.getUsageKey(runtime));
		} else {
			key.push(this._otherExportsInfo.getUsed(runtime));
		}
		key.push(this._sideEffectsOnlyInfo.getUsed(runtime));
		for (const exportInfo of this.orderedOwnedExports) {
			key.push(exportInfo.getUsed(runtime));
		}
		return key.join("|");
	}

	/**
	 * Checks whether this exports info is equally used.
	 * @param {RuntimeSpec} runtimeA first runtime
	 * @param {RuntimeSpec} runtimeB second runtime
	 * @returns {boolean} true, when equally used
	 */
	isEquallyUsed(runtimeA, runtimeB) {
		if (this._redirectTo !== undefined) {
			if (!this._redirectTo.isEquallyUsed(runtimeA, runtimeB)) return false;
		} else if (
			this._otherExportsInfo.getUsed(runtimeA) !==
			this._otherExportsInfo.getUsed(runtimeB)
		) {
			return false;
		}
		if (
			this._sideEffectsOnlyInfo.getUsed(runtimeA) !==
			this._sideEffectsOnlyInfo.getUsed(runtimeB)
		) {
			return false;
		}
		for (const exportInfo of this.ownedExports) {
			if (exportInfo.getUsed(runtimeA) !== exportInfo.getUsed(runtimeB)) {
				return false;
			}
		}
		return true;
	}

	/**
	 * Returns usage status.
	 * @param {ExportInfoName | ExportInfoName[]} name export name
	 * @param {RuntimeSpec} runtime check usage for this runtime only
	 * @returns {UsageStateType} usage status
	 */
	getUsed(name, runtime) {
		if (Array.isArray(name)) {
			if (name.length === 0) return this.otherExportsInfo.getUsed(runtime);
			// Walk the nested path iteratively to avoid a `slice` per level
			/** @type {ExportsInfo} */
			let exportsInfo = this;
			const last = name.length - 1;
			for (let i = 0; ; i++) {
				const info = exportsInfo.getReadOnlyExportInfo(name[i]);
				if (i === last || !info.exportsInfo) return info.getUsed(runtime);
				exportsInfo = info.exportsInfo;
			}
		}
		const info = this.getReadOnlyExportInfo(name);
		return info.getUsed(runtime);
	}

	/**
	 * Returns the used name.
	 * @param {ExportInfoName | ExportInfoName[]} name the export name
	 * @param {RuntimeSpec} runtime check usage for this runtime only
	 * @returns {UsedName} the used name
	 */
	getUsedName(name, runtime) {
		if (Array.isArray(name)) {
			if (name.length === 0) {
				if (!this.isUsed(runtime)) return false;
				return name;
			}
			// Walk the nested path once, collecting used names into a single array
			// instead of slicing/spreading at every level.
			/** @type {ExportsInfo} */
			let exportsInfo = this;
			/** @type {ExportInfoName[] | undefined} */
			let result;
			const last = name.length - 1;
			for (let i = 0; ; i++) {
				const info = exportsInfo.getReadOnlyExportInfo(name[i]);
				const x = info.getUsedName(name[i], runtime);
				if (x === false) return false;
				if (isInlinedUsedName(x)) {
					// The inlined value replaces the prefix; trailing ids become its suffix
					if (i === last) return x;
					return new InlinedUsedName(x.value, [
						...x.suffix,
						...name.slice(i + 1)
					]);
				}
				if (i === last) {
					if (result === undefined) return x === name[i] ? name : [x];
					result.push(x);
					return result;
				}
				if (result === undefined) result = [];
				result.push(x);
				// Descend only while the parent is reached purely via property access
				if (
					info.exportsInfo &&
					info.getUsed(runtime) === UsageState.OnlyPropertiesUsed
				) {
					exportsInfo = info.exportsInfo;
					continue;
				}
				// Cannot descend further: keep the remaining ids unchanged
				for (let j = i + 1; j <= last; j++) result.push(name[j]);
				return result;
			}
		}
		const info = this.getReadOnlyExportInfo(name);
		return info.getUsedName(name, runtime);
	}

	/**
	 * Checks whether `getUsedName(name, runtime)` would return an `InlinedUsedName`,
	 * without allocating intermediate used-name arrays (hot path for connection conditions).
	 * @param {ExportInfoName[]} name the export name path
	 * @param {RuntimeSpec} runtime check usage for this runtime only
	 * @returns {boolean} true when the used name resolves to an inlined value
	 */
	hasInlinedUsedName(name, runtime) {
		if (name.length === 0) return false;
		/** @type {ExportsInfo} */
		let exportsInfo = this;
		const last = name.length - 1;
		for (let i = 0; ; i++) {
			// follow redirects for the fast-path flag; InlinedUsedName can only
			// exist on a level whose (redirected) exportsInfo is marked
			let hasInlined = false;
			/** @type {ExportsInfo | undefined} */
			let e = exportsInfo;
			while (e !== undefined) {
				if (e._hasInlinedExports) {
					hasInlined = true;
					break;
				}
				e = e._redirectTo;
			}
			if (!hasInlined && i === last) return false;
			const info = exportsInfo.getReadOnlyExportInfo(name[i]);
			if (hasInlined) {
				const x = info.getUsedName(name[i], runtime);
				if (x === false) return false;
				if (isInlinedUsedName(x)) return true;
				if (i === last) return false;
			}
			if (
				info.exportsInfo &&
				info.getUsed(runtime) === UsageState.OnlyPropertiesUsed
			) {
				exportsInfo = info.exportsInfo;
				continue;
			}
			return false;
		}
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {void}
	 */
	updateHash(hash, runtime) {
		this._updateHash(hash, runtime, new Map());
	}

	/**
	 * Updates hash using the provided hash.
	 * @param {Hash} hash the hash
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {Map<ExportsInfo, number>} alreadyVisitedExportsInfo visit index of each exports info hashed in this walk
	 * @returns {void}
	 */
	_updateHash(hash, runtime, alreadyVisitedExportsInfo) {
		const visitIndex = alreadyVisitedExportsInfo.get(this);
		if (visitIndex !== undefined) {
			// a back-reference by first-visit index keeps the shape in the hash
			// while each exports info is hashed once per walk
			hash.update(`@${visitIndex}`);
			return;
		}
		alreadyVisitedExportsInfo.set(this, alreadyVisitedExportsInfo.size);
		for (const exportInfo of this.orderedExports) {
			if (exportInfo.hasInfo(this._otherExportsInfo, runtime)) {
				exportInfo._updateHash(hash, runtime, alreadyVisitedExportsInfo);
			}
		}
		this._sideEffectsOnlyInfo._updateHash(
			hash,
			runtime,
			alreadyVisitedExportsInfo
		);
		this._otherExportsInfo._updateHash(
			hash,
			runtime,
			alreadyVisitedExportsInfo
		);
		if (this._redirectTo !== undefined) {
			this._redirectTo._updateHash(hash, runtime, alreadyVisitedExportsInfo);
		}
	}

	/**
	 * Whether `updateHash` gets the same input from this exports info as from the other, read without hashing.
	 * It may answer false for two that hash the same, never true for two that hash differently.
	 * A walk starts with both maps empty, and leaves them so when it descends into no other exports info.
	 * @param {ExportsInfo} other the exports info to compare with
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {Map<ExportsInfo, number>} visited visit index of each exports info this walk reached
	 * @param {Map<ExportsInfo, number>} otherVisited visit index of each exports info the other walk reached
	 * @returns {boolean} true, when both give the hash the same input
	 */
	_hashesLike(other, runtime, visited, otherVisited) {
		// only the root sees empty maps; a root that never descends is reached once,
		// so it is recorded, as index 0, right before its first descent
		let unrecorded = visited.size === 0 && otherVisited.size === 0;
		if (!unrecorded) {
			const visitIndex = visited.get(this);
			const otherVisitIndex = otherVisited.get(other);
			if (visitIndex !== undefined || otherVisitIndex !== undefined) {
				return visitIndex === otherVisitIndex;
			}
			visited.set(this, visited.size);
			otherVisited.set(other, otherVisited.size);
		}
		const otherExports = other.orderedExports[Symbol.iterator]();
		for (const exportInfo of this.orderedExports) {
			if (!exportInfo.hasInfo(this._otherExportsInfo, runtime)) continue;
			/** @type {IteratorResult<ExportInfo>} */
			let next = otherExports.next();
			while (
				!next.done &&
				!next.value.hasInfo(other._otherExportsInfo, runtime)
			) {
				next = otherExports.next();
			}
			if (next.done) return false;
			if (
				unrecorded &&
				exportInfo.exportsInfo !== undefined &&
				next.value.exportsInfo !== undefined
			) {
				unrecorded = false;
				visited.set(this, 0);
				otherVisited.set(other, 0);
			}
			if (!exportInfo._hashesLike(next.value, runtime, visited, otherVisited)) {
				return false;
			}
		}
		for (
			let next = otherExports.next();
			!next.done;
			next = otherExports.next()
		) {
			if (next.value.hasInfo(other._otherExportsInfo, runtime)) return false;
		}
		if (
			unrecorded &&
			(this._sideEffectsOnlyInfo.exportsInfo !== undefined ||
				this._otherExportsInfo.exportsInfo !== undefined ||
				this._redirectTo !== undefined)
		) {
			visited.set(this, 0);
			otherVisited.set(other, 0);
		}
		if (
			!this._sideEffectsOnlyInfo._hashesLike(
				other._sideEffectsOnlyInfo,
				runtime,
				visited,
				otherVisited
			) ||
			!this._otherExportsInfo._hashesLike(
				other._otherExportsInfo,
				runtime,
				visited,
				otherVisited
			)
		) {
			return false;
		}
		if (this._redirectTo === undefined || other._redirectTo === undefined) {
			return this._redirectTo === other._redirectTo;
		}
		return this._redirectTo._hashesLike(
			other._redirectTo,
			runtime,
			visited,
			otherVisited
		);
	}

	/**
	 * Gets restore provided data.
	 * @returns {RestoreProvidedData} restore provided data
	 */
	getRestoreProvidedData() {
		const otherProvided = this._otherExportsInfo.provided;
		const otherCanMangleProvide = this._otherExportsInfo.canMangleProvide;
		const otherTerminalBinding = this._otherExportsInfo.terminalBinding;
		/** @type {RestoreProvidedDataExports[]} */
		const exports = [];
		for (const exportInfo of this.orderedExports) {
			const canInlineProvide = exportInfo.canInlineProvide;
			const pureProvide = exportInfo.pureProvide;
			// inline-exports data is only stored when present, so builds without the
			// feature don't pay for it in the persistent cache
			const hasInlineInfo =
				canInlineProvide !== undefined || pureProvide !== undefined;
			if (
				exportInfo.provided !== otherProvided ||
				exportInfo.canMangleProvide !== otherCanMangleProvide ||
				exportInfo.terminalBinding !== otherTerminalBinding ||
				hasInlineInfo ||
				exportInfo.exportsInfoOwned
			) {
				const exportsInfo = exportInfo.exportsInfoOwned
					? /** @type {NonNullable<ExportInfo["exportsInfo"]>} */
						(exportInfo.exportsInfo).getRestoreProvidedData()
					: undefined;
				exports.push(
					hasInlineInfo
						? {
								name: exportInfo.name,
								provided: exportInfo.provided,
								canMangleProvide: exportInfo.canMangleProvide,
								canInlineProvide,
								terminalBinding: exportInfo.terminalBinding,
								pureProvide,
								exportsInfo
							}
						: {
								name: exportInfo.name,
								provided: exportInfo.provided,
								canMangleProvide: exportInfo.canMangleProvide,
								terminalBinding: exportInfo.terminalBinding,
								exportsInfo
							}
				);
			}
		}
		return new RestoreProvidedData(
			// A snapshot nothing appends to, so shed the slack a `push`-built
			// store keeps: V8 sizes one for 17 and this holds a handful.
			exports.length > 0 ? [...exports] : exports,
			otherProvided,
			otherCanMangleProvide,
			otherTerminalBinding
		);
	}

	/**
	 * Processes the provided data.
	 * @param {RestoreProvidedData} data data
	 */
	restoreProvided({
		otherProvided,
		otherCanMangleProvide,
		otherTerminalBinding,
		exports
	}) {
		let wasEmpty = true;
		for (const exportInfo of this._exports.values()) {
			wasEmpty = false;
			exportInfo.provided = otherProvided;
			exportInfo.canMangleProvide = otherCanMangleProvide;
			exportInfo.terminalBinding = otherTerminalBinding;
		}
		this._otherExportsInfo.provided = otherProvided;
		this._otherExportsInfo.canMangleProvide = otherCanMangleProvide;
		this._otherExportsInfo.terminalBinding = otherTerminalBinding;
		for (const exp of exports) {
			const exportInfo = this.getExportInfo(exp.name);
			exportInfo.provided = exp.provided;
			exportInfo.canMangleProvide = exp.canMangleProvide;
			exportInfo.canInlineProvide = exp.canInlineProvide;
			exportInfo.terminalBinding = exp.terminalBinding;
			exportInfo.pureProvide = exp.pureProvide;
			if (exp.exportsInfo) {
				const exportsInfo = exportInfo.createNestedExportsInfo();
				exportsInfo.restoreProvided(exp.exportsInfo);
			}
		}
		if (wasEmpty) this._exportsAreOrdered = true;
	}
}

class ExportInfo {
	/**
	 * Creates an instance of ExportInfo.
	 * @param {ExportInfoName | null} name the original name of the export
	 * @param {ExportInfo=} initFrom init values from this ExportInfo
	 */
	constructor(name, initFrom) {
		// TypeScript 7 reports a read of a same-class parameter in a constructor
		// as used before assigned; reads through a local alias pass.
		const source = initFrom;
		/** @type {ExportInfoName} */
		this.name = /** @type {ExportInfoName} */ (name);
		/**
		 * @private
		 * @type {ExportInfoUsedName}
		 */
		this._usedName = source ? source._usedName : null;
		/**
		 * @private
		 * @type {UsageStateType | undefined}
		 */
		this._globalUsed = initFrom ? initFrom._globalUsed : undefined;
		/**
		 * @private
		 * @type {UsedInRuntime | undefined}
		 */
		this._usedInRuntime =
			initFrom && initFrom._usedInRuntime
				? new Map(initFrom._usedInRuntime)
				: undefined;
		/**
		 * @private
		 * @type {boolean}
		 */
		this._hasUseInRuntimeInfo = source ? source._hasUseInRuntimeInfo : false;
		/**
		 * true: it is provided
		 * false: it is not provided
		 * null: only the runtime knows if it is provided
		 * undefined: it was not determined if it is provided
		 * @type {ExportInfoProvided | undefined}
		 */
		this.provided = initFrom ? initFrom.provided : undefined;
		/**
		 * is the export a terminal binding that should be checked for export star conflicts
		 * @type {boolean}
		 */
		this.terminalBinding = source ? source.terminalBinding : false;
		/**
		 * true: it can be mangled
		 * false: is can not be mangled
		 * undefined: it was not determined if it can be mangled
		 * @type {boolean | undefined}
		 */
		this.canMangleProvide = initFrom ? initFrom.canMangleProvide : undefined;
		// only specific export info can be inlined,
		// so _otherExportsInfo.canInlineProvide is always undefined
		/**
		 * value slot for `canInlineProvide`
		 * @private
		 * @type {InlinedValue | undefined}
		 */
		this._inlinedValue = undefined;
		/**
		 * true: it can be mangled
		 * false: is can not be mangled
		 * undefined: it was not determined if it can be mangled
		 * @type {boolean | undefined}
		 */
		this.canMangleUse = initFrom ? initFrom.canMangleUse : undefined;
		/**
		 * bitfield backing `canInlineUse`, `pureProvide`, `writtenUse` and `valueKind`
		 * @private
		 * @type {number}
		 */
		this._inlineFlags = source ? source._inlineFlags & WRITTEN_USE_FLAG : 0;
		/** @type {boolean} */
		this.exportsInfoOwned = false;
		/** @type {ExportsInfo | undefined} */
		this.exportsInfo = undefined;
		/** @type {Target | undefined} */
		this._target = undefined;
		if (initFrom && initFrom._target) {
			this._target = /** @type {Target} */ (new Map());
			for (const [key, value] of initFrom._target) {
				this._target.set(key, {
					connection: value.connection,
					export: value.export || [name],
					priority: value.priority
				});
			}
		}
		/** @type {Target | undefined} */
		this._maxTarget = undefined;
	}

	/**
	 * defined: the export binds to a small primitive constant and may be inlined
	 * undefined: not an inlined constant export
	 * @returns {InlinedValue | undefined} inlined value
	 */
	get canInlineProvide() {
		return this._inlinedValue;
	}

	set canInlineProvide(value) {
		this._inlinedValue = value;
	}

	/**
	 * true: at least one consumer accepts inlining, none rejected
	 * false: at least one consumer rejected inlining
	 * undefined: collecting; no consumer has decided yet
	 * @returns {boolean | undefined} can inline use
	 */
	get canInlineUse() {
		switch (this._inlineFlags & INLINE_USE_MASK) {
			case INLINE_USE_TRUE:
				return true;
			case INLINE_USE_FALSE:
				return false;
			default:
				return undefined;
		}
	}

	set canInlineUse(value) {
		this._inlineFlags =
			(this._inlineFlags & ~INLINE_USE_MASK) |
			(value === undefined ? 0 : value ? INLINE_USE_TRUE : INLINE_USE_FALSE);
	}

	/**
	 * Only specific export info can be pure, so other_export_info.pure is always undefined.
	 * true: calling the export has no observable side effects
	 * undefined: it was not determined whether the export is pure
	 * @returns {boolean | undefined} pure provide
	 */
	get pureProvide() {
		return (this._inlineFlags & PURE_PROVIDE_FLAG) !== 0 ? true : undefined;
	}

	set pureProvide(value) {
		if (value) this._inlineFlags |= PURE_PROVIDE_FLAG;
		else this._inlineFlags &= ~PURE_PROVIDE_FLAG;
	}

	/**
	 * true: a module other than the one providing it may replace the export's value,
	 * by writing it or through the whole exports object
	 * false: no such write was seen
	 * @returns {boolean} written use
	 */
	get writtenUse() {
		return (this._inlineFlags & WRITTEN_USE_FLAG) !== 0;
	}

	set writtenUse(value) {
		if (value) this._inlineFlags |= WRITTEN_USE_FLAG;
		else this._inlineFlags &= ~WRITTEN_USE_FLAG;
	}

	/**
	 * What a re-export's value is, undefined when its keys are exports or unknown.
	 * @returns {ValueKind | undefined} value kind
	 */
	get valueKind() {
		switch (this._inlineFlags & VALUE_KIND_MASK) {
			case OBJECT_VALUE_FLAG:
				return "object";
			case INTEROP_NAMESPACE_VALUE_FLAG:
				return "interop-namespace";
			default:
				return undefined;
		}
	}

	set valueKind(value) {
		this._inlineFlags =
			(this._inlineFlags & ~VALUE_KIND_MASK) |
			(value === undefined
				? 0
				: value === "object"
					? OBJECT_VALUE_FLAG
					: INTEROP_NAMESPACE_VALUE_FLAG);
	}

	get canMangle() {
		switch (this.canMangleProvide) {
			case undefined:
				return this.canMangleUse === false ? false : undefined;
			case false:
				return false;
			case true:
				switch (this.canMangleUse) {
					case undefined:
						return undefined;
					case false:
						return false;
					case true:
						return true;
				}
		}
		throw new Error(
			`Unexpected flags for canMangle ${this.canMangleProvide} ${this.canMangleUse}`
		);
	}

	/**
	 * @returns {InlinedValue | undefined} the inlined value when both provide and use sides agree, otherwise undefined
	 */
	canInline() {
		return this.canInlineProvide !== undefined && this.canInlineUse === true
			? this.canInlineProvide
			: undefined;
	}

	/**
	 * Sets used in unknown way.
	 * @param {RuntimeSpec} runtime only apply to this runtime
	 * @param {boolean=} written whether the use may write the export, defaults to true
	 * @returns {boolean} true, when something changed
	 */
	setUsedInUnknownWay(runtime, written = true) {
		let changed = false;
		if (
			this.setUsedConditionally(isBelowUnknown, UsageState.Unknown, runtime)
		) {
			changed = true;
		}
		if (this.canMangleUse !== false) {
			this.canMangleUse = false;
			changed = true;
		}
		if (this.canInlineUse !== false) {
			this.canInlineUse = false;
			changed = true;
		}
		if (written && !this.writtenUse) {
			this.writtenUse = true;
			changed = true;
		}
		return changed;
	}

	/**
	 * Sets used without info.
	 * @param {RuntimeSpec} runtime only apply to this runtime
	 * @returns {boolean} true, when something changed
	 */
	setUsedWithoutInfo(runtime) {
		let changed = false;
		if (this.setUsed(UsageState.NoInfo, runtime)) {
			changed = true;
		}
		if (this.canMangleUse !== false) {
			this.canMangleUse = false;
			changed = true;
		}
		if (this.canInlineUse !== false) {
			this.canInlineUse = false;
			changed = true;
		}
		this.writtenUse = true;
		return changed;
	}

	setHasProvideInfo() {
		if (this.provided === undefined) {
			this.provided = false;
		}
		if (this.canMangleProvide === undefined) {
			this.canMangleProvide = true;
		}
		// mirror setHasUseInfo: after a provide reset the owned nested info is
		// undefined again, and FlagDependencyExports only upgrades from false/null
		if (this.exportsInfoOwned) {
			/** @type {ExportsInfo} */
			(this.exportsInfo).setHasProvideInfo();
		}
	}

	/**
	 * Resets provide-side info to the undetermined state (use info untouched).
	 * @returns {void}
	 */
	_resetProvideInfo() {
		this.provided = undefined;
		this.terminalBinding = false;
		this.canMangleProvide = undefined;
		this._inlinedValue = undefined;
		if (this.exportsInfoOwned) {
			// reset the owned nested info in place so its use state survives
			/** @type {ExportsInfo} */
			(this.exportsInfo)._resetProvidedExports();
		} else {
			this.exportsInfo = undefined;
		}
		this._target = undefined;
		// also drop the memoized max target so it cannot serve stale entries
		this._maxTarget = undefined;
		// clear the provide-side bits; FlagDependencyExports only ever sets pure to
		// true, so an export that turned impure would otherwise stay marked pure
		this._inlineFlags &= ~(PURE_PROVIDE_FLAG | VALUE_KIND_MASK);
	}

	/**
	 * Resets the use-side info to the undetermined state (provide info untouched,
	 * incl. the pure-provide and value kind bits) so FlagDependencyUsage can re-trace it.
	 * @returns {void}
	 */
	_resetUseInfo() {
		this._globalUsed = undefined;
		this._usedInRuntime = undefined;
		this._hasUseInRuntimeInfo = false;
		this.canMangleUse = undefined;
		this._usedName = null;
		this._inlineFlags &= PURE_PROVIDE_FLAG | VALUE_KIND_MASK;
		// mirror setHasUseInfo: recurse into an owned nested exportsInfo, where
		// FlagDependencyUsage also writes usage
		if (this.exportsInfoOwned) {
			/** @type {ExportsInfo} */
			(this.exportsInfo)._resetUsedExports();
		}
	}

	setHasUseInfo() {
		if (!this._hasUseInRuntimeInfo) {
			this._hasUseInRuntimeInfo = true;
		}
		if (this.canMangleUse === undefined) {
			this.canMangleUse = true;
		}
		if (this.exportsInfoOwned) {
			/** @type {ExportsInfo} */
			(this.exportsInfo).setHasUseInfo();
		}
	}

	/**
	 * Sets used conditionally.
	 * @param {(condition: UsageStateType) => boolean} condition compare with old value
	 * @param {UsageStateType} newValue set when condition is true
	 * @param {RuntimeSpec} runtime only apply to this runtime
	 * @returns {boolean} true when something has changed
	 */
	setUsedConditionally(condition, newValue, runtime) {
		if (runtime === undefined) {
			if (this._globalUsed === undefined) {
				this._globalUsed = newValue;
				return true;
			}
			if (this._globalUsed !== newValue && condition(this._globalUsed)) {
				this._globalUsed = newValue;
				return true;
			}
		} else if (this._usedInRuntime === undefined) {
			if (newValue !== UsageState.Unused && condition(UsageState.Unused)) {
				this._usedInRuntime = createUsedInRuntime(runtime, newValue);
				return true;
			}
		} else {
			const usedInRuntime = this._usedInRuntime;
			let changed = false;
			if (typeof runtime === "string") {
				changed = setUsedInRuntime(usedInRuntime, runtime, newValue, condition);
			} else {
				for (const name of runtime) {
					if (setUsedInRuntime(usedInRuntime, name, newValue, condition)) {
						changed = true;
					}
				}
			}
			if (changed) {
				if (this._usedInRuntime.size === 0) this._usedInRuntime = undefined;
				return true;
			}
		}
		return false;
	}

	/**
	 * Updates used using the provided new value.
	 * @param {UsageStateType} newValue new value of the used state
	 * @param {RuntimeSpec} runtime only apply to this runtime
	 * @returns {boolean} true when something has changed
	 */
	setUsed(newValue, runtime) {
		if (runtime === undefined) {
			if (this._globalUsed !== newValue) {
				this._globalUsed = newValue;
				return true;
			}
		} else if (this._usedInRuntime === undefined) {
			if (newValue !== UsageState.Unused) {
				this._usedInRuntime = createUsedInRuntime(runtime, newValue);
				return true;
			}
		} else {
			const usedInRuntime = this._usedInRuntime;
			let changed = false;
			if (typeof runtime === "string") {
				changed = setUsedInRuntime(usedInRuntime, runtime, newValue, undefined);
			} else {
				for (const name of runtime) {
					if (setUsedInRuntime(usedInRuntime, name, newValue, undefined)) {
						changed = true;
					}
				}
			}
			if (changed) {
				if (this._usedInRuntime.size === 0) this._usedInRuntime = undefined;
				return true;
			}
		}
		return false;
	}

	/**
	 * Returns true, if something has changed.
	 * @param {Dependency} key the key
	 * @returns {boolean} true, if something has changed
	 */
	unsetTarget(key) {
		if (!this._target) return false;
		if (this._target.delete(key)) {
			this._maxTarget = undefined;
			return true;
		}
		return false;
	}

	/**
	 * Updates target using the provided key.
	 * @param {Dependency} key the key
	 * @param {ModuleGraphConnection} connection the target module if a single one
	 * @param {ExportInfoName[] | null=} exportName the exported name
	 * @param {number=} priority priority
	 * @returns {boolean} true, if something has changed
	 */
	setTarget(key, connection, exportName, priority = 0) {
		// `equals` compares element-wise, so the incoming `exportName` can be used
		// directly for the change-check; only copy it when actually stored, so the
		// common no-op (unchanged target) path allocates nothing.
		if (!this._target) {
			this._target = /** @type {Target} */ (new Map());
			this._target.set(key, {
				connection,
				export: /** @type {ExportInfoName[]} */ (
					exportName ? [...exportName] : exportName
				),
				priority
			});
			return true;
		}
		const oldTarget = this._target.get(key);
		if (!oldTarget) {
			if (oldTarget === null && !connection) return false;
			this._target.set(key, {
				connection,
				export: /** @type {ExportInfoName[]} */ (
					exportName ? [...exportName] : exportName
				),
				priority
			});
			this._maxTarget = undefined;
			return true;
		}
		if (
			oldTarget.connection !== connection ||
			oldTarget.priority !== priority ||
			(exportName
				? !oldTarget.export || !equals(oldTarget.export, exportName)
				: oldTarget.export)
		) {
			oldTarget.connection = connection;
			oldTarget.export = /** @type {ExportInfoName[]} */ (
				exportName ? [...exportName] : exportName
			);
			oldTarget.priority = priority;
			this._maxTarget = undefined;
			return true;
		}
		return false;
	}

	/**
	 * Returns usage state.
	 * @param {RuntimeSpec} runtime for this runtime
	 * @returns {UsageStateType} usage state
	 */
	getUsed(runtime) {
		if (!this._hasUseInRuntimeInfo) return UsageState.NoInfo;
		if (this._globalUsed !== undefined) return this._globalUsed;
		if (this._usedInRuntime === undefined) {
			return UsageState.Unused;
		} else if (typeof runtime === "string") {
			const value = this._usedInRuntime.get(runtime);
			return value === undefined ? UsageState.Unused : value;
		} else if (runtime === undefined) {
			/** @type {UsageStateType} */
			let max = UsageState.Unused;
			for (const value of this._usedInRuntime.values()) {
				if (value === UsageState.Used) {
					return UsageState.Used;
				}
				if (max < value) max = value;
			}
			return max;
		}

		/** @type {UsageStateType} */
		let max = UsageState.Unused;
		for (const item of runtime) {
			const value = this._usedInRuntime.get(item);
			if (value !== undefined) {
				if (value === UsageState.Used) {
					return UsageState.Used;
				}
				if (max < value) max = value;
			}
		}
		return max;
	}

	/**
	 * Returns used name. May return InlinedUsedName when the export is inlined to a primitive.
	 * @param {string | undefined} fallbackName fallback name for used exports with no name
	 * @param {RuntimeSpec} runtime check usage for this runtime only
	 * @returns {string | InlinedUsedName | false} used name
	 */
	getUsedName(fallbackName, runtime) {
		if (this._hasUseInRuntimeInfo) {
			if (this._globalUsed !== undefined) {
				if (this._globalUsed === UsageState.Unused) return false;
			} else {
				if (this._usedInRuntime === undefined) return false;
				if (typeof runtime === "string") {
					if (!this._usedInRuntime.has(runtime)) {
						return false;
					}
				} else if (runtime !== undefined) {
					// Unused unless at least one runtime in the set is used; loop avoids
					// allocating an array from the runtime set on this hot path.
					let anyUsed = false;
					for (const r of runtime) {
						if (this._usedInRuntime.has(r)) {
							anyUsed = true;
							break;
						}
					}
					if (!anyUsed) return false;
				}
			}
		}
		if (this._usedName !== null) return this._usedName;
		return /** @type {string | false} */ (
			this.name !== null ? this.name : fallbackName
		);
	}

	/**
	 * Checks whether this export info has used name.
	 * @returns {boolean} true, when a mangled name of this export is set
	 */
	hasUsedName() {
		return this._usedName !== null;
	}

	/**
	 * Updates used name using the provided name.
	 * @param {string | InlinedUsedName} name the new name
	 * @returns {void}
	 */
	setUsedName(name) {
		this._usedName = name;
	}

	/**
	 * Gets terminal binding.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ResolveTargetFilter} resolveTargetFilter filter function to further resolve target
	 * @returns {ExportInfo | ExportsInfo | undefined} the terminal binding export(s) info if known
	 */
	getTerminalBinding(moduleGraph, resolveTargetFilter = RETURNS_TRUE) {
		if (this.terminalBinding) return this;
		const target = this.getTarget(moduleGraph, resolveTargetFilter);
		if (!target) return;
		const exportsInfo = moduleGraph.getExportsInfo(target.module);
		if (!target.export) return exportsInfo;
		return exportsInfo.getReadOnlyExportInfoRecursive(target.export);
	}

	isReexport() {
		return !this.terminalBinding && this._target && this._target.size > 0;
	}

	_getMaxTarget() {
		if (this._maxTarget !== undefined) return this._maxTarget;
		if (/** @type {Target} */ (this._target).size <= 1) {
			return (this._maxTarget = this._target);
		}
		let maxPriority = -Infinity;
		let minPriority = Infinity;
		for (const { priority } of /** @type {Target} */ (this._target).values()) {
			if (maxPriority < priority) maxPriority = priority;
			if (minPriority > priority) minPriority = priority;
		}
		// This should be very common
		if (maxPriority === minPriority) return (this._maxTarget = this._target);

		// This is an edge case
		/** @type {Target} */
		const map = new Map();
		for (const [key, value] of /** @type {Target} */ (this._target)) {
			if (maxPriority === value.priority) {
				map.set(key, value);
			}
		}
		this._maxTarget = map;
		return map;
	}

	/**
	 * Walks the reexport chain and returns the first target whose module passes
	 * `validTargetModuleFilter`. Returns undefined when there is no target, false
	 * when the chain ends without a valid module.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ValidTargetModuleFilter} validTargetModuleFilter a valid target module
	 * @returns {FoundTargetItem | null | undefined | false} the target, undefined when there is no target, false when no target is valid
	 */
	findTarget(moduleGraph, validTargetModuleFilter) {
		return this._findTarget(
			moduleGraph,
			validTargetModuleFilter,
			EMPTY_VISITED
		);
	}

	/**
	 * Returns the target, undefined when there is no target, false when no target is valid.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ValidTargetModuleFilter} validTargetModuleFilter a valid target module
	 * @param {AlreadyVisitedExportInfo} alreadyVisited set of already visited export info to avoid circular references
	 * @returns {FoundTargetItem | null | undefined | false} the target, undefined when there is no target, false when no target is valid
	 */
	_findTarget(moduleGraph, validTargetModuleFilter, alreadyVisited) {
		if (!this._target || this._target.size === 0) return;
		const rawTarget =
			/** @type {Target} */
			(this._getMaxTarget()).values().next().value;
		if (!rawTarget) return;
		/** @type {FoundTargetItem} */
		let target = {
			module: rawTarget.connection.module,
			connection: rawTarget.connection,
			export: rawTarget.export,
			deferred: Boolean(
				rawTarget.connection.dependency &&
				ImportPhaseUtils.isDefer(
					/** @type {ESMImportDependency} */ (rawTarget.connection.dependency)
						.phase
				)
			)
		};
		for (;;) {
			if (validTargetModuleFilter(target.module)) return target;
			const exportsInfo = moduleGraph.getExportsInfo(target.module);
			const exportInfo = exportsInfo.getExportInfo(target.export[0]);
			if (alreadyVisited.has(exportInfo)) return null;
			const newTarget = exportInfo._findTarget(
				moduleGraph,
				validTargetModuleFilter,
				alreadyVisited
			);
			if (!newTarget) return false;
			if (target.export.length === 1) {
				target = newTarget;
			} else {
				target = {
					module: newTarget.module,
					connection: newTarget.connection,
					export: newTarget.export
						? [...newTarget.export, ...target.export.slice(1)]
						: target.export.slice(1),
					deferred: newTarget.deferred
				};
			}
		}
	}

	/**
	 * Resolves the reexport chain as far as `resolveTargetFilter` allows and
	 * returns where it ends. Returns undefined when there is no target, the
	 * targets disagree, or the chain is circular.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ResolveTargetFilter} resolveTargetFilter filter function to further resolve target
	 * @returns {TargetItemWithConnection | undefined} the target
	 */
	getTarget(moduleGraph, resolveTargetFilter = RETURNS_TRUE) {
		const result = this._getTarget(moduleGraph, resolveTargetFilter, undefined);
		if (result === CIRCULAR) return;
		return result;
	}

	/**
	 * Returns whether resolving the target leads back to this export, which
	 * `getTarget` cannot express as it reports a cycle as "no target".
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @returns {boolean} true, when the reexport chain is circular
	 */
	hasCircularTarget(moduleGraph) {
		return this._getTarget(moduleGraph, RETURNS_TRUE, undefined) === CIRCULAR;
	}

	/**
	 * Returns the target.
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ResolveTargetFilter} resolveTargetFilter filter function to further resolve target
	 * @param {AlreadyVisitedExportInfo | undefined} alreadyVisited set of already visited export info to avoid circular references
	 * @returns {TargetItemWithConnection | typeof CIRCULAR | undefined} the target
	 */
	_getTarget(moduleGraph, resolveTargetFilter, alreadyVisited) {
		/**
		 * Returns resolved target.
		 * @param {TargetItem | undefined | null} inputTarget unresolved target
		 * @param {AlreadyVisitedExportInfo} alreadyVisited set of already visited export info to avoid circular references
		 * @returns {TargetItemWithConnection | typeof CIRCULAR | null} resolved target
		 */
		const resolveTarget = (inputTarget, alreadyVisited) => {
			if (!inputTarget) return null;
			if (!inputTarget.export) {
				return {
					module: inputTarget.connection.module,
					connection: inputTarget.connection,
					export: undefined
				};
			}
			/** @type {TargetItemWithConnection} */
			let target = {
				module: inputTarget.connection.module,
				connection: inputTarget.connection,
				export: inputTarget.export
			};
			if (!resolveTargetFilter(target)) return target;
			let alreadyVisitedOwned = false;
			for (;;) {
				if (
					isInteropDefault(
						moduleGraph,
						target.connection,
						/** @type {ExportInfoName[]} */ (target.export)
					)
				) {
					return target;
				}
				const exportsInfo = moduleGraph.getExportsInfo(target.module);
				const exportInfo = exportsInfo.getExportInfo(
					/** @type {NonNullable<TargetItemWithConnection["export"]>} */
					(target.export)[0]
				);
				if (!exportInfo) return target;
				if (alreadyVisited.has(exportInfo)) return CIRCULAR;
				const newTarget = exportInfo._getTarget(
					moduleGraph,
					resolveTargetFilter,
					alreadyVisited
				);
				if (newTarget === CIRCULAR) return CIRCULAR;
				if (!newTarget) return target;
				if (
					/** @type {NonNullable<TargetItemWithConnection["export"]>} */
					(target.export).length === 1
				) {
					target = newTarget;
					if (!target.export) return target;
				} else {
					target = {
						module: newTarget.module,
						connection: newTarget.connection,
						export: newTarget.export
							? [
									...newTarget.export,
									.../** @type {NonNullable<TargetItemWithConnection["export"]>} */
									(target.export).slice(1)
								]
							: /** @type {NonNullable<TargetItemWithConnection["export"]>} */
								(target.export).slice(1)
					};
				}
				if (!resolveTargetFilter(target)) return target;
				if (!alreadyVisitedOwned) {
					alreadyVisited = new Set(alreadyVisited);
					alreadyVisitedOwned = true;
				}
				alreadyVisited.add(exportInfo);
			}
		};

		if (!this._target || this._target.size === 0) return;
		if (alreadyVisited && alreadyVisited.has(this)) return CIRCULAR;
		const newAlreadyVisited = new Set(alreadyVisited);
		newAlreadyVisited.add(this);
		const values = /** @type {Target} */ (this._getMaxTarget()).values();
		const target = resolveTarget(values.next().value, newAlreadyVisited);
		if (target === CIRCULAR) return CIRCULAR;
		if (target === null) return;
		let result = values.next();
		while (!result.done) {
			const t = resolveTarget(result.value, newAlreadyVisited);
			if (t === CIRCULAR) return CIRCULAR;
			if (t === null) return;
			if (t.module !== target.module) return;
			if (Boolean(t.export) !== Boolean(target.export)) return;
			if (
				target.export &&
				!equals(/** @type {ArrayLike<string>} */ (t.export), target.export)
			) {
				return;
			}
			result = values.next();
		}
		return target;
	}

	/**
	 * Move the target forward as long resolveTargetFilter is fulfilled
	 * @param {ModuleGraph} moduleGraph the module graph
	 * @param {ResolveTargetFilter} resolveTargetFilter filter function to further resolve target
	 * @param {((target: TargetItemWithConnection, exportName: ExportInfoName[] | undefined) => ModuleGraphConnection | undefined)=} updateOriginalConnection updates the original connection instead of using the target connection
	 * @param {((target: TargetItemWithConnection) => ExportInfoName[] | undefined | false)=} getExportName names what to read through the updated connection, when not the target's export; false to not move
	 * @returns {TargetItemWithConnection | undefined} the resolved target when moved
	 */
	moveTarget(
		moduleGraph,
		resolveTargetFilter,
		updateOriginalConnection,
		getExportName
	) {
		const target = this._getTarget(moduleGraph, resolveTargetFilter, undefined);
		if (target === CIRCULAR) return;
		if (!target) return;
		const originalTarget =
			/** @type {TargetItem} */
			(
				/** @type {Target} */
				(this._getMaxTarget()).values().next().value
			);
		if (
			originalTarget.connection === target.connection &&
			originalTarget.export === target.export
		) {
			return;
		}
		const exportName = getExportName ? getExportName(target) : target.export;
		if (exportName === false) return;
		/** @type {Target} */
		(this._target).clear();
		/** @type {Target} */
		(this._target).set(undefined, {
			connection: updateOriginalConnection
				? updateOriginalConnection(target, exportName) || target.connection
				: target.connection,
			export: /** @type {NonNullable<TargetItemWithConnection["export"]>} */ (
				exportName
			),
			priority: 0
		});
		return target;
	}

	/**
	 * Creates a nested exports info.
	 * @returns {ExportsInfo} an exports info
	 */
	createNestedExportsInfo() {
		if (this.exportsInfoOwned) {
			return /** @type {ExportsInfo} */ (this.exportsInfo);
		}
		this.exportsInfoOwned = true;
		const oldExportsInfo = this.exportsInfo;
		this.exportsInfo = new ExportsInfo();
		this.exportsInfo.setHasProvideInfo();
		if (oldExportsInfo) {
			this.exportsInfo.setRedirectNamedTo(oldExportsInfo);
		}
		return this.exportsInfo;
	}

	getNestedExportsInfo() {
		return this.exportsInfo;
	}

	/**
	 * Checks whether this export info contains the base info.
	 * @param {ExportInfo} baseInfo base info
	 * @param {RuntimeSpec} runtime runtime
	 * @returns {boolean} true when has info, otherwise false
	 */
	hasInfo(baseInfo, runtime) {
		return (
			(this._usedName && this._usedName !== this.name) ||
			this.provided ||
			this.terminalBinding ||
			this.getUsed(runtime) !== baseInfo.getUsed(runtime)
		);
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash the hash
	 * @param {RuntimeSpec} runtime the runtime
	 * @returns {void}
	 */
	updateHash(hash, runtime) {
		this._updateHash(hash, runtime, new Map());
	}

	/**
	 * Updates hash using the provided hash.
	 * @param {Hash} hash the hash
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {Map<ExportsInfo, number>} alreadyVisitedExportsInfo visit index of each exports info hashed in this walk
	 */
	_updateHash(hash, runtime, alreadyVisitedExportsInfo) {
		hash.update(
			`${this._usedNameForHash()}${this.getUsed(runtime)}${this.provided}${
				this.terminalBinding
			}${this.pureProvide ? "P" : ""}${this.valueKind || ""}`
		);
		if (this.exportsInfo) {
			this.exportsInfo._updateHash(hash, runtime, alreadyVisitedExportsInfo);
		}
	}

	/**
	 * The name the hash reads: its used name, an inlined value's code, or its own name.
	 * @private
	 * @returns {string} the name the hash reads
	 */
	_usedNameForHash() {
		return isInlinedUsedName(this._usedName)
			? `inlined:${this._usedName.render("")}`
			: this._usedName || this.name;
	}

	/**
	 * Whether `updateHash` gets the same input from this export info as from the other, read without hashing.
	 * @param {ExportInfo} other the export info to compare with
	 * @param {RuntimeSpec} runtime the runtime
	 * @param {Map<ExportsInfo, number>} visited visit index of each exports info this walk reached
	 * @param {Map<ExportsInfo, number>} otherVisited visit index of each exports info the other walk reached
	 * @returns {boolean} true, when both give the hash the same input
	 */
	_hashesLike(other, runtime, visited, otherVisited) {
		if (
			this.getUsed(runtime) !== other.getUsed(runtime) ||
			this.provided !== other.provided ||
			this.terminalBinding !== other.terminalBinding ||
			Boolean(this.pureProvide) !== Boolean(other.pureProvide) ||
			this.valueKind !== other.valueKind ||
			this._usedNameForHash() !== other._usedNameForHash()
		) {
			return false;
		}
		if (!this.exportsInfo || !other.exportsInfo) {
			return this.exportsInfo === other.exportsInfo;
		}
		return this.exportsInfo._hashesLike(
			other.exportsInfo,
			runtime,
			visited,
			otherVisited
		);
	}

	getUsedInfo() {
		if (this._globalUsed !== undefined) {
			switch (this._globalUsed) {
				case UsageState.Unused:
					return "unused";
				case UsageState.NoInfo:
					return "no usage info";
				case UsageState.Unknown:
					return "maybe used (runtime-defined)";
				case UsageState.Used:
					return "used";
				case UsageState.OnlyPropertiesUsed:
					return "only properties used";
			}
		} else if (this._usedInRuntime !== undefined) {
			/** @type {Map<RuntimeUsageStateType, string[]>} */
			const map = new Map();
			for (const [runtime, used] of this._usedInRuntime) {
				const list = map.get(used);
				if (list !== undefined) list.push(runtime);
				else map.set(used, [runtime]);
			}
			const specificInfo = Array.from(map, ([used, runtimes]) => {
				switch (used) {
					case UsageState.NoInfo:
						return `no usage info in ${runtimes.join(", ")}`;
					case UsageState.Unknown:
						return `maybe used in ${runtimes.join(", ")} (runtime-defined)`;
					case UsageState.Used:
						return `used in ${runtimes.join(", ")}`;
					default:
						return `only properties used in ${runtimes.join(", ")}`;
				}
			});
			if (specificInfo.length > 0) {
				return specificInfo.join("; ");
			}
		}
		return this._hasUseInRuntimeInfo ? "unused" : "no usage info";
	}

	getProvidedInfo() {
		switch (this.provided) {
			case undefined:
				return "no provided info";
			case null:
				return "maybe provided (runtime-defined)";
			case true:
				return "provided";
			case false:
				return "not provided";
		}
	}

	getRenameInfo() {
		if (this._usedName !== null && this._usedName !== this.name) {
			return `renamed to ${JSON.stringify(this._usedName).slice(1, -1)}`;
		}
		switch (this.canMangleProvide) {
			case undefined:
				switch (this.canMangleUse) {
					case undefined:
						return "missing provision and use info prevents renaming";
					case false:
						return "usage prevents renaming (no provision info)";
					case true:
						return "missing provision info prevents renaming";
				}
				break;
			case true:
				switch (this.canMangleUse) {
					case undefined:
						return "missing usage info prevents renaming";
					case false:
						return "usage prevents renaming";
					case true:
						return "could be renamed";
				}
				break;
			case false:
				switch (this.canMangleUse) {
					case undefined:
						return "provision prevents renaming (no use info)";
					case false:
						return "usage and provision prevents renaming";
					case true:
						return "provision prevents renaming";
				}
				break;
		}
		throw new Error(
			`Unexpected flags for getRenameInfo ${this.canMangleProvide} ${this.canMangleUse}`
		);
	}
}

ExportsInfo.ExportInfo = ExportInfo;
ExportsInfo.RestoreProvidedData = RestoreProvidedData;
ExportsInfo.UsageState = UsageState;

module.exports = ExportsInfo;
