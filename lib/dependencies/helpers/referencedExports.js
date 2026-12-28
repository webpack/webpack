/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const { isInlineExportsEnabled } = require("../../optimize/InlineExports");

/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ReferencedCall, ReferencedExports, ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import Module, { ExportsType } from "../../module/Module.js" */

/**
 * Finds the build info of the module defining an export, following re-exports.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module exporting it
 * @param {string} name the export's name
 * @returns {{ module: Module, buildInfo: Module["buildInfo"], name: string } | undefined} the defining module, its build info and the name there, undefined when the export is a whole module or a member of an export
 */
const getDefiningBuildInfo = (moduleGraph, module, name) => {
	const target = moduleGraph
		.getExportsInfo(module)
		.getReadOnlyExportInfo(name)
		.getTarget(moduleGraph);
	if (target === undefined) {
		return { module, buildInfo: module.buildInfo, name };
	}
	if (target.export === undefined || target.export.length !== 1) return;
	return {
		module: target.module,
		buildInfo: target.module.buildInfo,
		name: target.export[0]
	};
};

/**
 * Whether a called method may read other members of its receiver: an unresolved
 * one through its prototype, a CommonJS function through its own `this`.
 * @param {string[]} names member path
 * @param {ExportsType} exportsType imported module exports type
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module imported module
 * @returns {boolean} whether to reference the whole receiver
 */
const shouldReferenceCallReceiver = (
	names,
	exportsType,
	moduleGraph,
	module
) => {
	if (
		(names.length > 1 || exportsType !== "namespace") &&
		moduleGraph.getExportsInfo(module).isExportProvided(names) !== true
	) {
		return true;
	}
	if (names.length !== 1) return false;
	const defining = getDefiningBuildInfo(moduleGraph, module, names[0]);
	return Boolean(
		defining &&
		defining.buildInfo &&
		defining.buildInfo.receiverReadingExports !== undefined &&
		defining.buildInfo.receiverReadingExports.has(defining.name)
	);
};

/** @type {ReferencedExports} */
const RECEIVER_EXPORTS_OBJECT_REFERENCED = [
	{ name: [], canMangle: false, canInline: false, written: false }
];

/**
 * Resolve imported member reads and calls after provided exports are known.
 * @param {ReferencedSpecifiers} specifiers member reads and calls
 * @param {ExportsType} exportsType imported module exports type
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module imported module
 * @param {boolean=} defaultInterop whether default accesses unwrap the module value
 * @returns {ReferencedExports} referenced exports
 */
const getReferencedExports = (
	specifiers,
	exportsType,
	moduleGraph,
	module,
	defaultInterop = true
) => {
	/** @type {ReferencedExports} */
	const references = [];
	for (const specifier of specifiers) {
		const call = !Array.isArray(specifier);
		let names = call ? specifier.names : specifier;
		if (names.length === 0) return Dependency.EXPORTS_OBJECT_REFERENCED;
		if (defaultInterop && names[0] === "default") {
			switch (exportsType) {
				case "default-only":
				case "default-with-named":
					names = names.slice(1);
					if (names.length === 0) return Dependency.EXPORTS_OBJECT_REFERENCED;
					break;
				case "dynamic":
					return Dependency.EXPORTS_OBJECT_REFERENCED;
			}
		}
		if (
			call &&
			(specifier.namespaceObjectAsContext ||
				names.length > 1 ||
				shouldReferenceCallReceiver(names, exportsType, moduleGraph, module))
		) {
			names = names.slice(0, -1);
			// the call hands the object to a method of its own module as `this`
			if (names.length === 0) return RECEIVER_EXPORTS_OBJECT_REFERENCED;
		}
		references.push({ name: names, canMangle: false, canInline: false });
	}
	return references;
};

/**
 * Distinguish member reads from calls in readable context identifiers.
 * @param {string[] | ReferencedCall} specifier member read or call
 * @returns {string} readable identifier
 */
const stringifyReferencedSpecifier = (specifier) =>
	Array.isArray(specifier)
		? specifier.join(".")
		: `${specifier.namespaceObjectAsContext ? "*." : ""}${specifier.names.join(
				"."
			)}()`;

/**
 * Whether another module may replace a module's export: a write to it or to its
 * whole exports object, which an ES module namespace, being read-only, never takes.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module exporting it
 * @param {string} name the export's name
 * @returns {boolean} true when another module may replace the export
 */
const isWrittenOutside = (moduleGraph, module, name) =>
	(module.buildMeta === undefined ||
		module.buildMeta.exportsType !== "namespace") &&
	moduleGraph.getExportsInfo(module).getReadOnlyExportInfo(name).writtenUse;

/**
 * Whether `m.f()` runs as the bare call `(0, m.f)()` does, as the export, or
 * the one it re-exports, ignores the receiver it is called with. Only under `optimization.inlineExports`.
 * @param {ModuleGraph} moduleGraph the module graph
 * @param {Module} module the module exporting it
 * @param {string} name the export's name
 * @returns {boolean} true where the defining module noted the export as receiver-free
 */
const callsReceiverFree = (moduleGraph, module, name) => {
	// The call then depends on how the export is defined, as an inlined one
	// does, which a hot update must not change under its importers.
	if (!isInlineExportsEnabled(moduleGraph)) return false;
	const defining = getDefiningBuildInfo(moduleGraph, module, name);
	if (
		!defining ||
		!defining.buildInfo ||
		defining.buildInfo.receiverFreeExports === undefined ||
		!defining.buildInfo.receiverFreeExports.has(defining.name)
	) {
		return false;
	}
	// WHY: another module may replace the function with one reading its
	// receiver, through this module or any on the way to the defining one; the
	// chain is walked again only for the few receiver-free exports.
	if (isWrittenOutside(moduleGraph, module, name)) return false;
	if (defining.module === module) return true;
	let written = false;
	moduleGraph
		.getExportsInfo(module)
		.getReadOnlyExportInfo(name)
		.getTarget(moduleGraph, (item) => {
			if (
				item.export !== undefined &&
				item.export.length === 1 &&
				isWrittenOutside(moduleGraph, item.module, item.export[0])
			) {
				written = true;
			}
			return !written;
		});
	return !written;
};

module.exports = {
	callsReceiverFree,
	getReferencedExports,
	shouldReferenceCallReceiver,
	stringifyReferencedSpecifier
};
