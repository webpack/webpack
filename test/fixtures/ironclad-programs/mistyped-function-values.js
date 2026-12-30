"use strict";

// Function values the checker refuses: a closure of the wrong type, and a
// callback passed where no function goes.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {() => i32} make what gives a number
 * @returns {i32} what it gives
 */
function apply(make) {
	return make();
}

/**
 * @param {i32} value a number
 * @returns {i32} it
 */
function same(value) {
	return value;
}

/**
 * @returns {i32} a closure of the wrong type, then a callback where a number goes
 */
function mistyped() {
	/**
	 * @param {i32} value a number
	 * @returns {i32} it
	 */
	const echo = (value) => value;
	return apply(echo) + same(() => 1) + apply(() => 1, () => 2);
}

/**
 * @param {string} text a text
 * @returns {string} it, replaced by a function taking a group as a number
 */
function replacedByNumber(text) {
	/**
	 * @param {string} match the match
	 * @param {i32} group its group
	 * @returns {string} the match
	 */
	const keep = (match, group) => match;
	return text.replace(/(a)/, keep);
}

module.exports = { mistyped, replacedByNumber };
