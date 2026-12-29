/** @ironclad strict */

"use strict";

const { format, halved } = require("../files/plain");

/**
 * @returns {string} a text
 */
function shown() {
	return format(1, "a");
}

module.exports = { shown };
