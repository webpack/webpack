"use strict";

/**
 * @param {number} value value to return
 * @returns {number} the value
 */
exports.echo = (value) => value;

/**
 * @param {number} value value to increment
 * @returns {number} the next value
 */
exports.then = (value) => {
	if (typeof value !== "number") {
		throw new TypeError("then expects a number");
	}
	return value + 1;
};
