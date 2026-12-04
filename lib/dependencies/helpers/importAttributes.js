/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const memoize = require("../../util/memoize");

const getUnsupportedFeatureWarning = memoize(() =>
	require("../../errors/UnsupportedFeatureWarning")
);

/** @import { ImportAttributes, JavascriptParserState } from "../../javascript/JavascriptParser.js" */
/** @import { DependencyLocation } from "../../graph/Dependency.js" */
/** @import { ModuleOptionsNormalized, RuleSetRules } from "../../../declarations/WebpackOptions.js" */

/**
 * The attribute keys and `type` values some rule matches on; `true` for
 * `types` when a rule matches `type` by anything but a string.
 * @typedef {object} HandledAttributes
 * @property {Set<string>} keys the keys
 * @property {Set<string> | true} types the `type` values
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
				const type = /** @type {Record<string, unknown>} */ (condition).type;
				if (typeof type === "string") handled.types.add(type);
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
 * Warns about each import attribute, and each `type`, no rule matches on:
 * webpack builds the import as if it were absent, where a runtime rejects it.
 * @param {JavascriptParserState} state the parser state
 * @param {ImportAttributes | undefined} attributes the import's attributes
 * @param {DependencyLocation | undefined} loc where the import is
 * @returns {void}
 */
const warnUnhandledAttributes = (state, attributes, loc) => {
	if (attributes === undefined || !state.options) return;
	const handled = getHandled(state.options.module);
	for (const key of Object.keys(attributes)) {
		if (key === "_isLegacyAssert") continue;
		const value = attributes[key];
		/** @type {string | undefined} */
		let what;
		if (!handled.keys.has(key)) {
			what = `The import attribute "${key}"`;
		} else if (
			key === "type" &&
			handled.types !== true &&
			!handled.types.has(value)
		) {
			what = `The import attribute type "${value}"`;
		}
		if (what === undefined) continue;
		state.module.addWarning(
			new (getUnsupportedFeatureWarning())(
				`${what} is not supported: no rule in 'module.rules' matches it, so the module is imported as if it were absent. Node.js and browsers reject it.`,
				/** @type {DependencyLocation} */ (loc)
			)
		);
	}
};

module.exports.warnUnhandledAttributes = warnUnhandledAttributes;
