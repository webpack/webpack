"use strict";

/** @import { i32, i64, u8, f32 } from "../../../tooling/ironclad/ironclad" */
/** @typedef {i32} Index */

/**
 * @param {Index} index where to read
 * @param {u8} byte what to add
 * @param {number=} scale how much to scale by
 * @returns {f32} the sum
 */
function add(index, byte, scale = 1) {
	return (index + byte) * scale;
}

/**
 * @param {i64} big a large count
 * @returns {i64} the next one
 */
const next = (big) => big + BigInt(1);

/** @type {i32} */
const zero = 0;

/** @type {string} */
const label = "sum";

const untyped = add(zero, 1);

module.exports = { add, label, next, untyped };
