"use strict";

/** @import { i32, i64, u8, u32, f32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count a count
 * @param {number} ratio a ratio
 * @returns {i32} rejected: mixed and mismatched
 */
function mixed(count, ratio) {
	const scaled = count * ratio;
	/** @type {i32} */
	const half = count / 2;
	return ratio;
}

/**
 * @param {i32} count a count
 * @param {number} ratio a ratio
 * @returns {i32} accepted: converted explicitly
 */
function converted(count, ratio) {
	const scaled = count * (ratio | 0);
	/** @type {i32} */
	const half = (count / 2) | 0;
	/** @type {number} */
	const widened = count;
	/** @type {u32} */
	const unsigned = scaled >>> 0;
	/** @type {u8} */
	const low = scaled & 0xff;
	return Math.imul(half, low) + (widened > 0 ? unsigned & 1 : 0);
}

/**
 * @param {u8} byte a byte
 * @param {i64} big a large count
 * @param {f32} single a float
 * @returns {void}
 */
function literals(byte, big, single) {
	/** @type {u8} */
	const tooBig = 300;
	/** @type {u8} */
	const fraction = 1.5;
	/** @type {i64} */
	const notBig = 1;
	/** @type {i64} */
	const next = big + 1n;
	/** @type {f32} */
	const sum = single + single;
	/** @type {f32} */
	const rounded = Math.fround(single + single);
	if (byte) converted(byte, 1.5);
	while (byte > 0 && next > 0n) byte--;
	converted(big, sum + rounded);
}

/**
 * @param {i32} kind a kind
 * @returns {i32} accepted, but for one case
 */
const pick = (kind) => {
	switch (kind) {
		case 1:
			return kind === 1 ? 2 : 3;
		case 1.5:
			return 4;
		default:
			return -1;
	}
};

module.exports = { converted, literals, mixed, pick };
