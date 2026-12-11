/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { decodeMarkdownEntities } = require("./decode-entities");
const {
	Field,
	Flag,
	NodeType,
	Part,
	checkedOf,
	referenceTypeOf
} = require("./syntax-parser");
const {
	isAsciiPunctuation,
	isThematicBreak,
	readListMarker
} = require("./syntax-tokenizer");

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
 * Longest run of `cc` that could close a fence on any content line.
 * @param {string[]} lines the fenced body lines
 * @param {number} cc the fence marker code point
 * @returns {number} the longest eligible run, or 0
 */
const longestClosingRun = (lines, cc) => {
	let longest = 0;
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
		if (n === 0) continue;
		while (p < line.length) {
			const c = line.charCodeAt(p);
			if (c !== 32 && c !== 9) break;
			p++;
		}
		if (p === line.length && n > longest) longest = n;
	}
	return longest;
};

/**
 * A fence marker and length that no content line can close.
 * @param {string} value the fenced body
 * @param {string=} info the info string (language and meta)
 * @returns {string} the opening/closing fence sequence
 */
const chooseFence = (value, info = "") => {
	const preferTilde = info.includes("`");
	const marker = preferTilde ? 126 : 96;
	const lines = value.split("\n");
	const longest = longestClosingRun(lines, marker);
	const length = Math.max(3, longest + 1);
	return String.fromCharCode(marker).repeat(length);
};

/**
 * Destination text that stays a valid link/image target when printed.
 * @param {string} value the destination
 * @returns {string} bare or angle-bracketed destination
 */
const formatDestination = (value) => {
	let url = "";
	let needsWrap = value.length === 0;
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === 38) url += "&amp;";
		else if (cc === 10 || cc === 13) url += `&#${cc};`;
		else if (cc === 92 || cc === 60 || cc === 62) url += `\\${value.charAt(i)}`;
		else url += value.charAt(i);
		if (cc === 32 || cc === 9 || cc === 40 || cc === 41) needsWrap = true;
	}
	return needsWrap ? `<${url}>` : url;
};

/**
 * A link or image title that stays inside double quotes when reprinted.
 * @param {string} value the title text
 * @returns {string} the quoted title
 */
const formatTitle = (value) => {
	const title = value
		.replace(/&/g, "&amp;")
		.replace(/\n/g, "&#10;")
		.replace(/\r/g, "&#13;");
	if (!title.includes('"') && !title.includes("\\")) {
		return `"${title}"`;
	}
	if (!title.includes("'") && !title.includes("\\")) {
		return `'${title}'`;
	}
	let escaped = "";
	for (let i = 0; i < title.length; i++) {
		const cc = title.charCodeAt(i);
		if (cc === 34 || cc === 92) escaped += `\\${title.charAt(i)}`;
		else escaped += title.charAt(i);
	}
	return `"${escaped}"`;
};

/**
 * Preserve decoded whitespace inside a fence's language or metadata.
 * @param {string} value the decoded info part
 * @param {boolean} language whether every space separates a language from metadata
 * @returns {string} its source spelling
 */
