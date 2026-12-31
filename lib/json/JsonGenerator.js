/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { RawSource } = require("webpack-sources");
const { UsageState } = require("../graph/ExportsInfo");
const Generator = require("../module/Generator");
const { JAVASCRIPT_TYPES } = require("../module/ModuleSourceTypeConstants");
const ConcatenationScope = require("../optimize/ConcatenationScope");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { escapeReservedNames } = require("../util/publicPathPlaceholder");
const JsonData = require("./JsonData");

/** @import { JsonNormalModule } from "./JsonModule.js" */
/** @import { Source } from "webpack-sources" */
/** @import { JsonGeneratorOptions } from "../../declarations/WebpackOptions.js" */
/** @import ExportsInfo from "../graph/ExportsInfo.js" */
/** @import { GenerateContext, UpdateHashContext } from "../module/Generator.js" */
/** @import Hash from "../util/Hash.js" */
/**
 * @import {
 * 	Built,
 * 	ConcatenationBailoutReasonContext,
 * 	SourceType,
 * 	SourceTypes
 * } from "../module/Module.js"
 */
/** @import { RuntimeSpec } from "../util/runtime.js" */
/** @import { JsonArray, JsonObject, JsonValue } from "../fs/fs.js" */

/**
 * Returns stringified data.
 * @param {JsonValue} data Raw JSON data
 * @returns {undefined | string} stringified data
 */
const stringifySafe = (data) => {
	const stringified = JsonData.stringify(data);
	if (!stringified) {
		return; // Invalid JSON
	}

	// `\u0040` is `@` to JSON and JavaScript alike
	return escapeReservedNames(
		stringified.replace(/\u2028|\u2029/g, (str) =>
			str === "\u2029" ? "\\u2029" : "\\u2028"
		), // invalid in JavaScript but valid JSON
		"\\u0040"
	);
};

/**
 * Collapsing an array to an object of used indices is smaller, but the value
 * stops being an array, so it is only safe while nothing but indices and
 * `length` is read.
 * @param {ExportsInfo} exportsInfo exports info of the array
 * @param {RuntimeSpec} runtime the runtime
 * @returns {boolean} true when the array may collapse into an object
 */
const canCollapseArrToObject = (exportsInfo, runtime) => {
	for (const exportInfo of exportsInfo.ownedExports) {
		if (exportInfo.getUsed(runtime) === UsageState.Unused) continue;
		const name = exportInfo.name;
		// non-index names resolve on the prototype, where array and object differ
		if (name !== "length" && `${Number(name)}` !== name) return false;
	}
	return true;
};

/**
 * Creates an object for exports info.
 * @param {JsonObject | JsonArray} data Raw JSON data (always an object or array)
 * @param {ExportsInfo} exportsInfo exports info
 * @param {RuntimeSpec} runtime the runtime
 * @returns {JsonObject | JsonArray} reduced data
 */
const createObjectForExportsInfo = (data, exportsInfo, runtime) => {
	if (exportsInfo.otherExportsInfo.getUsed(runtime) !== UsageState.Unused) {
		return data;
	}
	const isArray = Array.isArray(data);
	/** @type {JsonObject | JsonArray} */
	const reducedData = isArray ? [] : {};
	for (const key of Object.keys(data)) {
		const exportInfo = exportsInfo.getReadOnlyExportInfo(key);
		const used = exportInfo.getUsed(runtime);
		if (used === UsageState.Unused) continue;

		// The real type is `JsonObject | JsonArray`, but typescript doesn't work `Object.keys(['string', 'other-string', 'etc'])` properly
		const newData = /** @type {JsonObject} */ (data)[key];
		const value =
			used === UsageState.OnlyPropertiesUsed &&
			exportInfo.exportsInfo &&
			typeof newData === "object" &&
			newData
				? createObjectForExportsInfo(newData, exportInfo.exportsInfo, runtime)
				: newData;

		const name = /** @type {string} */ (exportInfo.getUsedName(key, runtime));
		if (name === "__proto__") {
			// Assignment would set the prototype instead of adding the key.
			Object.defineProperty(reducedData, name, {
				value,
				enumerable: true,
				writable: true,
				configurable: true
			});
		} else {
			/** @type {JsonObject} */
			(reducedData)[name] = value;
		}
	}
	if (isArray) {
		const arrayLengthWhenUsed =
			exportsInfo.getReadOnlyExportInfo("length").getUsed(runtime) !==
			UsageState.Unused
				? data.length
				: undefined;

		let sizeObjectMinusArray = 0;
		const reducedDataLength =
			/** @type {JsonArray} */
			(reducedData).length;
		for (let i = 0; i < reducedDataLength; i++) {
			if (/** @type {JsonArray} */ (reducedData)[i] === undefined) {
				sizeObjectMinusArray -= 2;
			} else {
				sizeObjectMinusArray += `${i}`.length + 3;
			}
		}
		if (arrayLengthWhenUsed !== undefined) {
			sizeObjectMinusArray +=
				`${arrayLengthWhenUsed}`.length +
				8 -
				(arrayLengthWhenUsed - reducedDataLength) * 2;
		}
		if (
			sizeObjectMinusArray < 0 &&
			canCollapseArrToObject(exportsInfo, runtime)
		) {
			return Object.assign(
				arrayLengthWhenUsed === undefined
					? {}
					: { length: arrayLengthWhenUsed },
				reducedData
			);
		}
		/** @type {number} */
		const generatedLength =
			arrayLengthWhenUsed !== undefined
				? Math.max(arrayLengthWhenUsed, reducedDataLength)
				: reducedDataLength;
		for (let i = 0; i < generatedLength; i++) {
			if (/** @type {JsonArray} */ (reducedData)[i] === undefined) {
				/** @type {JsonArray} */
				(reducedData)[i] = 0;
			}
		}
	}
	return reducedData;
};

