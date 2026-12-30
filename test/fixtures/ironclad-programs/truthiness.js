"use strict";

// Conditions read as JavaScript reads them: `undefined`, `null`, `0`, `NaN`
// and `""` are false, anything else true.

/** @import { f32, f64, i32, u8 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count an integer
 * @param {f64} ratio a double
 * @param {string} text a text
 * @returns {i32} a bit for each one that holds
 */
function plain(count, ratio, text) {
	/** @type {u8} */
	const byte = count & 255;
	/** @type {f32} */
	const single = Math.fround(ratio);
	let bits = 0;
	if (count) bits |= 1;
	if (ratio) bits |= 2;
	if (text) bits |= 4;
	if (byte) bits |= 8;
	if (single) bits |= 16;
	if (!text || !count) bits |= 32;
	return bits + (text && ratio ? 64 : 0);
}

/**
 * @param {i32} pick which values are missing
 * @param {string} text a text
 * @param {f64} ratio a double
 * @returns {i32} a bit for each one that holds
 */
function optional(pick, text, ratio) {
	/** @type {string | undefined} */
	const word = (pick & 1) === 0 ? text : undefined;
	/** @type {i32 | undefined} */
	const number = (pick & 2) === 0 ? pick : undefined;
	/** @type {f64 | undefined} */
	const double = (pick & 4) === 0 ? ratio : undefined;
	/** @type {f32 | undefined} */
	const single = (pick & 4) === 0 ? Math.fround(ratio) : undefined;
	const match = /a/.exec(text);
	let bits = 0;
	if (word) bits |= 1;
	if (number) bits |= 2;
	if (double) bits |= 4;
	if (match) bits |= 8;
	if (single) bits |= 64;
	let loops = 0;
	while (loops < 3 && word) loops++;
	return bits + loops * 16 * 8;
}

module.exports = { optional, plain };
