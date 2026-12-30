"use strict";

// A module's constant error, thrown again and again: each catch holds the
// same error, so `===` tells it from one made anew.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const NOT_A_TYPE = new Error("not a type");

/**
 * @param {i32} value a number
 * @returns {i32} it, when it is not negative
 */
function typed(value) {
	if (value < 0) throw NOT_A_TYPE;
	if (value > 9) throw new SyntaxError("not a type");
	return value;
}

/**
 * @param {i32} value a number
 * @returns {string} what was caught: the constant, another error or none
 */
function thrownConstant(value) {
	try {
		return `${typed(value)}`;
	} catch (error) {
		if (error === NOT_A_TYPE) return `constant ${error.message}`;
		if (error instanceof SyntaxError) return `made ${error.message}`;
		return "other";
	}
}

/**
 * @param {i32} value a number
 * @returns {string} the constant, caught and thrown on once
 */
function rethrownConstant(value) {
	try {
		try {
			typed(value);
		} catch (error) {
			throw error;
		}
		return "none";
	} catch (error) {
		return error === NOT_A_TYPE ? "constant" : "made";
	}
}

module.exports = { rethrownConstant, thrownConstant };
