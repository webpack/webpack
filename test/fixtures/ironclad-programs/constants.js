"use strict";

/** @import { f32, i32, i64, u32 } from "../../../tooling/ironclad/ironclad" */

const BASE = 6;
const SHIFT = 2;
const OR = BASE | 1;
const AND = BASE & 3;
const XOR = BASE ^ 5;
const LEFT = BASE << SHIFT;
const RIGHT = -BASE >> 1;
const UNSIGNED = -BASE >>> 28;
const SUM = BASE + SHIFT;
const DIFFERENCE = BASE - SHIFT;
const PRODUCT = BASE * SHIFT;
const NOT = ~BASE;

const ON = true;
/** @type {f32} */
const SCALE = 0.5;
const SQUARED = SCALE * SCALE;
const RATE = 0.5;
const DOUBLE_RATE = RATE + RATE;

// Past an `i32`, and the least one there is.
const PAST = 4294967295;
const FAR = 18014398509481984;
const LEAST = -2147483648;

const BIG = 5n;
const BIG_OR = BIG | 2n;
const BIG_AND = BIG & 4n;
const BIG_XOR = BIG ^ 1n;
const BIG_LEFT = BIG << 3n;
const BIG_RIGHT = BIG >> 1n;
const BIG_SUM = BIG + 1n;
const BIG_DIFFERENCE = BIG - 1n;
const BIG_PRODUCT = BIG * 3n;
const BIG_NOT = ~BIG;

const Mode = {
	Off: 0,
	On: BASE,
	Both: OR | AND
};

// A member of the enum read into a constant, as the CSS parser's `NODE_TYPE_AT_RULE` is.
const MODE_ON = Mode.On;

/**
 * @returns {i32} the folded constants, together
 */
function folded() {
	return (
		OR + AND * 10 + XOR * 100 + LEFT * 1000 + RIGHT + NOT + SUM * DIFFERENCE + PRODUCT
	);
}

/**
 * @returns {boolean} whether `>>>` folded to an unsigned value, and `true` to itself
 */
function unsigned() {
	return UNSIGNED === 15 && ON;
}

/**
 * @returns {f32} a folded `f32` constant
 */
function squared() {
	return SQUARED;
}

/**
 * @returns {number} a folded `f64` constant
 */
function doubleRate() {
	return DOUBLE_RATE;
}

/**
 * @returns {i64} the folded 64-bit constants, together
 */
function wide() {
	return (
		BIG_OR +
		BIG_AND * 10n +
		BIG_XOR * 100n +
		BIG_LEFT * 1000n +
		BIG_RIGHT +
		BIG_SUM +
		BIG_DIFFERENCE +
		BIG_PRODUCT +
		BIG_NOT
	);
}

/**
 * @param {i32} mode a mode
 * @returns {i32} what a `switch` over the enum gives
 */
function mode(mode) {
	switch (mode) {
		case Mode.Off:
			return 1;
		case MODE_ON:
			return 2;
		case Mode.Both:
			return 3;
		default:
			return 0;
	}
}

/**
 * @param {i32} value a value
 * @returns {i32} it wrapped to 8 and 16 bits, signed, as typed arrays keep it
 */
function narrow(value) {
	/** @type {Mutable<Int8Array>} */
	const bytes = new Int8Array(1);
	/** @type {Mutable<Int16Array>} */
	const shorts = new Int16Array(1);
	bytes[0] = value;
	shorts[0] = value;
	return bytes[0] * 100000 + shorts[0];
}

/**
 * @param {u32} a an unsigned number
 * @param {u32} b another
 * @param {number} c a float
 * @param {i32} d a signed number
 * @returns {number} the greatest and least unsigned, the least float and the greatest signed, together
 */
function extremes(a, b, c, d) {
	return (
		Number(Math.max(a, b)) +
		Number(Math.min(a, b)) +
		Math.min(c, 0.5, -c) +
		Number(Math.max(d, -d, 3))
	);
}

/**
 * @param {number} value a number
 * @returns {number} it with constants past an `i32`, and the least `i32`
 */
function large(value) {
	return value + PAST + FAR / PAST + LEAST;
}

module.exports = {
	large,
	doubleRate,
	extremes, folded, mode, narrow, squared, unsigned, wide };
