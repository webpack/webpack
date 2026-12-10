"use strict";

const MINIFIED = Boolean(process.env.WEBPACK_TEST_MINIMIZE);

/**
 * Matches the minified form of unminified runtime text: renamed `__webpack_require__`,
 * `module` and `exports`, dropped spaces; a url literal must stay a quoted string.
 * @param {string} text expected unminified text
 * @returns {RegExp} pattern for the same code once minified
 */
const pattern = (text) =>
	new RegExp(
		text
			.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")
			.replace(/\b(?:__webpack_require__|module|exports)\b/g, "[\\w$]+")
			.replace(/"/g, "[\"']")
			.replace(/ /g, "\\s*")
	);

/**
 * @param {string} text expected unminified text
 * @returns {string} code for a `DefinePlugin` needle: the text, or a regexp when minified
 */
const needle = (text) =>
	MINIFIED ? String(pattern(text)) : JSON.stringify(text);

module.exports = { MINIFIED, needle, pattern };
