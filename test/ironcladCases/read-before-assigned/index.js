"use strict";

// Rust's `let x;`: a binding declared without a value holds none until it is
// assigned. A read before that is E0381; the first assignment is no
// reassignment, and a second one is E0384.

/**
 * @param {boolean} flag which branch runs
 * @returns {string} assigned on every path, which Rust accepts
 */
const kind = (flag) => {
	let name;
	if (flag) {
		name = "on";
	} else {
		name = "off";
	}
	return name;
};

/**
 * @param {boolean} flag whether a value is set
 * @returns {number | undefined} unset when `flag` is false: E0381
 */
const pick = (flag) => {
	let value;
	if (flag) value = 1;
	return value;
};

/**
 * @returns {{ total: number }} counted up from no value: E0381
 */
const count = () => {
	let total;
	total += 1;
	return { total };
};

/**
 * @returns {number} assigned twice: E0384
 */
const twice = () => {
	let result;
	result = 1;
	result = 2;
	return result;
};

/**
 * @returns {number} its `@type` allows `undefined`, so it starts as `None`, and
 * setting it later is a reassignment: E0384, not E0381
 */
const lazy = () => {
	/** @type {number | undefined} */
	let cached;
	if (cached === undefined) cached = 3;
	return cached;
};

/**
 * @typedef {object} Entry
 * @property {string=} trace where it was logged, when known
 */

/**
 * @param {boolean} flag whether a trace is known
 * @returns {string | undefined} an optional property's type allows `undefined`,
 * so it starts as `None`, and setting it is E0384, not E0381
 */
const traced = (flag) => {
	/** @type {Entry["trace"]} */
	let trace;
	if (flag) trace = "here";
	return trace;
};

module.exports.run = () => {
	kind(true);
	kind(false);
	pick(true);
	pick(false);
	count();
	twice();
	lazy();
	traced(true);
	traced(false);
};
