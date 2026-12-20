"use strict";

const { decodeXmlAttribute } = require("../../../../").html.syntax.parser;

/**
 * Decodes right after the parse, as the entities it declared still apply.
 * @param {string[]} values the parse's tree lines, and its errors
 * @param {{ source: string }} context the parsed source
 * @returns {[string, string][]} each attribute value as written and as decoded
 */
const decodedAttributes = (values, { source }) => {
	/** @type {[string, string][]} */
	const pairs = [];
	for (const line of values[0].split("\n")) {
		const match = /^ *attributes(?:\[\d+\])?: .* value\[(\d+),(\d+)\]$/.exec(line);
		if (match === null) continue;
		const value = source.slice(Number(match[1]), Number(match[2]));
		pairs.push([value, decodeXmlAttribute(value)]);
	}
	return pairs;
};

module.exports = { decodedAttributes };
