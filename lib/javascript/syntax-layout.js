/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { group, hardline, indent, line, softline } = require("../util/printDoc");

/** @import { Doc } from "../util/printDoc.js" */
/** @typedef {{ text: string, document?: Doc }} Piece */
/** @typedef {{ opener: string, parts: Doc[] }} Frame */

/**
 * Lay out the printer's tokens without reading inside literals or child nodes.
 * @param {Piece[]} pieces emitted tokens and child documents
 * @param {boolean} objectBraces whether braces delimit a list rather than a body
 * @returns {Doc} the node's document
 */
const layout = (pieces, objectBraces) => {
	/** @type {Frame[]} */
	const stack = [{ opener: "", parts: [] }];
	let afterComma = false;
	for (const { text, document } of pieces) {
		const frame = stack[stack.length - 1];
		if (document !== undefined) {
			frame.parts.push(document);
			afterComma = false;
		} else if (text === "(" || text === "[" || text === "{") {
			stack.push({ opener: text, parts: [] });
			afterComma = false;
		} else if (
			stack.length > 1 &&
			((text === ")" && frame.opener === "(") ||
				(text === "]" && frame.opener === "[") ||
				(text === "}" && frame.opener === "{"))
		) {
			stack.pop();
			const { parts, opener } = frame;
			while (parts[0] === " " || parts[0] === hardline) parts.shift();
			while (
				parts[parts.length - 1] === " " ||
				parts[parts.length - 1] === hardline ||
				parts[parts.length - 1] === line
			) {
				parts.pop();
			}
			const boundary =
				opener === "{" ? (objectBraces ? line : hardline) : softline;
			stack[stack.length - 1].parts.push(
				parts.length === 0
					? [opener, text]
					: group([opener, indent([boundary, parts]), boundary, text])
			);
			afterComma = false;
		} else if (text === ",") {
			frame.parts.push(",", line);
			afterComma = true;
		} else if (text !== " " || !afterComma) {
			const part = text === "\n" ? hardline : text;
			if (
				part !== hardline ||
				frame.parts[frame.parts.length - 1] !== hardline
			) {
				frame.parts.push(part);
			}
			if (text !== " ") afterComma = false;
		}
	}
	// Some nodes deliberately leave a parenthesis to their parent's comment printer.
	while (stack.length > 1) {
		const frame = /** @type {Frame} */ (stack.pop());
		stack[stack.length - 1].parts.push(frame.opener, frame.parts);
	}
	return group(stack[0].parts);
};

module.exports = layout;
