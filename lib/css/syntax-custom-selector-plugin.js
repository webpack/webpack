/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { S, spendCustomExpansion } = require("./syntax-core");

// One selector naming a `@custom-selector`, as printed after its `:`.
const CUSTOM_SELECTOR_NAME_RE = /^--[^\s(),]+$/;

/**
 * Write each selector naming a `@custom-selector` as the list it stands for, in
 * the printed parts, in place.
 *
 * The list is always written as `:is(...)`: it may name alternatives, and even a
 * lone type selector cannot be spliced into a compound another part opened.
 * Only a name already taken down, as with `@custom-media`.
 * @param {MutablyBorrowed<string[]>} parts the prelude's printed parts
 * @returns {void}
 */
const writeCustomSelector = (parts) => {
	// The two non-empty parts before the current one: the `:` a pseudo is written
	// after, and whether a second `:` made it a pseudo-element, which this never is.
	let first = -1;
	let second = -1;
	// The parts are the children's printed texts, none empty, and the one blanked
	// below is behind the scan.
	for (let i = 0; i < parts.length; i++) {
		if (
			CUSTOM_SELECTOR_NAME_RE.test(parts[i]) &&
			second !== -1 &&
			parts[second] === ":" &&
			(first === -1 || parts[first] !== ":")
		) {
			const list = S._customSelectors.get(parts[i]);
			if (list !== undefined && spendCustomExpansion(list.length + 5)) {
				parts[second] = "";
				parts[i] = `:is(${list})`;
			}
		}
		first = second;
		second = i;
	}
};

// `@custom-selector :--name <selector-list>`, as printed: the name and the list.
const CUSTOM_SELECTOR_RE = /^@[^\s]+\s+:(--[^\s]+)\s+([^]+)$/;

/**
 * Take down what a `@custom-selector` prelude names, so a selector asking for it
 * is written as the list instead. False where the prelude states no list.
 * @param {string} prelude the rule's printed prelude
 * @returns {boolean} true when the name was taken down
 */
const takeCustomSelector = (prelude) => {
	const found = CUSTOM_SELECTOR_RE.exec(prelude);
	if (found === null) return false;
	if (!S._customAtRulesFixed) S._customSelectors.set(found[1], found[2]);
	return true;
};

/**
 * Writes each selector naming a `@custom-selector` as the list it stands for.
 * Loaded (`getCustomSelectorPlugin` in `syntax-core.js`) by the first print
 * with `transforms.customSelectors` that meets one.
 */
class CustomSelectorPlugin {
	/**
	 * Write each selector naming a `@custom-selector` as the list it stands for,
	 * in the printed parts, in place.
	 * @param {MutablyBorrowed<string[]>} parts a selector list's printed parts
	 * @returns {void}
	 */
	selectors(parts) {
		writeCustomSelector(parts);
	}

	/**
	 * Write the names a `@custom-selector` rule's own list asks for, past the
	 * name the rule states, in the printed parts, in place.
	 * @param {string[]} parts the rule's printed prelude parts
	 * @returns {void}
	 */
	ruleList(parts) {
		let named = 1;
		while (
			named < parts.length &&
			!CUSTOM_SELECTOR_NAME_RE.test(parts[named])
		) {
			named++;
		}
		const list = parts.splice(named + 1);
		writeCustomSelector(list);
		for (const part of list) parts.push(part);
	}

	/**
	 * Record what a `@custom-selector` rule names.
	 * @param {string} prelude the rule's printed prelude
	 * @returns {boolean} true when the name was taken down
	 */
	rule(prelude) {
		return takeCustomSelector(prelude);
	}
}

module.exports = CustomSelectorPlugin;
