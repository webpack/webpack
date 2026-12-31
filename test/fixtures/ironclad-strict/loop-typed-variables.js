"use strict";

// A `let x;` takes its type from its first assignment, in a `do` loop's body too,
// whose test reads it after.

// call: quoted('  "')
// call: quoted("  x")

/**
 * @param {i32} code a character's code
 * @returns {boolean} whether it is a space or a tab
 */
const isBlank = (code) => code === 32 || code === 9;

/**
 * @param {string} text a text
 * @returns {i32} where its first quote after blanks ends, -1 for none
 */
const quoted = (text) => {
	let at = -1;
	let code;
	do {
		code = text.charCodeAt(++at);
	} while (isBlank(code));
	return code === 34 ? at + 1 : -1;
};

module.exports = { quoted };
