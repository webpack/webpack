"use strict";

/** @import { i32, i64, u8 } from "../../../tooling/ironclad/ironclad" */

/** @type {u8} */
const BACKSLASH = 92;

/**
 * The shape of the parser's `_readEscapedChar`: sparse character codes,
 * grouped cases and a fallthrough, on numbers only.
 * @param {i32} ch the character after a backslash
 * @param {i32} next the character after it
 * @returns {i32} the escaped character, `-1` for a line continuation
 */
function escaped(ch, next) {
	let result = ch;
	switch (ch) {
		case 110:
			return 10;
		case 114:
			return 13;
		case 116:
			result = 9;
			break;
		case 98:
			return 8;
		case 118:
			return 11;
		case 102:
			return 12;
		case 13:
			if (next === 10) result = -2;
		// falls through
		case 10:
			result = result === -2 ? -1 : -1;
			break;
		case 56:
		case 57:
			return 0;
		case BACKSLASH:
			return BACKSLASH;
		default:
			result = ch + 0;
	}
	return result;
}

/**
 * The shape of the parser's `getTokenFromCode`: punctuators, with a nested
 * `switch` on the next character.
 * @param {i32} code the character at the position
 * @param {i32} next the character after it
 * @param {i32} after the one after that
 * @returns {i32} how many characters the punctuator takes, `0` for none
 */
function punctuatorLength(code, next, after) {
	switch (code) {
		case 46:
			if (next >= 48 && next <= 57) return 0;
			return next === 46 && after === 46 ? 3 : 1;
		case 42:
			switch (next) {
				case 42:
					return after === 61 ? 3 : 2;
				case 61:
					return 2;
				default:
					return 1;
			}
		case 37:
		case 47:
			return next === 61 ? 2 : 1;
		case 40:
		case 41:
		case 59:
		case 44:
		case 91:
		case 93:
		case 123:
		case 125:
			return 1;
		default:
			return 0;
	}
}

/**
 * @param {i32} limit how many characters to count
 * @returns {i32} how many of `0` to `limit` are spaces or tabs, skipping the rest with `continue`
 */
function countBlanks(limit) {
	let count = 0;
	for (let ch = 0; ch < limit; ch++) {
		switch (ch) {
			case 9:
			case 32:
				count++;
				break;
			default:
				continue;
		}
		count += 100;
	}
	return count;
}

/**
 * @param {i32} value a value far apart from the others
 * @returns {i32} which one it is, tested in order
 */
function sparse(value) {
	switch (value) {
		case -1000000:
			return 1;
		case 0:
			return 2;
		case 0:
			return 3;
		case 1000000:
			return 4;
	}
	return 5;
}

/**
 * @param {number} value a number
 * @returns {i32} which one it is
 */
function floats(value) {
	switch (value) {
		case 0.5:
			return 1;
		case -1:
			return 2;
		default:
			return 0;
	}
}

/**
 * @param {i64} value a large integer
 * @param {i64} other a value to match first
 * @returns {i32} which one it is
 */
function wide(value, other) {
	switch (value) {
		default:
			return 0;
		case other:
			return 1;
		case 9007199254740993n:
			return 2;
	}
}

/**
 * @param {i32} value a value
 * @param {i32} BACKSLASH a parameter hiding the constant of that name
 * @returns {i32} which case matched, tested in order
 */
function shadowed(value, BACKSLASH) {
	switch (value) {
		case 1:
			return 1;
		case 2:
			return 2;
		case BACKSLASH:
			return 3;
	}
	return 0;
}

module.exports = {
	countBlanks,
	escaped,
	floats,
	punctuatorLength,
	shadowed,
	sparse,
	wide
};
