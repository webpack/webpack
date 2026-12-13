/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { fileUrlToPath } = require("../../util/identifier");
const memoize = require("../../util/memoize");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

/** @import { ImportAttributes, JavascriptParserState } from "../../javascript/JavascriptParser.js" */
/** @import { DependencyLocation } from "../../graph/Dependency.js" */
/** @import WebpackError from "../../errors/WebpackError.js" */
/** @import { ModuleOptionsNormalized, RuleSetRules } from "../../../declarations/WebpackOptions.js" */

/**
 * The attribute keys and `type` values some rule matches on; `true` for
 * `types` when a rule matches `type` by anything but a string.
 * @typedef {object} HandledAttributes
 * @property {Set<string>} keys the keys
 * @property {Set<string> | true} types the `type` prefixes, as a non-empty
 * string condition matches every value that starts with it
 */

/** @type {WeakMap<ModuleOptionsNormalized, HandledAttributes>} */
const handledByOptions = new WeakMap();

/**
 * Adds what the `with` and `assert` conditions of the rules, nested ones
 * included, match on.
 * @param {RuleSetRules | undefined} rules the rules
 * @param {HandledAttributes} handled the attributes found so far
 * @returns {void}
 */
const collectHandled = (rules, handled) => {
	if (!Array.isArray(rules)) return;
	for (const rule of rules) {
		if (!rule || typeof rule !== "object") continue;
		for (const condition of [rule.with, rule.assert]) {
			if (!condition || typeof condition !== "object") continue;
			for (const key of Object.keys(condition)) {
				handled.keys.add(key);
				if (key !== "type" || handled.types === true) continue;
				const type = condition.type;
				// as rules do, a file URL condition matches as its path
				if (typeof type === "string") handled.types.add(fileUrlToPath(type));
				else handled.types = true;
			}
		}
		collectHandled(rule.rules, handled);
		collectHandled(rule.oneOf, handled);
	}
};

/**
 * @param {ModuleOptionsNormalized} options the module options
 * @returns {HandledAttributes} what the rules and default rules match on
 */
const getHandled = (options) => {
	let handled = handledByOptions.get(options);
	if (handled === undefined) {
		handled = { keys: new Set(), types: new Set() };
		collectHandled(options.defaultRules, handled);
		collectHandled(options.rules, handled);
		handledByOptions.set(options, handled);
	}
	return handled;
};

/**
 * @param {Set<string>} types the `type` prefixes rules match on
 * @param {string} value the import's `type`
 * @returns {boolean} true when a rule matches the value
 */
const isHandledType = (types, value) => {
	for (const prefix of types) {
		// as in rules, an empty condition matches only an empty value
		if (prefix === "" ? value === "" : value.startsWith(prefix)) return true;
	}
	return false;
};

/**
 * Creates a warning for each import attribute, and each `type`, no rule
 * matches on: webpack builds the import as if it were absent, a runtime rejects it.
 * @param {ModuleOptionsNormalized} options the module options
 * @param {ImportAttributes} attributes the import's attributes
 * @param {DependencyLocation} loc where the import is
 * @returns {WebpackError[]} the warnings
 */
const getUnhandledAttributesWarnings = (options, attributes, loc) => {
	const handled = getHandled(options);
	/** @type {WebpackError[]} */
	const warnings = [];
	for (const key of Object.keys(attributes)) {
		// TODO in the next major release: remove the legacy `assert` keyword and this skip
		if (key === "_isLegacyAssert") continue;
		const value = attributes[key];
		/** @type {string | undefined} */
		let what;
		if (!handled.keys.has(key)) {
			what = `The import attribute "${key}"`;
		} else if (
			key === "type" &&
			handled.types !== true &&
			!isHandledType(handled.types, value)
		) {
			what = `The import attribute type "${value}"`;
		}
		if (what === undefined) continue;
		warnings.push(
			new (getUnsupportedFeatureWarning())(
				`${what} is not supported: no rule in 'module.rules' matches it, so the module is imported as if it were absent. Node.js and browsers reject it.`,
				loc
			)
		);
	}
	return warnings;
};

/**
 * Adds the warnings of `getUnhandledAttributesWarnings` to the parsed module.
 * @param {JavascriptParserState} state the parser state
 * @param {ImportAttributes} attributes the import's attributes
 * @param {DependencyLocation | undefined} loc where the import is
 * @returns {void}
 */
const warnUnhandledAttributes = (state, attributes, loc) => {
	if (!state.options) return;
	for (const warning of getUnhandledAttributesWarnings(
		state.options.module,
		attributes,
		/** @type {DependencyLocation} */ (loc)
	)) {
		state.module.addWarning(warning);
	}
};

module.exports.getUnhandledAttributesWarnings = getUnhandledAttributesWarnings;
module.exports.warnUnhandledAttributes = warnUnhandledAttributes;
