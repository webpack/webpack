"use strict";

const { repeat } = require("../_shared/record");

/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	`@custom-selector :--unused :is(.a${repeat(160000, () => ",:--u")});b{top:0}`;

module.exports = { source };
