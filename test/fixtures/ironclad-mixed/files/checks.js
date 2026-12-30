/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

class ParseError extends Error {
	/**
	 * @param {string} message what went wrong
	 */
	constructor(message) {
		super(message);
		this.name = "ParseError";
	}
}

/**
 * @param {i32} value a number
 * @returns {string} it as text, when it is not negative
 */
function positive(value) {
	const text = "value " + String(value);
	if (value < 0) throw new RangeError(text + " is negative");
	return text;
}

/**
 * @param {string} kind which error
 * @returns {void}
 */
function fail(kind) {
	if (kind === "type") throw new TypeError("a type");
	if (kind === "syntax") throw new SyntaxError("a syntax ✓");
	if (kind === "own") throw new ParseError("an own one");
	throw new Error(kind);
}

/**
 * @param {string} text an encoded text
 * @returns {string} it decoded
 */
function decode(text) {
	return decodeURIComponent(text);
}

module.exports = { decode, fail, positive };
