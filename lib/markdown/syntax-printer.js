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
	S,
	checkedOf,
	referenceTypeOf
} = require("./syntax-core");
const {
	atxHeadingDepth,
	columnAt,
	indentEnd,
	isAsciiPunctuation,
	isBlankLine,
	isBlockQuotePrefix,
	isHtmlBlockStart,
	isThematicBreak,
	readFenceOpen,
	readListMarker
} = require("./syntax-tokenizer");

/** @import { MarkdownPath, Node, PrintContext } from "./syntax-parser.js" */
/** @import { Doc } from "../util/printDoc.js" */

/** @type {typeof import("../util/printDoc") | undefined} */
let documentTools;

/**
 * @returns {typeof import("../util/printDoc")} beautify's lazily loaded builders
 */
const getDocumentTools = () => {
	if (documentTools === undefined) documentTools = require("../util/printDoc");
	return documentTools;
};

/**
 * @param {string} separator a generated block separator
 * @returns {Doc} its required line breaks
 */
const separatorDocument = (separator) => {
	const { hardline } = getDocumentTools();
	if (separator === "\n") return hardline;
	if (separator === "\n\n") return [hardline, hardline];
	if (separator === "\n    ") return [hardline, " ".repeat(4)];
	return hardline;
};

/**
 * Lay out block documents once, after visitors have settled their text.
 * @param {MarkdownPath} path the root
 * @param {PrintContext} writer the print context
 * @returns {string} the laid out document
 */
const printBlocks = (path, writer) => {
	/** @type {Doc[]} */
	const documents = [];
	let previous = 0;
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		const child = path.field(i, Field.children);
		const document = writer.getDocument(child);
		if (i > 0) {
			documents.push(
				separatorDocument(
					separatorBefore(
						path,
						previous,
						child,
						typeof document === "string" ? document : writer.get(child),
						"\n\n"
					)
				)
			);
		}
		documents.push(document);
		previous = child;
	}
	return getDocumentTools().printDoc(documents);
};

/** @typedef {{ widths: Set<number>, parent: Node | null, tail: number, escaped: boolean }} LiteralCodeRuns */
/** @type {WeakMap<PrintContext, LiteralCodeRuns>} literal backtick runs in the current inline block */
const literalCodeRuns = new WeakMap();

/** @type {WeakSet<PrintContext> | undefined} prints where HTML can keep the final newline inside text */
let htmlWriters;

/**
 * @param {string} source text spelling
 * @param {MarkdownPath} path the text being printed
 * @param {PrintContext} writer this print's context
 * @returns {void}
 */
const rememberLiteralCodeRuns = (source, path, writer) => {
	let runs = literalCodeRuns.get(writer);
	if (runs === undefined && !source.includes("`") && !source.endsWith("\\")) {
		return;
	}
	const parent = path.parent;
	const adjacent = runs !== undefined && runs.parent === parent;
	if (runs === undefined) {
		runs = { widths: new Set(), parent, tail: 0, escaped: false };
		literalCodeRuns.set(writer, runs);
	}
	let width = adjacent ? runs.tail : 0;
	let escaped = adjacent && runs.escaped;
	let local = 0;
	for (let i = 0; i < source.length; i++) {
		const cc = source.charCodeAt(i);
		if (cc === 96 && !escaped) {
			width++;
			local++;
			continue;
		}
		if (local > 0) runs.widths.add(local);
		if (width > 0) runs.widths.add(width);
		local = width = 0;
		escaped = !escaped && cc === 92;
	}
	if (local > 0) runs.widths.add(local);
	if (width > 0) runs.widths.add(width);
	runs.parent = parent;
	runs.tail = width;
	runs.escaped = escaped;
};

/**
 * @param {string} source unchanged text spelling
 * @returns {string} spelling whose literal backticks cannot join a code fence
 */
const escapeLiteralBackticks = (source) => {
	let out = "";
	let copied = 0;
	for (let i = 0; i < source.length; i++) {
		const cc = source.charCodeAt(i);
		if (cc === 92) {
			i++;
		} else if (cc === 96) {
			out += `${source.slice(copied, i)}\\\``;
			copied = i + 1;
		}
	}
	return copied === 0 ? source : out + source.slice(copied);
};

