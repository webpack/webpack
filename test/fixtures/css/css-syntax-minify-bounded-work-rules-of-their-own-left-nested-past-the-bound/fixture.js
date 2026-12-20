"use strict";

// A long parent whose first rules each write a rule of their own - a dark-scheme
// rule and a prefixed copy - ahead of 256 more: past the bound on what writing
// them out adds, they stay nested in the parent with the rest.
const { repeat } = require("../_shared/record");

/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	`.${"a".repeat(32768)}{.child{color-scheme:light dark;color:light-dark(red,blue)}b:autofill{top:0}${repeat(256, (i) => `.c${i}{top:${i}px}`)}}`;

module.exports = { source };
