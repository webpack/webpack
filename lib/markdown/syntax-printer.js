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
			const lang = path.name();
			const value = String(path.value());
			return `\`\`\`${lang}\n${value}\`\`\``;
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
				items.push(
					text
						.split("\n")
						.map((line, index) =>
							index === 0 ? `${marker} ${line}` : `  ${line}`
						)
						.join("\n")
				);
			}
			return items.join("\n");
		}
		case NodeType.ListItem:
			return joinChildren(path, writer, "\n");
		case NodeType.Text:
			return String(path.value());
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
			const url = path.textOf(Part.url) || "";
			const title = path.textOf(Part.title);
			const body = joinChildren(path, writer, "");
			if (title) return `[${body}](${url} "${title}")`;
			return `[${body}](${url})`;
		}
		case NodeType.Image: {
			const url = path.textOf(Part.url) || "";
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