/**
 * Whether a printed paragraph has to stay on the line after a definition: its
 * first line opens an HTML block that cannot interrupt the paragraph the
 * definition belongs to, so it stays inline HTML only there.
 * @param {string} printed the printed paragraph
 * @returns {boolean} whether it must follow the definition directly
 */
const continuesDefinition = (printed) => {
	const eol = printed.search(/[\r\n]/);
	const line = eol === -1 ? printed : printed.slice(0, eol);
	return isHtmlBlockStart(line, false) && !isHtmlBlockStart(line, true);
};

/**
 * Whether a node holds paragraph text: a paragraph or a setext heading.
 * @param {MarkdownPath} path a path in the tree
 * @param {Node} node the node
 * @returns {boolean} whether its first line is paragraph text
 */
const opensText = (path, node) =>
	path.type(node) === NodeType.Paragraph ||
	(path.type(node) === NodeType.Heading && path.flag(Flag.setext, node));

/**
 * The separator printed between two sibling blocks: a definition keeps on its
 * line the text that continues its paragraph and only reads as that paragraph.
 * @param {MarkdownPath} path a path in the tree
 * @param {Node} previous the block before
 * @param {Node} child the block after
 * @param {string} printed the printed block after
 * @param {string} sep the container's separator
 * @returns {string} the separator to print
 */
const separatorBefore = (path, previous, child, printed, sep) => {
	if (previous === 0 || path.type(previous) !== NodeType.Definition) {
		return sep;
	}
	if (
		S._dialect === "gfm" &&
		path.type(child) === NodeType.Definition &&
		String(path.value(child)).startsWith("^")
	) {
		// WHY: a definition spelling a footnote label only reads as a link
		// definition indented on a line continuing the one before; standing
		// alone, GFM reads it as a footnote definition.
		return "\n    ";
	}
	return opensText(path, child) && continuesDefinition(printed) ? "\n" : sep;
};

/**
 * Join a container's printed children.
 * @param {MarkdownPath} path the path on the container
 * @param {PrintContext} writer the print context
 * @param {string} sep separator between children
 * @returns {string} the joined text
 */
const joinChildren = (path, writer, sep) => {
	let out = "";
	let previous = 0;
	for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
		const child = path.field(i, Field.children);
		const printed = writer.get(child);
		if (i > 0) out += separatorBefore(path, previous, child, printed, sep);
		out += printed;
		previous = child;
	}
	return out;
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
	const lines = value.split(/\r\n?|\n/);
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
 * @param {string} value an HTML flow's text
 * @returns {boolean} whether a required HTML closer is absent
 */
const unclosedHtmlFlow = (value) => {
	const raw = /^[ \t]*<(script|pre|style|textarea)(?=[\t\r\n >]|$)/i.exec(
		value
	);
	if (raw !== null) {
		// Another raw closer can end CommonMark flow while HTML keeps this tag open.
		return !new RegExp(`</${raw[1]}>`, "i").test(value);
	}
	const start = value.search(/[^ \t]/);
	if (start < 0) return false;
	if (value.startsWith("<!--", start)) return !value.includes("-->", start + 4);
	if (value.startsWith("<?", start)) return !value.includes("?>", start + 2);
	if (value.startsWith("<![CDATA[", start)) {
		return !value.includes("]]>", start + 9);
	}
	if (/^<![A-Z]/.test(value.slice(start))) {
		return !value.includes(">", start + 3);
	}
	return false;
};

/**
 * @param {MarkdownPath} path the current accessor
 * @param {Node} node a container or HTML node
 * @param {number=} offset source offset within the node's first line
 * @returns {number} the original visual column
 */
const sourceColumn = (path, node, offset = 0) => {
	const start = path.range(node)[0];
	const prefix = path.source(start - path.loc(node)[1], start + offset);
	return columnAt(prefix, prefix.length);
};

