"use strict";

/** @import { i32, i64 } from "../../../tooling/ironclad/numbers" */

const limit = 10;
limit.toString();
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
	return Math.round(a) | 0;
}

/**
 * @returns {void} nothing
 */
function uninitialized() {
	/** @type {i32} */
	let value;
	value = 1;
}

/**
 * @param {i32} a an integer
 * @returns {i32} it
 */
function defaulted(a = 1) {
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
 * @returns {number} it plus pi
 */
function property(a) {
	return a + Math.PI;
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
	return "yes";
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
