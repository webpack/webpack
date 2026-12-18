"use strict";

// A new string written into a boxed binding, one holding a number or a string:
// the binding borrows it, so something must own it until the binding's scope ends.

/**
 * @param {string} str digits
 * @returns {string} them without separators
 */
const withoutSeparators = (str) => str.replace(/_/g, "");

/**
 * @param {string} str digits
 * @returns {CompiledAs<bigint, typeof withoutSeparators>} its value; compiled, the digits
 */
const stringToBigInt = (str) => BigInt(withoutSeparators(str));

class Reader {
	constructor() {
		/** @type {number | bigint | null} */
		this.value = null;
	}

	/**
	 * @param {number | bigint | null} value what to keep
	 * @returns {void}
	 */
	finish(value) {
		this.value = value;
	}

	/**
	 * @param {string} text a literal
	 * @returns {void}
	 */
	read(text) {
		/** @type {number | bigint | null} */
		let val = text.length;
		if (text.length > 2) {
			val = stringToBigInt(text.slice(0, 3));
		}
		this.finish(val);
	}
}

/**
 * @param {string} text a literal
 * @returns {number} how many times it was read
 */
function readMany(text) {
	/** @type {Mutable<Reader>} */
	const reader = new Reader();
	let count = 0;
	for (let i = 0; i < 20; i++) {
		reader.read(text);
		count++;
	}
	return count;
}

/**
 * @param {string} text a literal
 * @returns {number} the length of the string a boxed binding starts with
 */
function startsBoxed(text) {
	/** @type {number | string | null} */
	const val = text.slice(0, 3).replace(/_/g, "");
	return typeof val === "string" ? val.length : -1;
}

module.exports = { readMany, startsBoxed };
