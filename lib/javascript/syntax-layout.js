/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const {
	group,
	hardline,
	ifBreak,
	indent,
	line,
	lineSuffixBoundary,
	softline
} = require("../util/printDoc");

/** @import { Doc } from "../util/printDoc.js" */
/** @typedef {{ text: string, document?: Doc }} Piece */
/** @typedef {{ opener: string, parts: Doc[] }} Frame */
/** @typedef {{ objectBraces: boolean, objectBreak?: boolean, trailingComma?: string, parameters?: { depth: number, breaks: boolean, hugs: boolean, trailingComma: boolean }, hugArguments?: boolean, binary?: string, assignment?: string, member: boolean, indentContinuation: boolean }} LayoutOptions */

/**
 * Lay out the printer's tokens without reading inside literals or child nodes.
 * @param {Piece[]} pieces emitted tokens and child documents
 * @param {LayoutOptions} options the node's syntax and continuation layout
 * @returns {Doc} the node's document
 */
const layout = (pieces, options) => {
	/** @type {Frame[]} */
	const stack = [{ opener: "", parts: [] }];
	let { parameters } = options;
	let afterComma = false;
	let assignmentAt = -1;
	let memberAt = -1;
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
			// The first parentheses at their depth, as an arrow's body may take some.
			const signature =
				parameters !== undefined &&
				opener === "(" &&
				stack.length === parameters.depth
					? parameters
					: undefined;
			if (signature !== undefined) parameters = undefined;
			if (signature !== undefined && signature.hugs) {
				stack[stack.length - 1].parts.push([opener, parts, text]);
				afterComma = false;
				continue;
			}
			const boundary =
				signature !== undefined && signature.breaks
					? hardline
					: opener === "{"
						? options.objectBraces && !options.objectBreak
							? line
							: hardline
						: softline;
			if (
				stack.length === 1 &&
				opener === "(" &&
				options.hugArguments &&
				parts.length !== 0
			) {
				const id = Symbol("arguments");
				const last = /** @type {Doc} */ (parts.pop());
				stack[0].parts.push([
					group([opener, indent([softline, parts])], { id }),
					ifBreak(indent(last), last, { groupId: id }),
					ifBreak(options.trailingComma === opener ? "," : "", "", {
						groupId: id
					}),
					ifBreak(softline, "", { groupId: id }),
					lineSuffixBoundary,
					text
				]);
				afterComma = false;
				continue;
			}
			stack[stack.length - 1].parts.push(
				parts.length === 0
					? [opener, text]
					: group([
							opener,
							indent([
								boundary,
								parts,
								(stack.length === 1 && options.trailingComma === opener) ||
								(signature !== undefined && signature.trailingComma)
									? ifBreak(",")
									: ""
							]),
							boundary,
							lineSuffixBoundary,
							text
						])
			);
			afterComma = false;
		} else if (text === ",") {
			frame.parts.push(",", line);
			afterComma = true;
		} else if (stack.length === 1 && text === options.assignment) {
			frame.parts.push(text);
			assignmentAt = frame.parts.length;
			afterComma = true;
		} else if (stack.length === 1 && text === options.binary) {
			frame.parts.push(text, line);
			afterComma = true;
		} else if (
			options.member &&
			stack.length === 1 &&
			(text === "." || text === "?.")
		) {
			memberAt = frame.parts.length;
			frame.parts.push(text);
			afterComma = false;
		} else if (text !== " " || !afterComma) {
			const part =
				text === "\n"
					? hardline
					: text === "\n\n"
						? [hardline, hardline]
						: text;
			const previous = frame.parts[frame.parts.length - 1];
			if (part === hardline && (previous === line || previous === softline)) {
				frame.parts[frame.parts.length - 1] = hardline;
			} else if (part !== hardline || previous !== hardline) {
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
	const parts = stack[0].parts;
	if (assignmentAt !== -1 && assignmentAt < parts.length) {
		return group([
			parts.slice(0, assignmentAt),
			indent([line, parts.slice(assignmentAt)])
		]);
	}
	if (memberAt !== -1) {
		return group([
			parts.slice(0, memberAt),
			indent([softline, parts.slice(memberAt)])
		]);
	}
	return group(options.indentContinuation ? indent(parts) : parts);
};

module.exports = layout;
