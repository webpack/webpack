"use strict";

// An options parameter an `@overload` narrows to "without `report`", as
// `parseProgram`'s first overload does with `parseError`: read as the options.

/**
 * @typedef {object} Options
 * @property {((text: string) => void)=} report called with each text read
 * @property {boolean=} upper whether to shout
 */

/**
 * @overload
 * @param {string} text a text
 * @param {Options & { report?: undefined }=} options what to do with it
 * @returns {string} it, perhaps shouted
 */
/**
 * @overload
 * @param {string} text a text
 * @param {Options=} options what to do with it, and whom to report it to
 * @returns {string} it, perhaps shouted
 */
/**
 * @param {string} text a text
 * @param {Options=} options what to do with it, and whom to report it to
 * @returns {string} it, perhaps shouted
 */
const read = (text, options = {}) => {
	if (options.report !== undefined) options.report(text);
	return options.upper === true ? text.toUpperCase() : text;
};

/**
 * @param {string} text a text
 * @returns {string} it, read with no options
 */
function narrowedOptions(text) {
	return `${read(text)}|${read(text)}`;
}

module.exports = { narrowedOptions };
