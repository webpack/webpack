"use strict";

const { repeat } = require("../_shared/record");

// The definition is read before the walk, so it is what runs out of stack.
/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	`@custom-media --n ${repeat(100000, () => "(")}hover${repeat(
		100000,
		() => ")"
	)};a{top:0}`;

module.exports = { source };
