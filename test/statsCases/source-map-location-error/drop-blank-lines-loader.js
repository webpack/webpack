"use strict";

/** @import { RawSourceMap } from "webpack-sources" */

/**
 * Encodes one base64 VLQ value.
 * @param {number} value the value
 * @returns {string} the encoded value
 */
const encode = (value) => {
	let vlq = value < 0 ? (-value << 1) | 1 : value << 1;
	let result = "";
	do {
		let digit = vlq & 31;
		vlq >>>= 5;
		if (vlq > 0) digit |= 32;
		result +=
			"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[digit];
	} while (vlq > 0);
	return result;
};

/**
 * Drops blank lines and adds an unmapped first line, returning a source map
 * from each kept line to its original line.
 * @param {string} source the source
 * @param {string[]} sources the map's `sources`
 * @returns {[string, RawSourceMap]} the code and its source map
 */
const dropBlankLines = (source, sources) => {
	const lines = ['require("./missing-added-by-loader");'];
	const mappings = [""];
	let previousLine = 0;
	const originalLines = source.split("\n");
	for (let line = 0; line < originalLines.length; line++) {
		if (!originalLines[line].trim()) continue;
		lines.push(originalLines[line]);
		mappings.push(`AA${encode(line - previousLine)}A`);
		previousLine = line;
	}
	return [
		lines.join("\n"),
		{
			version: 3,
			file: "x",
			sources,
			sourcesContent: sources.map(() => source),
			names: [],
			mappings: mappings.join(";")
		}
	];
};

/** @type {import("../../../").LoaderDefinition} */
module.exports = function loader(source) {
	const [code, map] = dropBlankLines(source, [this.resourcePath]);
	this.callback(null, code, map);
};

module.exports.dropBlankLines = dropBlankLines;
