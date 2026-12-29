/** @ironclad strict */

"use strict";

/**
 * @param {string} text a text
 * @returns {string} it backwards
 */
function reversed(text) {
	let out = "";
	for (let i = text.length - 1; i >= 0; i--) out += text.charAt(i);
	return out;
}

module.exports.reversed = reversed;
