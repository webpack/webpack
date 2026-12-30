/** @ironclad strict */

"use strict";

/** @import { i32 } from "../../../../tooling/ironclad/ironclad" */

const { fail, format, garbage, halved, isLong, lookup, recall, remember } =
	/**
	 * @type {{
	 *   fail: (kind: string) => i32,
	 *   format: (count: i32, unit: string) => string,
	 *   garbage: (count: i32) => i32,
	 *   halved: (value: number) => number,
	 *   isLong: (text: string) => boolean,
	 *   lookup: (text: string) => string | undefined,
	 *   recall: () => string,
	 *   remember: (text: string) => void
	 * }}
	 */ (require("./plain"));
const { wrong } = /** @type {{ wrong: (kind: string) => i32 }} */ (
	require("./plain")
);

/**
 * @param {i32} count how many
 * @returns {string} them, twice
 */
function twice(count) {
	const text = format(count, "item");
	return text + ", " + text + " " + String(halved(count));
}

/**
 * @param {string} text a text
 * @returns {string} what the dynamic side knows of it
 */
function known(text) {
	const found = lookup(text);
	return (
		(isLong(text) ? "long " : "short ") + (found === undefined ? "none" : found)
	);
}

/**
 * @param {i32} count how many texts to remember
 * @returns {string} them
 */
function remembered(count) {
	for (let i = 0; i < count; i++) remember("text " + String(i));
	return recall();
}

/**
 * @param {string} kind what fails
 * @returns {string} what was caught, or `none`
 */
function caught(kind) {
	const held = "held " + kind;
	try {
		fail(kind);
		return "none";
	} catch (err) {
		return held + " " + err.name + ": " + err.message;
	}
}

/**
 * @param {string} kind what fails
 * @returns {string} never, unless nothing does
 * @throws {Error} what the dynamic side throws
 */
function through(kind) {
	const held = "held " + kind;
	const count = fail(kind);
	return held + String(count);
}

/**
 * @param {string} kind what fails
 * @returns {string} never, unless nothing does
 */
function rethrown(kind) {
	try {
		return through(kind);
	} catch (err) {
		throw err;
	}
}

/**
 * @param {string} kind which wrong value to ask for
 * @returns {i32} never
 */
function mistyped(kind) {
	return wrong(kind);
}

/**
 * Holds texts of the dynamic side while that one collects.
 * @param {string} text a text
 * @param {i32} count how much garbage is made
 * @returns {string} the text
 */
function across(text, count) {
	const made = garbage(count);
	return text + String(made);
}

module.exports = {
	across,
	caught,
	known,
	mistyped,
	remembered,
	rethrown,
	through,
	twice
};
