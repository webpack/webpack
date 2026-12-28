/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const isDependencyKind = require("./isDependencyKind");

/** @import { ExportInfoName } from "./Dependency.js" */
/** @import { TargetItemWithConnection } from "./ExportsInfo.js" */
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
 * Whether an import reads the module's own exports without any interop.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {Module | null | undefined} importer the importing module
 * @returns {boolean} true when it does
 */
const isPlainNamespace = (moduleGraph, module, importer) =>
	module.getExportsType(moduleGraph, isStrictImporter(importer)) ===
	"namespace";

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
 * Turns a path on a module's own exports into the ids an import reads it with.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the imported module
 * @param {ExportInfoName[]} path the path on the module's own exports
 * @param {Module | null | undefined} importer the importing module
 * @returns {ExportInfoName[] | undefined} the ids, undefined when no import reads that path
 */
const getImportIds = (moduleGraph, module, path, importer) => {
	const exportsType = module.getExportsType(
		moduleGraph,
		isStrictImporter(importer)
	);
	if (exportsType === "namespace") return path;
	const isInteropName = path[0] === "default" || path[0] === "__esModule";
	if (exportsType === "dynamic") return isInteropName ? undefined : path;
	return path.length === 0 || isInteropName || exportsType === "default-only"
		? ["default", ...path]
		: path;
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
 * The ids with which another module reads what a re-export resolves to. The
 * two may see the target through different interop: `require()` has none, and a
 * strict ES module ignores `__esModule`.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {TargetItemWithConnection} target the resolved target
 * @param {ExportInfoName[]} ids the ids the re-export reads from the target
 * @param {Module | null | undefined} importer the module to import the target from
 * @param {boolean} isReexport whether the ids are for a re-export, whose importers read further members
 * @returns {ExportInfoName[] | undefined} the ids, undefined when no import reads that value
 */
const getTargetIds = (
	moduleGraph,
	{ module, connection },
	ids,
	importer,
	isReexport
) => {
	// Without an export of that name, only the object the re-export passes on has it.
	if (
		ids[0] === "__esModule" &&
		moduleGraph.getReadOnlyExportInfo(module, "__esModule").provided !== true
	) {
		return;
	}
	/** @type {ExportInfoName[] | undefined} */
	let importIds = ids;
	const isImport = hasImportInterop(connection);
	const { originModule } = connection;
	if (
		!isImport ||
		!hasSameInterop(moduleGraph, module, originModule, importer)
	) {
		const path = isImport
			? getExportsPath(moduleGraph, module, ids, originModule)
			: ids;
		importIds = path && getImportIds(moduleGraph, module, path, importer);
		// Importers reading `default` of a re-exported namespace object go
		// through interop, which would not give them that member of the exports.
		if (
			isReexport &&
			importIds !== undefined &&
			importIds.length === 0 &&
			!isPlainNamespace(moduleGraph, module, importer)
		) {
			return;
		}
	}
	// A re-export of the interop default passes on all of it, never a member.
	return isReexport &&
		importIds !== undefined &&
		importIds.length > 1 &&
		importIds[0] === "default" &&
		!isPlainNamespace(moduleGraph, module, importer)
		? undefined
		: importIds;
};

module.exports = {
	getExportsPath,
	getTargetIds,
	hasSameInterop,
	isInteropDefault
};
