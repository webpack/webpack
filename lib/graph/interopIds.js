/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const isDependencyKind = require("./isDependencyKind");

/** @import ESMExportImportedSpecifierDependency from "../dependencies/esm/ESMExportImportedSpecifierDependency.js" */
/** @import { ExportInfoName } from "./Dependency.js" */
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
 * Whether `require()` of a module gives a module namespace: that of an ES module,
 * also when CommonJS modules pass it on with `module.exports = require()`.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the required module
 * @returns {boolean} true for a namespace, false for an ordinary object
 */
const isRequiredNamespace = (moduleGraph, module) => {
	if (module.getExportsType(moduleGraph, true) === "namespace") return true;
	// the flag leads to the ES module, as in `Module#getExportsType`
	const target = moduleGraph
		.getReadOnlyExportInfo(module, "__esModule")
		.getTarget(moduleGraph);
	return (
		target !== undefined &&
		target.module.getExportsType(moduleGraph, true) === "namespace"
	);
};

/**
 * Whether the last id is a key of an ordinary object rather than an export of a
 * module namespace. An object takes writes and can have keys webpack doesn't know.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {ModuleGraphConnection} connection the connection of the import
 * @param {ExportInfoName[]} ids the ids as written, before any barrel is skipped
 * @returns {boolean} true for a key of an object, false for an export or behind a missing one
 */
const isObjectKey = (moduleGraph, connection, ids) => {
	// a connection that skips a barrel doesn't tell what was read from there
	let { resolvedModule: module, resolvedOriginModule: importer } = connection;
	while (ids.length > 1) {
		if (
			ids[0] === "default" &&
			getExportsPath(moduleGraph, module, ids, importer) !== ids
		) {
			if (!isRequiredNamespace(moduleGraph, module)) return true;
			// the other ids are read as from `require()`, without interop
			ids = ids.slice(1);
			importer = null;
			continue;
		}
		const exportInfo = moduleGraph
			.getExportsInfo(module)
			.getReadOnlyExportInfo(ids[0]);
		if (exportInfo.provided === false) return false;
		const target = exportInfo.getTarget(moduleGraph);
		if (target === undefined) return true;
		const { connection: reexport } = target;
		const isImport = hasImportInterop(reexport);
		if (
			target.export !== undefined &&
			(!isImport || reexport.module === reexport.resolvedModule)
		) {
			return true;
		}
		ids = ids.slice(1);
		if (isImport) {
			const { ids: reexportedIds } =
				/** @type {ESMExportImportedSpecifierDependency} */
				(reexport.dependency);
			ids = [...reexportedIds, ...ids];
		} else if (!isRequiredNamespace(moduleGraph, target.module)) {
			return true;
		}
		({ resolvedModule: module, resolvedOriginModule: importer } = reexport);
	}
	return false;
};

module.exports = {
	getExportsPath,
	hasImportInterop,
	hasSameInterop,
	isInteropDefault,
	isObjectKey,
	isStrictImporter
};
