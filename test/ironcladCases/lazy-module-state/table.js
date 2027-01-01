"use strict";

const CLASSES = new Uint8Array(128);
CLASSES.fill(0);
for (let code = 65; code < 91; code++) CLASSES[code] = 1;

// Where a `RegExp` searches from next is its own state: setting it is no write.
const DIGIT = /\d/g;

/**
 * @param {number} code a character's code
 * @returns {number} its class
 */
module.exports.classOf = (code) => CLASSES[code];

/**
 * @param {number} code a character's code
 * @returns {void}
 */
module.exports.mark = (code) => {
	CLASSES[code] = 2;
};

/**
 * @param {string} text text
 * @param {i32} from where to search from
 * @returns {number} where its next digit ends, `-1` when it has none
 */
module.exports.next = (text, from) => {
	/** @type {Mutable<{ from: number }>} */
	const range = { from: -1 };
	range.from = from;
	DIGIT.lastIndex = from;
	return DIGIT.test(text) ? DIGIT.lastIndex - from : range.from;
};
