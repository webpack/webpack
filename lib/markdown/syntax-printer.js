/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { Field, Flag, NodeType, Part } = require("./syntax-parser");

/** @import { MarkdownPath, PrintContext } from "./syntax-parser.js" */

/**
 * Join a container's printed children.
 * @param {MarkdownPath} path the path on the container
 * @param {PrintContext} writer the print context
 * @param {string} sep separator between children
 * @returns {string} the joined text
 */
const joinChildren = (path, writer, sep) => {
	/** @type {string[]} */
	const parts = [];
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		parts.push(writer.get(path.field(i, Field.children)));
	}
	return parts.join(sep);
};

/**
 * Whether a fence of `marker` repeated `length` times closes on no content line.
 * @param {string[]} lines the fenced body lines
 * @param {number} cc the fence marker code point
 * @param {number} length the opening run length
 * @returns {boolean} whether that fence is safe
 */
const isSafeFenceLength = (lines, cc, length) => {
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		let indent = 0;
		while (
			indent < line.length &&
			(line.charCodeAt(indent) === 32 || line.charCodeAt(indent) === 9)
		) {
			indent++;
		}
		if (indent > 3) continue;
		let n = 0;
		let p = indent;
		while (p < line.length && line.charCodeAt(p) === cc) {
			n++;
			p++;
		}
		if (n < length) continue;
		while (p < line.length) {
			const c = line.charCodeAt(p);
			if (c !== 32 && c !== 9) break;
			p++;
		}
		if (p === line.length) return false;
	}
	return true;
};

/**
 * A fence marker and length that no content line can close.
 * @param {string} value the fenced body
 * @returns {string} the opening/closing fence sequence
 */
const chooseFence = (value) => {
	const lines = value.split("\n");
	let length = 3;
	while (!isSafeFenceLength(lines, 96, length)) length++;
	return "`".repeat(length);
};

/**
 * Destination text that stays a valid link/image target when printed.
 * @param {string} url the destination
 * @returns {string} bare or angle-bracketed destination
 */
const formatDestination = (url) => {
	for (let i = 0; i < url.length; i++) {
		const cc = url.charCodeAt(i);
		if (
			cc === 32 ||
			cc === 9 ||
			cc === 10 ||
			cc === 13 ||
			cc === 40 ||
			cc === 41 ||
			cc === 60 ||
			cc === 62
		) {
			return `<${url}>`;
		}
	}
	return url;
};

/**
 * Reconstruct markdown for one finished node from its children.
 * @experimental exposed as `webpack.markdown.syntax.printer.printer`; unstable API
 * @param {MarkdownPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context
 * @returns {string} the node's serialized text
 */
const printer = (path, writer) => {
	switch (path.type()) {
		case NodeType.Root:
			return joinChildren(path, writer, "\n\n");
		case NodeType.Paragraph:
			return joinChildren(path, writer, "");
		case NodeType.Heading: {
			const depth = /** @type {number} */ (path.value());
			const body = joinChildren(path, writer, "");
			if (path.flag(Flag.setext)) {
				return `${body}\n${depth === 1 ? "===" : "---"}`;
			}
			return `${"#".repeat(depth)} ${body}`;
		}
		case NodeType.ThematicBreak:
			return "---";
		case NodeType.Code: {
			const value = String(path.value());
			if (path.flag(Flag.indented)) {
				const body = value.endsWith("\n") ? value.slice(0, -1) : value;
				return body
					.split("\n")
					.map((line) => (line.length === 0 ? "" : `    ${line}`))
					.join("\n");
			}
			const lang = path.name();
			const meta = path.textOf(Part.meta);
			const info = meta !== null && meta !== "" ? `${lang} ${meta}` : lang;
			const fence = chooseFence(value);
			return `${fence}${info}\n${value}${fence}`;
		}
		case NodeType.Blockquote: {
			const body = joinChildren(path, writer, "\n\n");
			return body
				.split("\n")
				.map((line) => (line.length === 0 ? ">" : `> ${line}`))
				.join("\n");
		}
		case NodeType.List: {
			const ordered = path.flag(Flag.ordered);
			let start = ordered ? /** @type {number} */ (path.value()) || 1 : 1;
			/** @type {string[]} */
			const items = [];
			for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
				const text = writer.get(path.field(i, Field.children));
				const marker = ordered ? `${start++}.` : "-";
				const indent = " ".repeat(marker.length + 1);
				items.push(
					text
						.split("\n")
						.map((line, index) =>
							index === 0 ? `${marker} ${line}` : `${indent}${line}`
						)
						.join("\n")
				);
			}
			return items.join(path.flag(Flag.spread) ? "\n\n" : "\n");
		}
		case NodeType.ListItem:
			return joinChildren(path, writer, path.flag(Flag.spread) ? "\n\n" : "\n");
		case NodeType.Text:
			// WHY: value() is decoded; source keeps backslash escapes so a
			// reprint does not turn `\*` into emphasis.
			return path.source();
		case NodeType.Emphasis:
			return `*${joinChildren(path, writer, "")}*`;
		case NodeType.Strong:
			return `**${joinChildren(path, writer, "")}**`;
		case NodeType.InlineCode: {
			const value = String(path.value());
			let fence = "`";
			while (value.includes(fence)) fence += "`";
			const pad =
				value.length > 0 &&
				(value.charCodeAt(0) === 96 ||
					value.charCodeAt(value.length - 1) === 96)
					? " "
					: "";
			return fence + pad + value + pad + fence;
		}
		case NodeType.Link: {
			if (path.flag(Flag.autolink)) {
				return `<${path.textOf(Part.url) || ""}>`;
			}
			const url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			const body = joinChildren(path, writer, "");
			if (title) return `[${body}](${url} "${title}")`;
			return `[${body}](${url})`;
		}
		case NodeType.Image: {
			const url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			const alt = joinChildren(path, writer, "");
			if (title) return `![${alt}](${url} "${title}")`;
			return `![${alt}](${url})`;
		}
		case NodeType.Break:
			return "\\\n";
		case NodeType.Html: {
			const value = String(path.value());
			const end = value.length - 1;
			return end >= 0 && value.charCodeAt(end) === 10
				? value.slice(0, end)
				: value;
		}
		default:
			return path.source();
	}
};

module.exports = {
	printer
};
