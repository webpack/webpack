"use strict";

// An empty separator splits a text into its code units.

// call: counts()
// call: joined()
// call: given()

/**
 * @returns {number} how many pieces
 */
const counts = () =>
	"abc".split("").length * 100 +
	"".split("").length * 10 +
	"a\u{1f600}b".split("").length;

/**
 * @returns {string} the pieces of a text of two-byte units
 */
const joined = () => "h\u00e9\u4e2d".split("").join("-");

/**
 * @param {string} text a text
 * @param {string} separator what is between its pieces
 * @returns {string} the pieces
 */
const pieces = (text, separator) => text.split(separator).join("|");

/**
 * @returns {string} by a separator known only as it runs
 */
const given = () => pieces("a,b", ",") + pieces("a,b", "") + pieces("", ",");

module.exports = { counts, given, joined };
