/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	group,
	hardline,
	indent,
	line,
	printDoc,
	softline
} = require("../util/printDoc");

/** @import { Doc, Options } from "../util/printDoc.js" */
/** @typedef {{ opener: string, parts: Doc[], multiline: boolean }} JsonFrame */

/**
 * Format JSON without rewriting its keys, numbers or string escapes.
 * @param {string} source the JSON source
 * @param {Options=} options the layout settings
 * @returns {string | undefined} formatted JSON, or undefined for invalid input
 */
const formatJson = (source, options = {}) => {
	try {
		JSON.parse(source);
	} catch (_err) {
		return undefined;
	}
	// Validation alone uses the parsed value. Literal spans retain duplicate
	// keys, large numbers and escapes that keep an embedded script open.
	/** @type {JsonFrame[]} */
	const frames = [{ opener: "", parts: [], multiline: false }];
	let frame = frames[0];
	for (let i = 0; i < source.length; i++) {
		const code = source.charCodeAt(i);
		if (code === 9 || code === 10 || code === 13 || code === 32) continue;
		if (code === 123 || code === 91) {
			let multiline = false;
			for (let j = i + 1; j < source.length; j++) {
				const next = source.charCodeAt(j);
				if (next === 10 || next === 13) multiline = true;
				else if (next !== 9 && next !== 32) break;
			}
			frame = { opener: source[i], parts: [], multiline };
			frames.push(frame);
		} else if (code === 125 || code === 93) {
			const closed = /** @type {JsonFrame} */ (frames.pop());
			frame = frames[frames.length - 1];
			if (closed.parts.length === 0) {
				frame.parts.push(closed.opener + source[i]);
			} else {
				const edge =
					closed.opener === "{"
						? closed.multiline
							? hardline
							: line
						: softline;
				frame.parts.push(
					group([closed.opener, indent([edge, closed.parts]), edge, source[i]])
				);
			}
		} else if (code === 58) {
			frame.parts.push(": ");
		} else if (code === 44) {
			frame.parts.push(",", line);
		} else {
			const start = i;
			if (code === 34) {
				while (++i < source.length) {
					const next = source.charCodeAt(i);
					if (next === 92) i++;
					else if (next === 34) break;
				}
			} else {
				while (i + 1 < source.length) {
					const next = source.charCodeAt(i + 1);
					if (
						next === 9 ||
						next === 10 ||
						next === 13 ||
						next === 32 ||
						next === 44 ||
						next === 93 ||
						next === 125
					) {
						break;
					}
					i++;
				}
			}
			frame.parts.push(source.slice(start, i + 1));
		}
	}
	return printDoc(frame.parts, options);
};

module.exports = formatJson;
