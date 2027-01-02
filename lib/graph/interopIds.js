/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const isDependencyKind = require("./isDependencyKind");

/** @import { ExportInfoName } from "./Dependency.js" */
/** @import { TargetItemWithConnection, ValueKind } from "./ExportsInfo.js" */
/** @import ModuleGraph from "./ModuleGraph.js" */
/** @import ModuleGraphConnection from "./ModuleGraphConnection.js" */
/** @import { JavascriptModuleBuildMeta } from "../javascript/JavascriptModule.js" */
/** @import Module from "../module/Module.js" */

/**
 * Whether a module's imports follow the interop of a strict ES module.
 * @param {Module | null | undefined} module the importing module
 * @returns {boolean | undefined} true when they do
 */
const isStrictImporter = (module) =>
	module
		? /** @type {JavascriptModuleBuildMeta} */ (module.buildMeta || {})
				.strictHarmonyModule
		: undefined;

/**
 * Whether two modules see an imported module through the same interop.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {Module | null | undefined} a an importing module
 * @param {Module | null | undefined} b another importing module
 * @returns {boolean} true when the same ids read the same value in both
 */
const hasSameInterop = (moduleGraph, module, a, b) =>
	module.getExportsType(moduleGraph, isStrictImporter(a)) ===
	module.getExportsType(moduleGraph, isStrictImporter(b));

/**
 * Turns the ids an import reads into the path on the module's own exports,
 * where `default` may be all of them rather than the export of that name.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {ExportInfoName[]} ids the ids to read
 * @param {Module | null | undefined} importer the importing module
 * @returns {ExportInfoName[] | undefined} the path, undefined when interop makes the value up or picks it at runtime
 */
const getExportsPath = (moduleGraph, module, ids, importer) => {
	const exportsType = module.getExportsType(
		moduleGraph,
		isStrictImporter(importer)
	);
	if (exportsType === "namespace") return ids;
	const isDynamic = exportsType === "dynamic";
	if (ids.length === 0) return isDynamic ? ids : undefined;
	if (ids[0] === "default") return isDynamic ? undefined : ids.slice(1);
	return ids[0] === "__esModule" || exportsType === "default-only"
		? undefined
		: ids;
};

/**
 * Whether a connection reads through the interop of an `import`, which a
 * `require()` does not have.
 * @param {ModuleGraphConnection} connection the connection
 * @returns {boolean} true for an ESM import or re-export
 */
const hasImportInterop = ({ dependency }) =>
	dependency !== null && isDependencyKind(dependency, "esm-import");

/**
 * Whether the `default` a re-export reads is not the target's export of that
 * name, but the interop default of a module without ES module exports.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ModuleGraphConnection} connection the connection of the re-export
 * @param {ExportInfoName[]} ids the ids read through it
 * @returns {boolean} true when `default` must not be looked up in the target's exports
 */
const isInteropDefault = (moduleGraph, connection, ids) =>
	ids[0] === "default" &&
	hasImportInterop(connection) &&
	getExportsPath(
		moduleGraph,
		connection.module,
		ids,
		connection.originModule
	) !== ids;

/**
 * Stops following the flag when the target defines its own ES module namespace.
 * @param {TargetItemWithConnection} item reexport target
 * @returns {boolean} whether to follow the target
 */
const canFollowEsModuleFlag = (item) =>
	!item.module.buildMeta ||
	(item.module.buildMeta.exportsType !== "namespace" &&
		item.module.buildMeta.exportsType !== "flagged");

/**
 * Whether `require()` of a module gives the namespace of an ES module, also when
 * CommonJS modules pass it on with `module.exports = require()`.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the required module
 * @returns {boolean} true for a namespace, false for an ordinary object
 */
const isRequiredNamespace = (moduleGraph, module) => {
	if (module.getExportsType(moduleGraph, true) === "namespace") return true;
	// the flag leads to the ES module, as in `Module#getExportsType`
	const target = moduleGraph
		.getReadOnlyExportInfo(module, "__esModule")
		.getTarget(moduleGraph, canFollowEsModuleFlag);
	return (
		target !== undefined &&
		target.module.getExportsType(moduleGraph, true) === "namespace"
	);
};

/**
 * Whether a connection passes on the ordinary object `require()` of a module gives.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the required module
 * @param {ModuleGraphConnection} connection the connection of the re-export
 * @returns {boolean} true for a CommonJS re-export of an ordinary object
 */
const isRequiredObject = (moduleGraph, module, { dependency }) =>
	dependency !== null &&
	isDependencyKind(dependency, "commonjs-export-require") &&
	!isRequiredNamespace(moduleGraph, module);

/**
 * What the value of a re-export is, as far as its keys are concerned.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {TargetItemWithConnection} target the resolved target of the re-export
 * @returns {ValueKind | undefined} the kind, undefined when its keys are exports
 */
const getValueKind = (moduleGraph, { module, connection, export: ids }) => {
	if (!hasImportInterop(connection)) {
		return ids !== undefined ||
			isRequiredObject(moduleGraph, module, connection)
			? "object"
			: undefined;
	}
	if (ids !== undefined || isRequiredNamespace(moduleGraph, module)) return;
	const path = getExportsPath(
		moduleGraph,
		module,
		["default"],
		connection.originModule
	);
	return path !== undefined && path.length === 0
		? "interop-namespace"
		: undefined;
};

module.exports = {
	canFollowEsModuleFlag,
	getExportsPath,
	getValueKind,
	hasImportInterop,
	hasSameInterop,
	isInteropDefault,
	isRequiredObject,
	isStrictImporter
};