/**
 * The module type the JSDoc inherited from `Generator` names.
 * @typedef {JsonNormalModule} TModule
 */

/**
 * @extends {Generator<TModule>}
 */
class JsonGenerator extends Generator {
	/**
	 * Creates an instance of JsonGenerator.
	 * @param {JsonGeneratorOptions} options options
	 */
	constructor(options) {
		super();
		/** @type {JsonGeneratorOptions} */
		this.options = options;
	}

	/**
	 * Returns the source types available for this module.
	 * @param {TModule} module fresh module
	 * @returns {SourceTypes} available types (do not mutate)
	 */
	getTypes(module) {
		return JAVASCRIPT_TYPES;
	}

	/**
	 * Returns the estimated size for the requested source type.
	 * @param {TModule} module the module
	 * @param {SourceType=} type source type
	 * @returns {number} estimate size of the module
	 */
	getSize(module, type) {
		/** @type {JsonValue | undefined} */
		const data =
			module.buildInfo &&
			module.buildInfo.jsonData &&
			module.buildInfo.jsonData.get();
		if (!data) return 0;
		return /** @type {string} */ (stringifySafe(data)).length + 10;
	}

	/**
	 * Returns the reason this module cannot be concatenated, when one exists.
	 * @param {Built<TModule>} module module for which the bailout reason should be determined
	 * @param {ConcatenationBailoutReasonContext} context context
	 * @returns {string | undefined} reason why this module can't be concatenated, undefined when it can be concatenated
	 */
	getConcatenationBailoutReason(module, context) {
		return undefined;
	}

	/**
	 * Whether the code generated for a source type can map back to the module's source.
	 * @param {TModule} module the module
	 * @param {SourceType} type source type
	 * @returns {boolean} false when a source map from a loader has nothing to apply to
	 */
	canMapSource(module, type) {
		return false;
	}

	/**
	 * Generates generated code for this runtime module.
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generate(
		module,
		{
			moduleGraph,
			runtimeTemplate,
			runtimeRequirements,
			runtime,
			concatenationScope
		}
	) {
		/** @type {JsonValue | undefined} */
		const data =
			module.buildInfo &&
			module.buildInfo.jsonData &&
			module.buildInfo.jsonData.get();
		if (data === undefined) {
			return new RawSource(
				runtimeTemplate.missingModuleStatement({
					request: module.rawRequest
				})
			);
		}
		const exportsInfo = moduleGraph.getExportsInfo(module);
		/** @type {JsonValue} */
		const finalJson =
			typeof data === "object" &&
			data &&
			exportsInfo.otherExportsInfo.getUsed(runtime) === UsageState.Unused
				? createObjectForExportsInfo(data, exportsInfo, runtime)
				: data;
		// Use JSON because JSON.parse() is much faster than JavaScript evaluation
		const jsonStr = /** @type {string} */ (stringifySafe(finalJson));
		// A quote inside a JSON string is always escaped, so a `"` after
		// `{` or `,` starts a key
		const literal = jsonStr.replace(/([{,])"__proto__":/g, '$1["__proto__"]:');
		// Without computed keys an own `__proto__` key is kept through JSON.parse.
		const needsJsonParse =
			literal !== jsonStr && !runtimeTemplate.supportsComputedPropertyKey();
		const jsonExpr =
			(needsJsonParse || (this.options.JSONParse && jsonStr.length > 20)) &&
			typeof finalJson === "object"
				? `/*#__PURE__*/JSON.parse('${jsonStr.replace(/[\\']/g, "\\$&")}')`
				: literal;
		/** @type {string} */
		let content;
		if (concatenationScope) {
			content = `${runtimeTemplate.renderConst()} ${
				ConcatenationScope.NAMESPACE_OBJECT_EXPORT
			} = ${jsonExpr};`;
			concatenationScope.registerNamespaceExport(
				ConcatenationScope.NAMESPACE_OBJECT_EXPORT
			);
		} else {
			runtimeRequirements.add(RuntimeGlobals.module);
			content = `${module.moduleArgument}.exports = ${jsonExpr};`;
		}
		return new RawSource(content);
	}

	/**
	 * Generates fallback output for the provided error condition.
	 * @param {Error} error the error
	 * @param {Built<TModule>} module module for which the code should be generated
	 * @param {GenerateContext} generateContext context for generate
	 * @returns {Source | null} generated code
	 */
	generateError(error, module, generateContext) {
		return new RawSource(
			Generator.throwBuildErrorCode(
				error,
				undefined,
				generateContext.runtimeTemplate.requestShortener
			)
		);
	}

	/**
	 * Updates the hash with the data contributed by this instance.
	 * @param {Hash} hash hash that will be modified
	 * @param {UpdateHashContext<TModule>} updateHashContext context for updating hash
	 */
	updateHash(hash, updateHashContext) {
		if (this.options.JSONParse) {
			hash.update("json-parse");
		}
	}
}

module.exports = JsonGenerator;
