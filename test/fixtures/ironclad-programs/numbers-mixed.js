"use strict";

// Integers and doubles meeting as JavaScript's numbers do, and a double
// stored where an integer goes, checked when it runs.

/** @import { f32, f64, i32, u8, u32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count an integer
 * @param {number} scale a double
 * @param {u32} wide an unsigned integer
 * @param {f32} small a float
 * @returns {f64} what they make together
 */
function mixed(count, scale, wide, small) {
	let total = count * scale + wide;
	if (count < scale) total += 0.5;
	return total + small + count / 2;
}

/**
 * @param {number} position a double that holds an integer
 * @param {string} text a text
 * @returns {i32} the code unit there, read through an integer
 */
function narrowed(position, text) {
	/** @type {i32} */
	const at = position;
	/** @type {u32} */
	const unsigned = position * 2;
	return text.charCodeAt(at) + unsigned;
}

/**
 * @param {f32} small a float that holds an integer
 * @returns {i32} it as an integer
 */
function narrowedFloat(small) {
	/** @type {i32} */
	const whole = small;
	return whole + 1;
}

/**
 * @param {i32} count an integer
 * @returns {f64} a sum over lists of doubles written with integers
 */
function listed(count) {
	/** @type {number[]} */
	const values = [count, 1, count * 2];
	/**
	 * @type {Mutable<Map<string, number[]>>}
	 */
	const held = new Map();
	held.set("a", [count, count + 1]);
	const together = [count, 0.25];
	let total = together[0] + together[1];
	for (const value of values) total += value;
	const kept = held.get("a");
	if (kept !== undefined) total += kept[1];
	return total;
}

/**
 * @param {u8} small a byte
 * @returns {f64} it with literals past its range: an integer, then a fraction
 */
function pastRange(small) {
	/** @type {i32} */
	const wider = small + 300;
	return wider + small * 0.5;
}

/**
 * @param {i32} value an integer
 * @returns {i32} it through a byte and an unsigned integer, each checked
 */
function narrowedInteger(value) {
	/** @type {u8} */
	const byte = value;
	/** @type {u32} */
	const unsigned = value + 1;
	/** @type {i32} */
	const back = unsigned;
	return byte + back;
}

/**
 * @param {f64} a a double
 * @param {f64} b another
 * @returns {f64} the remainder of one by the other, plus one to the other's power
 */
function remainderPower(a, b) {
	return (a % b) + a ** b;
}

module.exports = {
	remainderPower,
	listed,
	mixed,
	narrowed,
	narrowedFloat,
	narrowedInteger,
	pastRange
};
