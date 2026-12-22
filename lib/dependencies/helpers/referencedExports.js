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
 * @returns {{ buildInfo: Module["buildInfo"], name: string } | undefined} the build info and the name there, undefined when the export is a whole module or a member of an export
 */
const getDefiningBuildInfo = (moduleGraph, module, name) => {
	const target = moduleGraph
		.getExportsInfo(module)
		.getReadOnlyExportInfo(name)
		.getTarget(moduleGraph);
	if (target === undefined) return { buildInfo: module.buildInfo, name };
	if (target.export === undefined || target.export.length !== 1) return;
	return { buildInfo: target.module.buildInfo, name: target.export[0] };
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
			if (names.length === 0) return Dependency.EXPORTS_OBJECT_REFERENCED;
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
	return Boolean(
		defining &&
		defining.buildInfo &&
		defining.buildInfo.receiverFreeExports !== undefined &&
		defining.buildInfo.receiverFreeExports.has(defining.name)
	);
};

module.exports = {
	callsReceiverFree,
	getReferencedExports,
	shouldReferenceCallReceiver,
	stringifyReferencedSpecifier
};
