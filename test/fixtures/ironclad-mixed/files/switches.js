"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed } from "../../../../tooling/ironclad/markers" */

/**
 * @typedef {object} ScanOptions
 * @property {(boolean | "strip")=} types what becomes of types
 * @property {(number | "latest")=} edition the edition
 * @property {((text: string) => void)=} tell told what it read
 * @property {((tell: string, at: i32 | null | undefined) => void)=} trace what does not cross
 */

/** @typedef {{ edition?: i32 | "latest", types?: boolean | "strip", plain?: boolean, goal?: "module" | "script" }} Switches */

/**
 * @overload
 * @param {string} text a text
 * @param {ScanOptions & { types: true }} options with its types
 * @returns {string} what it read
 */
/**
 * @param {string} text a text
 * @param {ScanOptions} options how to read it
 * @returns {string} what it read
 */
function scan(text, options) {
	const { types } = options;
	const out = `${text} ${
		types === undefined
			? "untyped"
			: types === "strip"
				? "strip"
				: types
					? "typed"
					: "bare"
	} ${options.edition === "latest" ? "latest" : "old"}`;
	if (options.tell !== undefined) options.tell(out);
	return out;
}

/**
 * @param {Borrowed<Switches>} switches some
 * @returns {i32} them, as one number
 */
function bitsOf(switches) {
	return (
		(switches.types ? 1 : 0) +
		(switches.types === true ? 2 : 0) +
		(switches.types === "strip" ? 4 : 0) +
		(switches.types === undefined ? 8 : 0) +
		(switches.plain ? 16 : 0) +
		(switches.edition === "latest" ? 32 : 0) +
		(switches.edition === undefined ? 64 : 0) +
		(switches.goal === "module" ? 128 : 0)
	);
}

/**
 * @param {boolean | "strip"} types what becomes of types
 * @param {f64 | "latest"} edition the edition
 * @returns {{ types: boolean | "strip", edition: f64 | "latest" }} both
 */
function pair(types, edition) {
	return { types, edition };
}

class Range {
	/**
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 */
	constructor(start, end) {
		/** @type {i32} */
		this.start = start;
		/** @type {i32} */
		this.end = end;
	}

	/**
	 * @returns {[i32, i32]} both ends
	 */
	get ends() {
		return [this.start, this.end];
	}
}

/**
 * @param {i32} start where it starts
 * @returns {Range} one of two
 */
function rangeAt(start) {
	return new Range(start, start + 2);
}

module.exports = { Range, bitsOf, pair, rangeAt, scan };
