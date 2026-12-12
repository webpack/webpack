"use strict";

// What `@overload` copies and owners given a new value refuse.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @overload
 * @param {string} value a text
 * @returns {i32} its length
 */
/**
 * @param {string | i32[]} value a text, or numbers
 * @returns {i32} how many it holds
 * @borrow value
 */
const sized = (value) => {
	if (typeof value === "string") return value.length;
	return 0;
};

/**
 * @returns {i32} a call no overload of `sized` takes
 */
function unsized() {
	return sized(true);
}

/**
 * @returns {i32} a call leaving out what every overload of `sized` needs
 */
function empty() {
	return sized();
}

/**
 * @returns {i32} an array given a new one while a loop borrows it
 */
function replaced() {
	let items = [1, 2];
	let total = 0;
	for (const item of items) {
		total += item;
		items = [3];
	}
	return total + items.length;
}

/**
 * @overload
 * @param {string} value a text
 * @param {true} strict whether to be strict
 * @returns {i32} its length
 */
/**
 * @param {string} value a text
 * @param {boolean} strict whether to be strict
 * @returns {i32} its length when strict
 * @borrow value
 */
const strictly = (value, strict) => (strict ? value.length : 0);

/**
 * @returns {i32} a call giving a number where an overload has a constant
 */
function numbered() {
	return strictly("a", 1);
}

module.exports = { empty, numbered, replaced, unsized };
