/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const RuntimeGlobals = require("../../runtime/RuntimeGlobals");
const InitFragment = require("../../template/InitFragment");
const Template = require("../../template/Template");
const { first } = require("../../util/SetHelpers");
const { defineOwnProtoProperty, propertyName } = require("../../util/property");
const { escapeReservedNames } = require("../../util/publicPathPlaceholder");

/** @import { Source } from "webpack-sources" */
/** @import { GenerateContext } from "../../module/Generator.js" */
/** @import { RuntimeRequirements } from "../../module/Module.js" */
/** @import { UsedName } from "../../graph/ExportsInfo.js" */

/**
 * Join iterable with comma.
 * @param {Iterable<string>} iterable iterable strings
 * @returns {string} result
 */
const joinIterableWithComma = (iterable) => {
	// This is more performant than Array.from().join(", ")
	// as it doesn't create an array
	let str = "";
	let first = true;
	for (const item of iterable) {
		if (first) {
			first = false;
		} else {
			str += ", ";
		}
		str += item;
	}
	return str;
};

const ExportBindingType = Object.freeze({
	Getter: 0b00,
	Value: 0b01
});

/**
 * @typedef {object} ExportMapEntry
 * @property {string} value the expression the definition reads, comment included
 * @property {typeof ExportBindingType.Getter | typeof ExportBindingType.Value} type how the export is defined
 * @property {string=} finalName the binding of the module's own body the export reads, exported natively where the definition is left out on demand
 */
/** @typedef {Map<UsedName, ExportMapEntry>} ExportMap */
/** @typedef {Set<string>} UnusedExports */

/** @type {ExportMap} */
const EMPTY_MAP = new Map();
/** @type {UnusedExports} */
const EMPTY_SET = new Set();

/**
 * Represents ESMExportInitFragment.
 * @extends {InitFragment<GenerateContext>} Context
 */
class ESMExportInitFragment extends InitFragment {
	/**
	 * Creates an instance of ESMExportInitFragment.
	 * @param {string} exportsArgument the exports identifier
	 * @param {ExportMap} exportMap mapping from used name to exposed variable name
	 * @param {UnusedExports} unusedExports list of unused export names
	 * @param {boolean} onDemand leave the call out of the source and hand it over in the code generation data, with the binding each export reads (see `KnownMeta.onDemandExports`)
	 */
	constructor(
		exportsArgument,
		exportMap = EMPTY_MAP,
		unusedExports = EMPTY_SET,
		onDemand = false
	) {
		super(
			undefined,
			InitFragment.STAGE_ESM_EXPORTS,
			1,
			onDemand ? "harmony-exports-on-demand" : "harmony-exports"
		);
		/** @type {string} */
		this.exportsArgument = exportsArgument;
		/** @type {ExportMap} */
		this.exportMap = exportMap;
		/** @type {UnusedExports} */
		this.unusedExports = unusedExports;
		/** @type {boolean} */
		this.onDemand = onDemand;

		this._generated = false;
		this._defsValue = undefined;
		this._defsGetter = undefined;
		/** @type {string | undefined} */
		this._protoGetter = undefined;
	}

