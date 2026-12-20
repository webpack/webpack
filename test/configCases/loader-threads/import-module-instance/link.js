"use strict";

const NAMES = require("./names");

/**
 * Builds a link of the chain `index.js` walks: each module requires the next,
 * so webpack starts its build only once the one before has finished.
 * @param {string} name the module's name
 * @param {Record<string, string | number | boolean | number[] | string[] | null>} result what the loader saw
 * @returns {string} the module's source
 */
module.exports = (name, result) => {
	const next = NAMES[NAMES.indexOf(name) + 1];
	return `module.exports = ${JSON.stringify({ name, result })};
module.exports.next = ${next ? `require("./changed.txt?${next}")` : "null"};`;
};
