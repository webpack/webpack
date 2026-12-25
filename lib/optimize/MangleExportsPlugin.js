/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { UsageState } = require("../graph/ExportsInfo");
const { assignDeterministicIds } = require("../ids/IdHelpers");
const numberHash = require("../ids/numberHash");
const {
	NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS,
	NUMBER_OF_IDENTIFIER_START_CHARS,
	numberToIdentifier
} = require("../template/Template");
const { compareSelect, compareStringsNumeric } = require("../util/comparators");

/** @import Compiler from "../Compiler.js" */
/** @import ExportsInfo from "../graph/ExportsInfo.js" */
/** @typedef {InstanceType<typeof import("../graph/ExportsInfo.js").ExportInfo>} ExportInfo */
/** @import { UsedNames } from "../util/concatenate.js" */
/** @import { Comparator } from "../util/comparators.js" */

/**
 * Checks whether it can mangle.
 * @param {ExportsInfo} exportsInfo exports info
 * @returns {boolean} mangle is possible
 */
const canMangle = (exportsInfo) => {
	if (exportsInfo.otherExportsInfo.getUsed(undefined) !== UsageState.Unused) {
		return false;
	}
	let hasSomethingToMangle = false;
	for (const exportInfo of exportsInfo.exports) {
		if (exportInfo.canMangle === true) {
			hasSomethingToMangle = true;
		}
	}
	return hasSomethingToMangle;
};

// Sort by name
/** @type {Comparator<ExportInfo>} */
const comparator = compareSelect((e) => e.name, compareStringsNumeric);

// Hashed one-character names tried per export before the sparse two-character
// range: more tries give more short names, but a new export may then take a
// name an existing one held and shift it.
const SHORT_NAME_ATTEMPTS = 3;

/**
 * Gives exports a hashed one-character name while one of a few tries is free.
 * @param {ExportInfo[]} exportInfos mangleable exports, sorted by name
 * @param {UsedNames} usedNames names already taken, extended in place
 * @returns {ExportInfo[]} exports still without a used name
 */
const assignShortNames = (exportInfos, usedNames) => {
	/** @type {ExportInfo[]} */
	const rest = [];
	for (const exportInfo of exportInfos) {
		let assigned = false;
		for (let i = 0; i < SHORT_NAME_ATTEMPTS; i++) {
			const name = numberToIdentifier(
				numberHash(exportInfo.name + i, NUMBER_OF_IDENTIFIER_START_CHARS)
			);
			if (!usedNames.has(name)) {
				usedNames.add(name);
				exportInfo.setUsedName(name);
				assigned = true;
				break;
			}
		}
		if (!assigned) rest.push(exportInfo);
	}
	return rest;
};

/**
 * Mangle exports info.
 * @param {boolean} deterministic use deterministic names
 * @param {ExportsInfo} exportsInfo exports info
 * @param {boolean | undefined} isNamespace is namespace object
 * @returns {void}
 */
const mangleExportsInfo = (deterministic, exportsInfo, isNamespace) => {
	if (!canMangle(exportsInfo)) return;
	/** @type {UsedNames} */
	const usedNames = new Set();
	/** @type {ExportInfo[]} */
	const mangleableExports = [];

	// A non-provided export is left unmangled outside a namespace export, where the
	// prototype chain may still carry it, and under deterministic mode beside other
	// provided exports, where it would break the determinism.
	let avoidMangleNonProvided = !isNamespace;
	if (!avoidMangleNonProvided && deterministic) {
		for (const exportInfo of exportsInfo.ownedExports) {
			if (exportInfo.provided !== false) {
				avoidMangleNonProvided = true;
				break;
			}
		}
	}
	for (const exportInfo of exportsInfo.ownedExports) {
		const name = exportInfo.name;
		if (!exportInfo.hasUsedName()) {
			if (
				// Can the export be mangled?
				exportInfo.canMangle !== true ||
				// Never rename 1 char exports
				(name.length === 1 && /^[a-z0-9_$]/i.test(name)) ||
				// Don't rename 2 char exports in deterministic mode
				(deterministic &&
					name.length === 2 &&
					/^[a-z_$][a-z0-9_$]|^[1-9][0-9]/i.test(name)) ||
				// Don't rename exports that are not provided
				(avoidMangleNonProvided && exportInfo.provided !== true)
			) {
				exportInfo.setUsedName(name);
				usedNames.add(name);
			} else {
				mangleableExports.push(exportInfo);
			}
		}
		if (exportInfo.exportsInfoOwned) {
			const used = exportInfo.getUsed(undefined);
			if (
				used === UsageState.OnlyPropertiesUsed ||
				used === UsageState.Unused
			) {
				mangleExportsInfo(
					deterministic,
					/** @type {ExportsInfo} */ (exportInfo.exportsInfo),
					false
				);
			}
		}
	}
	if (deterministic) {
		mangleableExports.sort(comparator);
		assignDeterministicIds(
			assignShortNames(mangleableExports, usedNames),
			(e) => e.name,
			comparator,
			(e, id) => {
				const name = numberToIdentifier(id);
				const size = usedNames.size;
				usedNames.add(name);
				if (size === usedNames.size) return false;
				e.setUsedName(name);
				return true;
			},
			[
				NUMBER_OF_IDENTIFIER_START_CHARS,
				NUMBER_OF_IDENTIFIER_START_CHARS *
					NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS
			],
			NUMBER_OF_IDENTIFIER_CONTINUATION_CHARS,
			usedNames.size
		);
	} else {
		/** @type {ExportInfo[]} */
		const usedExports = [];
		/** @type {ExportInfo[]} */
		const unusedExports = [];
		for (const exportInfo of mangleableExports) {
			if (exportInfo.getUsed(undefined) === UsageState.Unused) {
				unusedExports.push(exportInfo);
			} else {
				usedExports.push(exportInfo);
			}
		}
		usedExports.sort(comparator);
		unusedExports.sort(comparator);
		let i = 0;
		for (const list of [usedExports, unusedExports]) {
			for (const exportInfo of list) {
				/** @type {string} */
				let name;
				do {
					name = numberToIdentifier(i++);
				} while (usedNames.has(name));
				exportInfo.setUsedName(name);
			}
		}
	}
};

const PLUGIN_NAME = "MangleExportsPlugin";

class MangleExportsPlugin {
	/**
	 * Creates an instance of MangleExportsPlugin.
	 * @param {boolean} deterministic use deterministic names
	 */
	constructor(deterministic) {
		/** @type {boolean} */
		this._deterministic = deterministic;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const { _deterministic: deterministic } = this;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const moduleGraph = compilation.moduleGraph;
			compilation.hooks.optimizeCodeGeneration.tap(PLUGIN_NAME, (modules) => {
				for (const module of modules) {
					// A spec namespace reports the names the module exports, so a
					// module handing one out cannot have them renamed.
					if (module.buildInfo.specNamespaceObject) {
						continue;
					}

					const isNamespace =
						module.buildMeta && module.buildMeta.exportsType === "namespace";
					const exportsInfo = moduleGraph.getExportsInfo(module);
					mangleExportsInfo(deterministic, exportsInfo, isNamespace);
				}
			});
		});
	}
}

module.exports = MangleExportsPlugin;