	/**
	 * Returns the source code that will be included as initialization code.
	 * @param {GenerateContext} context context
	 * @returns {void}
	 */
	_generate({ runtimeTemplate }) {
		if (this._generated) return;
		this._generated = true;

		if (this.exportMap.size > 0) {
			/** @type {string[]} */
			const _defsValue = [];
			/** @type {string[]} */
			const _defsGetter = [];
			const orderedExportMap =
				this.exportMap.size > 1
					? [...this.exportMap].sort(([a], [b]) => (a < b ? -1 : 1))
					: this.exportMap;
			// The sorted iteration makes the last getter key the largest one
			let maxGetterKey;
			/** @type {string | undefined} */
			let protoGetter;
			const computedKeys = runtimeTemplate.supportsComputedPropertyKey();
			for (const [key, { type }] of orderedExportMap) {
				if (type === ExportBindingType.Getter) maxGetterKey = key;
			}
			for (const [key, { value, type }] of orderedExportMap) {
				// A value descriptor registers its property at the end of the module, after
				// the getters at the start, so a value key sorting before a getter key
				// would break the namespace's sorted key order: fall back to a getter.
				if (
					type === ExportBindingType.Getter ||
					(maxGetterKey !== undefined && key < maxGetterKey)
				) {
					if (key === "__proto__" && !computedKeys) {
						protoGetter = runtimeTemplate.returningFunction(value);
						continue;
					}
					_defsGetter.push(
						`\n/* harmony export */   ${propertyName(
							/** @type {string} */ (key)
						)}: ${runtimeTemplate.returningFunction(value)}`
					);
				} else {
					// a reserved name of ESM output it spells is data
					_defsValue.push(
						`\n/* harmony export */   ${escapeReservedNames(
							JSON.stringify(key),
							"\\u0040"
						)}, 0, ${value}`
					);
				}
			}

			this._defsGetter = _defsGetter;
			this._defsValue = _defsValue;
			this._protoGetter = protoGetter;
		}
	}

	/**
	 * Merges the provided values into a single result.
	 * @param {ESMExportInitFragment[]} fragments all fragments to merge
	 * @returns {ESMExportInitFragment} merged fragment
	 */
	mergeAll(fragments) {
		/** @type {undefined | ExportMap} */
		let exportMap;
		let exportMapOwned = false;
		/** @type {undefined | UnusedExports} */
		let unusedExports;
		let unusedExportsOwned = false;

		for (const fragment of fragments) {
			if (fragment.exportMap.size !== 0) {
				if (exportMap === undefined) {
					exportMap = fragment.exportMap;
					exportMapOwned = false;
				} else {
					if (!exportMapOwned) {
						exportMap = new Map(exportMap);
						exportMapOwned = true;
					}
					for (const [key, value] of fragment.exportMap) {
						if (!exportMap.has(key)) exportMap.set(key, value);
					}
				}
			}
			if (fragment.unusedExports.size !== 0) {
				if (unusedExports === undefined) {
					unusedExports = fragment.unusedExports;
					unusedExportsOwned = false;
				} else {
					if (!unusedExportsOwned) {
						unusedExports = new Set(unusedExports);
						unusedExportsOwned = true;
					}
					for (const value of fragment.unusedExports) {
						unusedExports.add(value);
					}
				}
			}
		}
		return new ESMExportInitFragment(
			this.exportsArgument,
			exportMap,
			unusedExports,
			this.onDemand
		);
	}

	/**
	 * Returns merged result.
	 * @param {ESMExportInitFragment} other other
	 * @returns {ESMExportInitFragment} merged result
	 */
	merge(other) {
		/** @type {ExportMap} */
		let exportMap;
		if (this.exportMap.size === 0) {
			exportMap = other.exportMap;
		} else if (other.exportMap.size === 0) {
			exportMap = this.exportMap;
		} else {
			exportMap = new Map(other.exportMap);
			for (const [key, value] of this.exportMap) {
				if (!exportMap.has(key)) exportMap.set(key, value);
			}
		}
		/** @type {UnusedExports} */
		let unusedExports;
		if (this.unusedExports.size === 0) {
			unusedExports = other.unusedExports;
		} else if (other.unusedExports.size === 0) {
			unusedExports = this.unusedExports;
		} else {
			unusedExports = new Set(other.unusedExports);
			for (const value of this.unusedExports) {
				unusedExports.add(value);
			}
		}
		return new ESMExportInitFragment(
			this.exportsArgument,
			exportMap,
			unusedExports,
			this.onDemand
		);
	}

