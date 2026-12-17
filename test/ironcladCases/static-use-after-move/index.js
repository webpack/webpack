"use strict";

// Rust checks a move on every path, run or not: a value moved by `x.f = a`,
// then used where that move reaches, is E0382 even on a path no run takes.
// Other branches, a `return` after the move, and a new value end its reach.

/**
 * @typedef {object} Built
 * @property {number} code its exit code
 */

/** @typedef {{ last: Built | null }} Log */

/**
 * @param {Built} result what was built
 * @param {boolean} failed whether the build failed, never true in the run
 * @returns {number} its code, read after the move on the failing path: E0382
 */
const report = (result, failed) => {
	/** @type {Mutable<Log>} */
	const log = { last: null };
	if (failed) {
		log.last = result;
	}
	return result.code;
};

/**
 * @param {Built} result what was built
 * @param {boolean} failed whether the build failed
 * @returns {number} moved on one side, read on the other
 */
const either = (result, failed) => {
	/** @type {Mutable<Log>} */
	const log = { last: null };
	if (failed) {
		log.last = result;
	} else {
		return result.code;
	}
	return 0;
};

/**
 * @param {Built} result what was built
 * @param {boolean} failed whether the build failed
 * @returns {number} the path that moves it returns first
 */
const early = (result, failed) => {
	/** @type {Mutable<Log>} */
	const log = { last: null };
	if (failed) {
		log.last = result;
		return -1;
	}
	return result.code;
};

/**
 * @param {boolean} failed whether the build failed
 * @returns {number} given a new value before it is read
 */
const renewed = (failed) => {
	/** @type {Mutable<Log>} */
	const log = { last: null };
	/** @type {Mutable<{ code: number; }>} */
	let result = { code: 1 };
	if (failed) {
		log.last = result;
		result = { code: 2 };
	}
	return result.code;
};

/**
 * @param {number} count how many turns, never more than one in the run
 * @returns {number} moved on one turn, read on the next: E0382
 */
const looped = (count) => {
	/** @type {Mutable<Log>} */
	const log = { last: null };
	const result = { code: 1 };
	/** @type {Mutable<number>} */
	let total = 0;
	for (let turn = 0; turn < count; turn++) {
		total += result.code;
		if (turn > 0) log.last = result;
	}
	return total;
};

/**
 * @param {boolean} failed whether the build failed
 * @returns {number} a number is copied, never moved
 */
const counted = (failed) => {
	/** @type {Mutable<{ last: number }>} */
	const log = { last: 0 };
	const code = 1;
	if (failed) log.last = code;
	return code;
};

/**
 * @template T
 * @param {T} value anything, a number or a function included
 * @param {boolean} failed whether the build failed
 * @returns {T} a `@template` type is not known to move
 */
const generic = (value, failed) => {
	/** @type {Mutable<{ last: T | null }>} */
	const log = { last: null };
	if (failed) log.last = value;
	return value;
};

module.exports.run = () => {
	report({ code: 0 }, false);
	either({ code: 0 }, false);
	early({ code: 0 }, false);
	renewed(false);
	looped(1);
	counted(false);
	generic(1, false);
};