/**
 * Reconstruct markdown for one finished node from its children.
 * @experimental exposed as `webpack.markdown.syntax.printer.printer`; unstable API
 * @param {MarkdownPath} path the accessor positioned on the finished node
 * @param {PrintContext} writer the print context
 * @returns {string} the node's serialized text
 */
const printer = (path, writer) => {
	const type = path.type();
	if (type !== NodeType.Text) {
		const runs = literalCodeRuns.get(writer);
		if (runs !== undefined) {
			runs.parent = null;
			runs.tail = 0;
			runs.escaped = false;
		}
	}
	switch (type) {
		case NodeType.Root: {
			const body =
				writer.options.mode === "beautify"
					? printBlocks(path, writer)
					: joinChildren(path, writer, "\n\n");
			const preserveFinalLineFeed =
				htmlWriters !== undefined && htmlWriters.delete(writer);
			literalCodeRuns.delete(writer);
			return preserveFinalLineFeed &&
				!/[\r\n]$/.test(body) &&
				/[\r\n]$/.test(path.source())
				? `${body}\n`
				: body;
		}
		case NodeType.Paragraph: {
			const body = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
			return body;
		}
		case NodeType.Heading: {
			const depth = /** @type {number} */ (path.value());
			const body = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
			if (path.flag(Flag.setext)) {
				const underline = depth === 1 ? "===" : "---";
				const text = `${body}\n${underline}`;
				if (writer.options.mode === "beautify") {
					writer.printedDocument(path.node, text, [
						body,
						getDocumentTools().hardline,
						underline
					]);
				}
				return text;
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
			const text = `${fence}${info}\n${body}${fence}`;
			if (writer.options.mode === "beautify") {
				writer.printedDocument(path.node, text, [
					fence,
					info,
					getDocumentTools().hardline,
					body,
					fence
				]);
			}
			return text;
		}
		case NodeType.Blockquote: {
			const body = joinChildren(path, writer, "\n\n");
			return body
				.split(/(\r\n?|\n)/)
				.map((line, index) => {
					if (index % 2 !== 0) return line;
					return line.length === 0 ? ">" : `> ${line}`;
				})
				.join("");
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
				const firstLine =
					path.type(last) === NodeType.Html
						? path.source(item).split(/[\r\n]/, 1)[0]
						: "";
				const itemMarker = readListMarker(firstLine);
				const htmlIndent =
					path.type(last) === NodeType.Html
						? indentEnd(path.source(last).split(/[\r\n]/, 1)[0])
						: 0;
				const contentColumn =
					itemMarker === null
						? 0
						: sourceColumn(path, item, itemMarker.contentIndex);
				const outerHtmlLines =
					itemMarker !== null &&
					sourceColumn(path, last, htmlIndent) < contentColumn
						? writer.get(last).split(/\r\n?|\n/).length
						: 0;
				const lines = text.split(/(\r\n?|\n)/);
				const lineCount = (lines.length + 1) / 2;
				const marker = ordered
					? `${Math.min(start++, 999999999)}${delimiter}`
					: delimiter;
				let prefix = `${marker} `;
				let indent = " ".repeat(marker.length + 1);
				if (outerHtmlLines > 0 && itemMarker !== null) {
					const leading = firstLine.slice(0, indentEnd(firstLine));
					const padding = firstLine.slice(
						itemMarker.markerEnd,
						itemMarker.contentIndex
					);
					prefix = `${leading}${marker}${padding || " "}`;
					const printedColumn = columnAt(
						prefix,
						prefix.length,
						sourceColumn(path, item)
					);
					if (printedColumn < contentColumn) {
						prefix += " ".repeat(contentColumn - printedColumn);
					}
					indent = prefix.replace(/[^ \t]/g, " ");
				}
				items.push(
					lines
						.map((line, index) => {
							if (index % 2 !== 0) return line;
							const lineIndex = index / 2;
							if (lineIndex !== 0) {
								return lineIndex >= lineCount - outerHtmlLines
									? line
									: `${indent}${line}`;
							}
							if (!ordered && isThematicBreak(`${marker} ${line}`)) {
								return `${marker} ${marker === "*" ? "---" : "***"}`;
							}
							return `${prefix}${line}`;
						})
						.join("")
				);
			}
			const separator = path.flag(Flag.spread) ? "\n\n" : "\n";
			const text = items.join(separator);
			if (writer.options.mode === "beautify") {
				writer.printedDocument(
					path.node,
					text,
					getDocumentTools().join(separatorDocument(separator), items)
				);
			}
			return text;
		}
		case NodeType.ListItem: {
			const checked = checkedOf(path.node);
			const marker = checked === null ? "" : checked ? "[x] " : "[ ] ";
			let body = marker;
			for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
				const child = path.field(i, Field.children);
				const printed = writer.get(child);
				if (i > 0) {
					const previous = path.field(i - 1, Field.children);
					// A blank line would end a type-7 HTML line's lazy continuation.
					const lazyHtml =
						path.type(previous) === NodeType.Paragraph &&
						path.type(child) === NodeType.Html &&
						!isHtmlBlockStart(path.source(child), true) &&
						!/[\r\n]/.test(
							path.source(path.range(previous)[1], path.range(child)[0])
						);
					body += separatorBefore(
						path,
						previous,
						child,
						printed,
						path.flag(Flag.spread) && !lazyHtml ? "\n\n" : "\n"
					);
				}
				body += printed;
			}
			return body;
		}
		case NodeType.Text: {
			const value = String(path.value());
			const source = path.source();
			if (value === "\n" && /^(?:\r\n?|\n)$/.test(source)) {
				rememberLiteralCodeRuns(source, path, writer);
				return source;
			}
			const parent = path.parent;
			const previous =
				parent !== null && path.index > 0
					? path.child(path.index - 1, parent)
					: 0;
			const list = readListMarker(source);
			const lineStart =
				previous === 0 ||
				path.type(previous) === NodeType.Break ||
				(path.type(previous) === NodeType.Text &&
					/[\r\n]$/.test(String(path.value(previous))));
			// A paragraph's first line opens a block wherever any block may start,
			// as one that continued a definition stands alone once printed.
			const opens = previous === 0;
			const rest = list === null ? "" : source.slice(list.contentIndex);
			const next = parent === null ? 0 : path.child(path.index + 1, parent);
			// An empty item opens a list only where nothing follows on its line.
			const emptyItemEnds =
				/[\r\n]/.test(rest) ||
				next === 0 ||
				path.type(next) === NodeType.Break ||
				(path.type(next) === NodeType.Text &&
					/^[\r\n]/.test(String(path.value(next))));
			const startsBlock =
				parent !== null &&
				opensText(path, parent) &&
				lineStart &&
				(atxHeadingDepth(source) !== 0 ||
					isBlockQuotePrefix(source) ||
					isHtmlBlockStart(source, !opens) ||
					isThematicBreak(source) ||
					readFenceOpen(source) !== null ||
					(list !== null &&
						(opens
							? !isBlankLine(rest) ||
								list.contentIndex > list.markerEnd ||
								emptyItemEnds
							: !isBlankLine(rest) && (!list.ordered || list.value === 1))));
			// WHY: source keeps backslash escapes on one line; a soft-joined
			// range can include container prefixes (`> `, list markers) that
			// must not be reprinted; use the stored logical spelling then.
			if (
				decodeMarkdownEntities(source, true) === value &&
				!startsBlock &&
				!/^(?:>|[=-]+[ \t]*$)/.test(source)
			) {
				if (
					previous !== 0 &&
					path.type(previous) === NodeType.InlineCode &&
					source.charCodeAt(0) === 96
				) {
					const escaped = escapeLiteralBackticks(source);
					rememberLiteralCodeRuns(escaped, path, writer);
					return escaped;
				}
				rememberLiteralCodeRuns(source, path, writer);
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
			rememberLiteralCodeRuns(escaped, path, writer);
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
			const text =
				body.length > 0
					? `${marker}\n${body}\n${marker}`
					: `${marker}\n${marker}`;
			if (writer.options.mode === "beautify") {
				const { hardline } = getDocumentTools();
				writer.printedDocument(
					path.node,
					text,
					body.length > 0
						? [marker, hardline, body, hardline, marker]
						: [marker, hardline, marker]
				);
			}
			return text;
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
			const text = rows.join("\n");
			if (writer.options.mode === "beautify") {
				const { join, hardline } = getDocumentTools();
				writer.printedDocument(path.node, text, join(hardline, rows));
			}
			return text;
		}
		case NodeType.TableRow:
			return `| ${joinChildren(path, writer, " | ")} |`;
		case NodeType.TableCell: {
			const body = joinChildren(path, writer, "");
			literalCodeRuns.delete(writer);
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
			const previous =
				path.parent !== null && path.index > 0
					? path.child(path.index - 1, path.parent)
					: 0;
			if (previous !== 0 && path.type(previous) === NodeType.Text) {
				const text = writer.get(previous);
				if (text.endsWith("`")) {
					writer.printedAs(previous, escapeLiteralBackticks(text));
				}
			}
			const literals = literalCodeRuns.get(writer);
			let width = 1;
			for (let i = value.indexOf("`"); i !== -1;) {
				let end = i + 1;
				while (end < value.length && value.charCodeAt(end) === 96) end++;
				width = Math.max(width, end - i + 1);
				i = value.indexOf("`", end);
			}
			if (literals !== undefined) {
				while (literals.widths.has(width)) width++;
			}
			const fence = "`".repeat(width);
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
			let url = formatDestination(path.textOf(Part.url) || "");
			const title = path.textOf(Part.title);
			let body = joinChildren(path, writer, "");
			if (path.flag(Flag.autolink)) {
				const raw = path.source();
				const angle = raw.charAt(0) === "<";
				const label = angle ? raw.slice(1, -1) : raw;
				const href = path.textOf(Part.url) || "";
				const originalHref = angle
					? label
					: path.flag(Flag.email)
						? `mailto:${label}`
						: /^www\./i.test(label)
							? `http://${label}`
							: label;
				const child = path.field(0, Field.children);
				const parent = path.parent;
				const next = parent === null ? 0 : path.child(path.index + 1, parent);
				// Escaping trailing entity text must not extend a literal URL.
				const joinsEntity =
					raw.charAt(0) !== "<" &&
					next !== 0 &&
					path.type(next) === NodeType.Text &&
					String(path.value(next)).startsWith("&");
				if (
					!joinsEntity &&
					title === null &&
					href === originalHref &&
					path.fieldCount(Field.children) === 1 &&
					path.type(child) === NodeType.Text &&
					String(path.value(child)) === label
				) {
					return raw;
				}
				if (angle && path.flag(Flag.email) && href === label) {
					url = formatDestination(`mailto:${href}`);
				}
				if (body === label) {
					let literal = true;
					for (let i = 0, n = path.fieldCount(Field.children); i < n; i++) {
						const child = path.field(i, Field.children);
						if (path.type(child) !== NodeType.Text) {
							literal = false;
							break;
						}
					}
					if (literal) {
						body = body.replace(/[\\`*_[\]~<&>]/g, (character) =>
							character === "&" ? "&amp;" : `\\${character}`
						);
					}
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
			return `[${path.value()}]: ${formatDestination(
				path.textOf(Part.url) || ""
			)}${title === null ? "" : ` ${formatTitle(title)}`}`;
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
				.split(/(\r\n?|\n)/)
				.map((line, index) => {
					if (index === 0 || index % 2 !== 0) return line;
					return line.length === 0 ? "" : `    ${line}`;
				})
				.join("");
			return `[^${label}]: ${indented}`;
		}
		case NodeType.Break:
			return "\\\n";
		case NodeType.Html: {
			const value = String(path.value());
			const sourceEnd = path.range()[1];
			if (htmlWriters === undefined) htmlWriters = new WeakSet();
			htmlWriters.add(writer);
			if (
				path.source(sourceEnd, sourceEnd + 1) === "" &&
				unclosedHtmlFlow(value)
			) {
				return value;
			}
			return value.replace(/(?:\r\n?|\n)$/, "");
		}
		default:
			return path.source();
	}
};

module.exports = {
	printer
};