const formatFenceInfo = (value, language) => {
	let out = "";
	for (let i = 0; i < value.length; i++) {
		const cc = value.charCodeAt(i);
		if (cc === 38) {
			out += "&amp;";
		} else if (cc === 92) {
			out += "\\\\";
		} else if (
			cc === 10 ||
			cc === 13 ||
			((cc === 32 || cc === 9) &&
				(language || i === 0 || i === value.length - 1))
		) {
			out += `&#${cc};`;
		} else {
			out += value.charAt(i);
		}
	}
	return out;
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
			return "***";
		case NodeType.Code: {
			const value = String(path.value());
			const previous =
				path.parent !== null && path.index > 0
					? path.child(path.index - 1, path.parent)
					: 0;
			if (
				path.flag(Flag.indented) &&
				(previous === 0 || path.type(previous) !== NodeType.List)
			) {
				const body = value.endsWith("\n") ? value.slice(0, -1) : value;
				return body
					.split("\n")
					.map((line) => (line.length === 0 ? "" : `    ${line}`))
					.join("\n");
			}

			const lang = formatFenceInfo(path.name(), true);
			const meta = path.textOf(Part.meta);
			const info =
				meta !== null && meta !== ""
					? `${lang} ${formatFenceInfo(meta, false)}`
					: lang;
			const fence = chooseFence(value, info);
			// WHY: an empty fence must stay empty; a nonempty body needs a
			// trailing newline so the closing fence is on its own line.
			const body =
				value.length === 0 ? "" : value.endsWith("\n") ? value : `${value}\n`;
			return `${fence}${info}\n${body}${fence}`;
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
			const original = readListMarker(path.source().split(/\r?\n/, 1)[0]);
			const delimiter =
				original === null ? (ordered ? "." : "-") : original.marker;
			const raw = path.value();
			let start = typeof raw === "number" ? raw : 1;
			/** @type {string[]} */
			const items = [];
			for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
				const item = path.field(i, Field.children);
				const text = writer.get(item);
				let last = item;
				while (path.childCount(last) > 0) {
					last = path.child(path.childCount(last) - 1, last);
				}
				const outerHtmlLines =
					path.type(last) === NodeType.Html && path.loc(last)[1] === 0
						? writer.get(last).split("\n").length
						: 0;
				const lines = text.split("\n");
				const marker = ordered
					? `${Math.min(start++, 999999999)}${delimiter}`
					: delimiter;
				const indent = " ".repeat(marker.length + 1);
				items.push(
					lines
						.map((line, index) => {
							if (index !== 0) {
								return index >= lines.length - outerHtmlLines
									? line
									: `${indent}${line}`;
							}
							if (!ordered && isThematicBreak(`${marker} ${line}`)) {
								return `${marker} ${marker === "*" ? "---" : "***"}`;
							}
							return `${marker} ${line}`;
						})
						.join("\n")
				);
			}
			return items.join(path.flag(Flag.spread) ? "\n\n" : "\n");
		}
		case NodeType.ListItem: {
			const checked = checkedOf(path.node);
			const marker = checked === null ? "" : checked ? "[x] " : "[ ] ";
			return (
				marker +
				joinChildren(path, writer, path.flag(Flag.spread) ? "\n\n" : "\n")
			);
		}
		case NodeType.Text: {
			const value = String(path.value());
			const source = path.source();
			if (value === "\n" && /^(?:\r\n?|\n)$/.test(source)) return source;
			// WHY: source keeps backslash escapes on one line; a soft-joined
			// range can include container prefixes (`> `, list markers) that
			// must not be reprinted; use the stored logical spelling then.
			if (
				decodeMarkdownEntities(source, true) === value &&
				!/^(?:>|[=-]+[ \t]*$)/.test(source)
			) {
				return source;
			}
			let escaped = "";
			for (let i = 0; i < value.length; i++) {
				const cc = value.charCodeAt(i);
				if (
					cc === 10 ||
					cc === 13 ||
					cc === 9 ||
					(cc === 32 && (i === 0 || i === value.length - 1))
				) {
					escaped += `&#${cc};`;
				} else if (cc === 38) {
					escaped += "&amp;";
				} else {
					escaped +=
						(isAsciiPunctuation(cc) && cc !== 59 ? "\\" : "") + value.charAt(i);
				}
			}
			return escaped;
		}
		case NodeType.Emphasis: {
			const d = path.flag(Flag.underscore) ? "_" : "*";
			return `${d}${joinChildren(path, writer, "")}${d}`;
		}
		case NodeType.Strong: {
			const d = path.flag(Flag.underscore) ? "__" : "**";
			return `${d}${joinChildren(path, writer, "")}${d}`;
		}
		case NodeType.Delete: {
			const source = path.source();
			const marker =
				source.startsWith("~") && !source.startsWith("~~") ? "~" : "~~";
			return `${marker}${joinChildren(path, writer, "")}${marker}`;
		}
		case NodeType.Frontmatter: {
			const marker = path.name() === "toml" ? "+++" : "---";
			const body = String(path.value());
			return body.length > 0
				? `${marker}\n${body}\n${marker}`
				: `${marker}\n${marker}`;
		}
		case NodeType.Table: {
			/** @type {string[]} */
			const rows = [];
			for (let i = 0; i < path.childCount(); i++) {
				rows.push(writer.get(path.child(i)));
			}
			const align = String(path.value()).split(",");
			const delimiter = align.map((one) =>
				one === "left"
					? ":---"
					: one === "right"
						? "---:"
						: one === "center"
							? ":---:"
							: "---"
			);
			rows.splice(1, 0, `| ${delimiter.join(" | ")} |`);
			return rows.join("\n");
		}
		case NodeType.TableRow:
			return `| ${joinChildren(path, writer, " | ")} |`;
		case NodeType.TableCell: {
			const body = joinChildren(path, writer, "");
			let escaped = "";
			let slashes = 0;
			for (let i = 0; i < body.length; i++) {
				const ch = body.charAt(i);
				if (ch === "|" && slashes % 2 === 0) escaped += "\\";
				escaped += ch;
				slashes = ch === "\\" ? slashes + 1 : 0;
			}
			return escaped;
		}
		case NodeType.InlineCode: {
			const value = String(path.value());
			let fence = "`";
			while (value.includes(fence)) fence += "`";
			const endsWithTick =
				value.length > 0 &&
				(value.charCodeAt(0) === 96 ||
					value.charCodeAt(value.length - 1) === 96);
			let hasEdgeSpace = false;
			let hasNonSpace = false;
			for (let i = 0; i < value.length; i++) {
				const cc = value.charCodeAt(i);
				if (cc === 32) {
					if (i === 0 || i === value.length - 1) hasEdgeSpace = true;
				} else {
					hasNonSpace = true;
				}
			}
			const pad = endsWithTick || (hasEdgeSpace && hasNonSpace) ? " " : "";
			return fence + pad + value + pad + fence;
		}
		case NodeType.Link: {
			const url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			const body = joinChildren(path, writer, "");
			if (path.flag(Flag.autolink)) {
				const raw = path.source();
				const label = raw.charAt(0) === "<" ? raw.slice(1, -1) : raw;
				const href = path.textOf(Part.url) || "";
				if (
					body === label &&
					(href === label ||
						href === `mailto:${label}` ||
						href === `http://${label}`)
				) {
					return raw;
				}
			}
			if (title !== null) return `[${body}](${url} ${formatTitle(title)})`;
			return `[${body}](${url})`;
		}
		case NodeType.Image: {
			const url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			const alt = joinChildren(path, writer, "");
			if (title !== null) return `![${alt}](${url} ${formatTitle(title)})`;
			return `![${alt}](${url})`;
		}
		case NodeType.Definition: {
			const title = path.textOf(Part.title);
			return `[${path.value()}]: ${formatDestination(path.textOf(Part.url) || "")}${title === null ? "" : ` ${formatTitle(title)}`}`;
		}
		case NodeType.LinkReference:
		case NodeType.ImageReference: {
			const prefix = path.type() === NodeType.ImageReference ? "!" : "";
			const body = joinChildren(path, writer, "");
			let kind = referenceTypeOf(path.node);
			if (kind !== "full" && body !== String(path.value())) kind = "full";
			const suffix =
				kind === "full"
					? `[${path.value()}]`
					: kind === "collapsed"
						? "[]"
						: "";
			return `${prefix}[${body}]${suffix}`;
		}
		case NodeType.FootnoteReference: {
			const label = String(path.value());
			return `[^${label}]`;
		}
		case NodeType.FootnoteDefinition: {
			const label = String(path.value());
			const body = joinChildren(path, writer, "\n\n");
			if (body.length === 0) return `[^${label}]:`;
			const indented = body
				.split("\n")
				.map((line, index) =>
					index === 0 ? line : line.length === 0 ? "" : `    ${line}`
				)
				.join("\n");
			return `[^${label}]: ${indented}`;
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
