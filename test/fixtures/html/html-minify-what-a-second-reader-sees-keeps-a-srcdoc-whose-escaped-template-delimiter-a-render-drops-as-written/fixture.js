"use strict";

/**
 * @param {string} source the embedded body
 * @param {{ type: string }} info what it is
 * @returns {string | undefined} it without its leading comment, and the escaped delimiter in that
 */
const dropsComment = (source, { type }) =>
	type === "html" ? source.slice(source.indexOf("-->") + 3) : undefined;

module.exports = { dropsComment };
