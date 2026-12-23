"use strict";

/**
 * @param {string} source an embedded body
 * @param {{ type: string }} info what it is
 * @returns {string | undefined} a script without its white space
 */
const packsScripts = (source, info) =>
	info.type === "javascript" ? source.replace(/\s+/g, "") : undefined;

module.exports = { packsScripts };
