/** @ironclad strict */

"use strict";

/** @import { f64, i32, u8 } from "../../../../tooling/ironclad/ironclad" */

class Tally {
	/**
	 * @param {(value: i32) => i32} run called while it is made
	 * @param {i32} count how often
	 */
	constructor(run, count) {
		let sum = 0;
		for (let i = 0; i < count; i++) sum += run(i);
		/** @type {i32} */
		this.sum = sum;
	}
}

/**
 * @param {i32} by a number a closure given to a constructor reads
 * @param {i32} count how often that runs
 * @returns {i32} the sum of what it gives
 */
function tallied(by, count) {
	const tally = new Tally((value) => value + by, count);
	return tally.sum;
}

/**
 * @param {(value: i32) => i32} run a function
 * @param {i32} count how often it runs
 * @returns {i32} the sum of what it gives
 */
function sumOf(run, count) {
	let sum = 0;
	for (let i = 0; i < count; i++) sum += run(i);
	return sum;
}

/**
 * @param {string} text a text
 * @param {(word: string, at: i32) => string} change what each word becomes
 * @returns {string} the changed words
 */
function eachWord(text, change) {
	const held = "words of " + text;
	let out = "";
	let from = 0;
	for (let i = 0; i <= text.length; i++) {
		if (i < text.length && text.charAt(i) !== " ") continue;
		out += change(text.slice(from, i), from) + ";";
		from = i + 1;
	}
	return out + held;
}

/**
 * @param {((value: f64) => boolean)=} test a function, or none
 * @param {((kind: string | undefined) => void) | null=} told another
 * @returns {string} what they gave
 */
function maybe(test, told) {
	let out = "none";
	if (test) out = test(1.5) ? "yes" : "no";
	if (told) {
		told(out);
		told(undefined);
	}
	return out;
}

/**
 * @param {i32} value a number
 * @returns {i32} its square
 */
function square(value) {
	return value * value;
}

/**
 * @param {(run: (value: i32) => i32) => i32} take a function that takes one
 * @param {i32} base what the function given adds
 * @returns {i32} what it gives
 */
function lend(take, base) {
	return take((value) => value + base) * 100 + take(square);
}

/**
 * @param {(value: i32) => i32} run a function
 * @param {(run: (value: i32) => i32) => boolean} check what it is passed on to
 * @returns {boolean} what that says
 */
function passOn(run, check) {
	return check(run);
}

/**
 * @param {() => void} run a function that may throw
 * @returns {string} the `Error` it threw
 */
function thrownBy(run) {
	const held = "held " + String(1);
	try {
		run();
	} catch (err) {
		return held + " " + err.name + ": " + err.message;
	}
	return held;
}

/**
 * @param {() => u8} run a function
 * @returns {i32} what it gives
 */
function byteOf(run) {
	return run();
}

module.exports = {
	byteOf,
	eachWord,
	lend,
	maybe,
	passOn,
	Tally,
	square,
	sumOf,
	tallied,
	thrownBy
};
