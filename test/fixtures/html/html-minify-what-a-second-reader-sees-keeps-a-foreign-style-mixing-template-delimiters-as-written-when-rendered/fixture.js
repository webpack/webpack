"use strict";

/**
 * @param {string} source the embedded body
 * @param {{ type: string }} info what it is
 * @returns {string | undefined} it without its leading comment, and the escaped delimiter in that
 */
const dropsComment = (source, { type }) =>
	type === "css" ? source.slice(source.indexOf("*/") + 2) : undefined;

module.exports = { dropsComment };
