"use strict";

/** @import { i32, f64 } from "../../../../tooling/ironclad/ironclad" */

/** @type {i32} */
const LIMIT = 10;
/**
 * @param {i32} a a number
 * @returns {i32} twice that
 */
const twice = (a) => a * 2;
/**
 * @param {i32} value a value
 * @param {i32=} low its least
 * @param {i32=} high its most
 * @returns {i32} the value between them
 */
function clamp(value, low = 0, high) {
	const top = high === undefined ? LIMIT : high;
	return value < low ? low : value > top ? top : value;
}
/**
 * @param {f64[]} values numbers
 * @returns {f64} their mean
 */
const mean = (values) => {
	/** @type {f64} */
	let total = 0;
	/** @type {i32} */
	let count = 0;
	for (const value of values) {
		total += value;
		count++;
	}
	return total / count;
};
/**
 * @returns {f64} a sum
 */
const main = () => twice(3) + clamp(40) + clamp(-3, 1, 5) + mean([1, 2.5, 4]);

module.exports = { twice, main };
