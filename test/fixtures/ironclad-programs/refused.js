"use strict";

/** @import { i32, i64 } from "../../../tooling/ironclad/ironclad" */

const limit = 10;
limit.toExponential();
globalThis.value = limit;

/**
 * @returns {void} nothing
 */
function branches() {
	switch (limit) {
	}
}

/**
 * @param {number} a a number
 * @returns {number} its remainder
 */
function remainder(a) {
	return a % 2;
}

/**
 * @param {i32} a an integer
 * @returns {number} its power
 */
function power(a) {
	return a ** 2;
}

/**
 * @returns {void} nothing
 */
function labelled() {
	outer: for (;;) {
		for (;;) break outer;
	}
}

/**
 * @returns {void} nothing
 */
function global() {
	count++;
}

/**
 * @param {i32} a an integer
 * @returns {i32} it
 */
function external(a) {
	return Math.random(a) | 0;
}

/**
 * @returns {void} nothing
 */
function uninitialized() {
	// Nothing it is given has a type.
	let value;
	value = undefined;
}

/**
 * @param {i32} a an integer
 * @returns {i32} it
 */
function defaulted(a = limit) {
	return a;
}

/**
 * @returns {string} a string
 */
function text() {
	return "text";
}

/**
 * @param {i32} a an integer
 * @returns {number} it plus the smallest step past one
 */
function property(a) {
	return a + Number.EPSILON;
}

/**
 * @param {i64} big a large integer
 * @returns {number} it as a number
 */
function plus(big) {
	return +big;
}

/**
 * @returns {boolean} a flag
 */
function flag() {
	return null;
}

/**
 * @param {boolean} a a flag
 * @param {boolean} b another
 * @returns {boolean} the first that is set
 */
function nullish(a, b) {
	return a ?? b;
}

/**
 * @param {i64} big a large integer
 * @returns {i32} its bits flipped
 */
function flipped(big) {
	return ~big;
}

/**
 * @param {i32} a an integer
 * @returns {void} nothing
 */
function voided(a) {
	void a;
}

/**
 * @returns {void} nothing
 */
function tooFew() {
	defaulted();
}

/**
 * @param {i32} a an integer
 * @returns {void} nothing
 */
function unknownCall(a) {
	unknown(a);
}

/**
 * @param {i32} a an integer
 * @returns {void} nothing
 */
function computedCall(a) {
	Math["abs"](a);
}

let state = 0;
const DOUBLE = state * 2;

/**
 * @returns {void} nothing
 */
function writesConstant() {
	limit = 2;
}

const { MAXIMUM_PAGES, load8 } = require("../../../tooling/ironclad/memory");
const { gcd } = require("./gcd");

/**
 * @returns {i32} a byte
 */
function notIntrinsic() {
	MAXIMUM_PAGES();
	return load8(0);
}

const Broken = { Off: limit, On: state };
/** @type {i32} */
const HALF = limit / 2;
/** @type {i64} */
const BIG_HALF = 4n / 2n;
/** @type {i64} */
const MIXED = 4n + limit;
/** @type {i32} */
const NEGATED_PI = -Math.PI;
/** @type {i32} */
const BANG = !limit;
/** @type {i32} */
const NONE = null;
const NOT_LIMIT = !limit;
const UNDECLARED = nowhere;
const AGAIN = UNDECLARED;
/** @type {i32} */
const DECLARED_UNDECLARED = nowhere;
const Computed = { ["a"]: 1 };

const WORDS = /\w+/g;
const LOWER = /[a-z]/;

/**
 * @param {string} text a text
 * @returns {i32} what a regular expression method other than `test` gives
 */
function regexpExec(text) {
	LOWER.exec(text);
	return LOWER.source.length;
}

/**
 * @param {i32} n a number
 * @returns {i32} what leaving a `try` by `break` gives
 */
function brokenOut(n) {
	let total = 0;
	for (let i = 0; i < n; i++) {
		try {
			if (i > 2) break;
			total += i;
		} finally {
			total += 10;
		}
	}
	return total;
}

/**
 * @typedef {object} Hooks
 * @property {(() => i32)=} count a count
 * @property {i32=} limit a limit
 * @property {{ depth: i32 }=} options what has braces in its type
 * @property {(string)[]=} names a type in parentheses that is no function
 */

/**
 * @param {Hooks} hooks hooks
 * @returns {i32} what a number the host may leave out gives
 */
function leftOutLimit(hooks) {
	return hooks.limit + hooks.options.depth + hooks.names.length;
}

/**
 * @param {Hooks} hooks hooks
 * @returns {i32} what an undeclared hook gives
 */
function undeclaredHook(hooks) {
	return hooks.missing;
}

/**
 * @param {Hooks} hooks hooks
 * @returns {i32} what calling a value gives
 */
function calledValue(hooks) {
	return hooks.limit();
}

/**
 * @param {Hooks} hooks hooks
 * @returns {i32} what too many arguments give
 */
function tooManyArguments(hooks) {
	return hooks.count(1);
}

/**
 * @returns {i32} a module-level constant refused where it is declared
 */
function readsRefused() {
	return HALF;
}

module.exports.wrong = 1;

module.exports = {
	branches,
	computedCall,
	defaulted,
	external,
	flag,
	flipped,
	global,
	labelled,
	limit,
	missing,
	notIntrinsic,
	nullish,
	plus,
	power,
	property,
	remainder,
	text,
	tooFew,
	uninitialized,
	unknownCall,
	voided,
	writesConstant,
	[limit]: limit
};

const [FIRST] = [limit];
