/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Natsu @xiaoxiaojx
*/

"use strict";

const Dependency = require("../../graph/Dependency");
const { isInlineExportsEnabled } = require("../../optimize/InlineExports");

/** @import ExportsInfo from "../../graph/ExportsInfo.js" */
/** @import ModuleGraph from "../../graph/ModuleGraph.js" */
/** @import { ReferencedCall, ReferencedExports, ReferencedSpecifiers } from "../../graph/Dependency.js" */
/** @import Module, { ExportsType } from "../../module/Module.js" */

/**
 * Whether an unresolved method may observe the receiver's data through its prototype.
 * @param {string[]} names member path
 * @param {ExportsType} exportsType imported module exports type
 * @param {ExportsInfo} exportsInfo imported module exports info
 * @returns {boolean} whether to reference the whole receiver
 */
const shouldReferenceCallReceiver = (names, exportsType, exportsInfo) =>
	(names.length > 1 || exportsType !== "namespace") &&
	exportsInfo.isExportProvided(names) !== true;

/**
 * Resolve imported member reads and calls after provided exports are known.
 * @param {ReferencedSpecifiers} specifiers member reads and calls
 * @param {ExportsType} exportsType imported module exports type
 * @param {ExportsInfo} exportsInfo imported module exports info
 * @param {boolean=} defaultInterop whether default accesses unwrap the module value
 * @returns {ReferencedExports} referenced exports
 */
const getReferencedExports = (
	specifiers,
	exportsType,
	exportsInfo,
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
				shouldReferenceCallReceiver(names, exportsType, exportsInfo))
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
	const info = moduleGraph.getExportsInfo(module).getReadOnlyExportInfo(name);
	const target = info.getTarget(moduleGraph);
	if (target !== undefined) {
		if (target.export !== undefined) {
			if (target.export.length !== 1) return false;
			name = target.export[0];
		} else if (info.name === name) {
			// Its own name standing for a whole module is no function of it.
			return false;
		}
		// An export no own name covers forwards under the same name.
		module = target.module;
	}
	const { buildInfo } = module;
	return Boolean(
		buildInfo &&
		buildInfo.receiverFreeExports !== undefined &&
		buildInfo.receiverFreeExports.has(name)
	);
};

module.exports = {
	callsReceiverFree,
	getReferencedExports,
	shouldReferenceCallReceiver,
	stringifyReferencedSpecifier
};
