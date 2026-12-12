"use strict";

// What an `@overload` copy decides when the program compiles: each rule of
// the folding, a branch it never takes left out of the copy.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/** @typedef {{ size: i32 }} Box */

/**
 * @overload
 * @param {string} value a text
 * @param {true} strict whether to be strict
 * @param {i32=} limit how far to read
 * @returns {string} what it is
 */
/**
 * @overload
 * @param {number} value a number
 * @param {false} strict whether to be strict
 * @return {string} what it is
 */
/**
 * @overload
 * @param {boolean} value a flag
 * @returns {string} what it is
 */
/**
 * @overload
 * @param {Box} value a box
 * @param {true} strict whether to be strict
 * @returns {string} what it is
 */
/**
 * @param {string | number | boolean | Box} value a text, a number, a flag or a box
 * @param {boolean=} strict whether to be strict
 * @param {i32=} limit how far to read
 * @returns {string} what it is
 * @borrow value
 */
const describe = (value, strict, limit) => {
	const text = typeof value === "string" ? value : undefined;
	const box = typeof value === "object" ? value : null;
	if (text !== undefined && !strict) return "loose text";
	if (typeof value === "number" && strict === false) {
		return `number ${value}${strict}`;
	}
	if (typeof value === "boolean") return value ? "yes" : "no";
	if (box) return `box ${box.size}`;
	const isText = typeof value === "string";
	const bound = typeof value === "string" ? limit : undefined;
	const unit = 1 ? 1 : 0;
	const sign = -1 ? 1 : 0;
	if (strict && !(text === undefined)) {
		const kept = limit === undefined ? -1 : limit;
		const capped = text !== undefined && kept > 0 ? kept : 0;
		const shown = bound === undefined ? "" : String(bound);
		const nulled = text === null ? 1 : 0;
		const none = !limit;
		return `text ${text}${kept}${strict}${isText}${shown}${unit}${sign}${nulled}${none}${capped}`;
	}
	if (typeof value !== "string" || (limit !== undefined && limit < 0)) {
		return "other";
	}
	return "never";
};

/**
 * @param {i32} n a number
 * @returns {string} what each copy makes of it
 */
function folding(n) {
	/** @type {Box} */
	const box = { size: n };
	return `${describe("t", true)},${describe("t", true, n)},${describe(n, false)},${describe(n > 0)},${describe(box, true)}`;
}

module.exports = { folding };
