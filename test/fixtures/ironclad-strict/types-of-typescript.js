"use strict";

// Types a script names by `.js` where only a `.ts` holds them, read whether or
// not another file has loaded that one first.

// call: sized(4)

/** @typedef {import("./files/only-types.js").Size} Size */
/** @typedef {import("./files/only-types.js").Unit} Unit */

/**
 * @param {Borrowed<Size>} size a size
 * @param {Unit} unit its unit
 * @returns {string} both
 */
const text = (size, unit) => `${size.name}: ${size.length}${unit}`;

/**
 * @param {number} length a length
 * @returns {string} the text of a size of that length
 */
const sized = (length) => {
	/** @type {Size} */
	const size = { name: "width", length };
	return `${text(size, "px")} ${text(size, "em")}`;
};

module.exports = { sized };
