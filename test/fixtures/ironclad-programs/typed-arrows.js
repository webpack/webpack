"use strict";

// Functions typed by one `@type` function type instead of `@param` and
// `@returns` tags.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/** @type {(a: i32, b: i32) => i32} */
const add = (a, b) => a + b;

/** @type {(text: string) => i32} */
const firstUnit = function (text) {
	return text.length === 0 ? -1 : text.charCodeAt(0);
};

/** @type {(value: i32) => i32} */
const twiceOrMore = (value) => value * 2;

/**
 * @param {i32} a a number
 * @param {string} text a text
 * @returns {i32} what the typed functions make of them
 */
function combined(a, text) {
	return add(twiceOrMore(a), firstUnit(text));
}

module.exports = { combined };
