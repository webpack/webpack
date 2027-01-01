"use strict";

// Two alternatives in a chain, alone and after a name of one, where the copy
// is past what the whole stylesheet may grow by.
const long = "a".repeat(1200000);

/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	`@custom-media --n (color),(hover);@custom-media --s (width>=1px);@media (--n) and (${long}){a{top:0}}@media (--s) and (--n) and (${long}){a{top:1px}}`;

module.exports = { source };