	/**
	 * Where the definitions ask for their runtime: definitions left out on demand
	 * ask apart, so the generator can tell what the rest of the module needs.
	 * @param {GenerateContext} context context
	 * @returns {RuntimeRequirements} the requirements to add to
	 */
	_requirementsOf({ runtimeRequirements, getData }) {
		if (!this.onDemand || getData === undefined) return runtimeRequirements;
		return getData().get("exportsRuntimeRequirements") || runtimeRequirements;
	}

	/**
	 * Returns the source code that will be included as initialization code.
	 * @param {GenerateContext} context context
	 * @returns {string | Source | undefined} the source code that will be included as initialization code
	 */
	getContent(context) {
		this._generate(context);

		const { getData } = context;
		const runtimeRequirements = this._requirementsOf(context);
		const unusedPart =
			this.unusedExports.size > 1
				? `${Template.toNormalComment(
						`unused harmony exports ${joinIterableWithComma(this.unusedExports)}`
					)}\n`
				: this.unusedExports.size > 0
					? `${Template.toNormalComment(
							`unused harmony export ${first(this.unusedExports)}`
						)}\n`
					: "";
		let definePart = "";

		if ((this._defsGetter && this._defsGetter.length) || this._protoGetter) {
			// Requested even when the call is taken over below: whoever took it may still
			// emit it, and by then the requirement set is closed.
			runtimeRequirements.add(RuntimeGlobals.exports);
			runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
			const definitions = `{${
				/** @type {string[]} */ (this._defsGetter).join(",")
			}\n/* harmony export */ }`;
			definePart = `/* harmony export */ ${
				RuntimeGlobals.definePropertyGetters
			}(${this.exportsArgument}, ${
				this._protoGetter
					? defineOwnProtoProperty(definitions, this._protoGetter)
					: definitions
			});\n`;
		}

		if (this.onDemand && getData !== undefined) {
			const data = getData();
			// null prototype, so an export named `__proto__` is an own property
			/** @type {Record<string, string>} */
			const finalNames = Object.create(null);
			for (const [key, { finalName }] of this.exportMap) {
				if (finalName !== undefined) {
					finalNames[/** @type {string} */ (key)] = finalName;
				}
			}
			data.set("exportsFinalName", finalNames);
			if (definePart) {
				const before = data.get("exportsSource");
				data.set(
					"exportsSource",
					before ? `${before}${definePart}` : definePart
				);
				definePart = "";
			}
		}

		return `${definePart}${unusedPart}`;
	}

	/**
	 * Returns the source code that will be included at the end of the module.
	 * @param {GenerateContext} context context
	 * @returns {string | Source | undefined} the source code that will be included at the end of the module
	 */
	getEndContent(context) {
		const { getData } = context;
		const runtimeRequirements = this._requirementsOf(context);
		let definePart = "";

		if (this._defsValue && this._defsValue.length) {
			// Requested even when the call is taken over below: whoever took it may still
			// emit it, and by then the requirement set is closed.
			runtimeRequirements.add(RuntimeGlobals.exports);
			runtimeRequirements.add(RuntimeGlobals.definePropertyGetters);
			// The runtime helper drops the branch reading the array form unless an
			// emitter of it asks, so every emitter has to.
			runtimeRequirements.add(RuntimeGlobals.definePropertyGettersFromArray);
			definePart = `/* harmony export */ ${
				RuntimeGlobals.definePropertyGetters
			}(${this.exportsArgument}, [${this._defsValue.join(
				","
			)}\n/* harmony export */ ]);\n`;

			if (this.onDemand && getData !== undefined) {
				const data = getData();
				const before = data.get("exportsBindingSource");
				data.set(
					"exportsBindingSource",
					before ? `${before}${definePart}` : definePart
				);
				definePart = "";
			} else {
				definePart = `\n${definePart}`;
			}
		}

		return definePart;
	}
}

module.exports = ESMExportInitFragment;

ESMExportInitFragment.ExportBindingType = ExportBindingType;
