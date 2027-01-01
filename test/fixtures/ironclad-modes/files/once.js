"use strict";

/**
 * @template T
 * @param {() => T} fn a function
 * @returns {() => T} it, run once
 */
const once = (fn) => {
	let value;
	return () => (value === undefined ? (value = fn()) : value);
};

module.exports = once;
