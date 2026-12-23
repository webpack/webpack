/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * Project webpack's markdown SoA tree into a plain mdast-shaped object, so a
 * local run can compare it with `mdast-util-from-markdown` (micromark's tree).
 * Used by round-trip tests and tooling/compare-markdown-mdast.js.
 */

const {
	A,
	Field,
	Flag,
	NodeType,
	Part,
	checkedOf,
	parseMarkdown,
	referenceTypeOf
} = require("../../lib/markdown/syntax").parser;
const { requireEsmPackage } = require("./requireEsmPackage");

const { decodeHTMLStrict } = requireEsmPackage("entities");

/** @import { Nodes as ReferenceNode } from "mdast" */
/** @import { JsonValue } from "../../lib/fs/fs.js" */

/**
 * A plain mdast node this helper emits (no `position`).
 * @typedef {{
 * type: string,
 * value?: string,
 * depth?: number,
 * ordered?: boolean | null,
 * start?: number | null,
 * spread?: boolean | null,
 * checked?: boolean | null,
 * lang?: string | null,
 * meta?: string | null,
 * url?: string,
 * title?: string | null,
 * alt?: string | null,
 * identifier?: string,
 * label?: string | null,
 * referenceType?: string,
 * align?: (string | null)[] | null,
 * children?: MdastNode[],
 * }} MdastNode
 */

/**
 * A value inside a tree, this helper's or micromark's; `undefined` where a
 * field is absent.
 * @typedef {MdastNode | ReferenceNode | JsonValue | undefined | TreeArray | TreeObject} TreeValue
 */
/** @typedef {TreeValue[]} TreeArray */
/** @typedef {{ [Key in string]?: TreeValue }} TreeObject */

/**
 * @param {number} n a SoA node id
 * @returns {MdastNode[]} its children as mdast nodes
 */
const mdastChildren = (n) => {
	/** @type {MdastNode[]} */
	const out = [];
	const count = A.fieldCount(Field.children, n);
	for (let i = 0; i < count; i++) {
		out.push(toMdastNode(A.field(i, Field.children, n)));
	}
	return mergeAdjacentText(out);
};

/**
 * Join adjacent `text` nodes (mdast collapses soft line breaks that way).
 * @param {MdastNode[]} nodes children
 * @returns {MdastNode[]} the same list with adjacent text merged
 */
const mergeAdjacentText = (nodes) => {
	/** @type {MdastNode[]} */
	const out = [];
	for (let i = 0; i < nodes.length; i++) {
		const node = nodes[i];
		const prev = out[out.length - 1];
		if (
			node.type === "text" &&
			prev !== undefined &&
			prev.type === "text" &&
			typeof prev.value === "string" &&
			typeof node.value === "string"
		) {
			prev.value += node.value;
			continue;
		}
		out.push(node);
	}
	return out;
};

/**
 * @param {MdastNode[]} nodes inline image content
 * @returns {string} the plain alternative text
 */
const plainText = (nodes) =>
	nodes
		.map((node) => {
			if (node.value !== undefined) return node.value;
			if (node.alt !== undefined) return node.alt;
			return plainText(node.children || []);
		})
		.join("");

/**
 * Whether this flow's required terminator is absent at the document end.
 * @param {string} value an HTML node's text
 * @returns {boolean} whether a raw flow still needs its closer
 */
const unclosedHtmlFlow = (value) => {
	if (/^[ \t]*<(?:script|pre|style|textarea)(?=[\t\r\n >]|$)/i.test(value)) {
		return !/<\/(?:script|pre|style|textarea)>/i.test(value);
	}
	let start = 0;
	while (value.charCodeAt(start) === 32 || value.charCodeAt(start) === 9) {
		start++;
	}
	if (value.startsWith("<!--", start)) {
		return !value.includes("-->", start + 4);
	}
	if (value.startsWith("<?", start)) {
		return !value.includes("?>", start + 2);
	}
	if (value.startsWith("<![CDATA[", start)) {
		return !value.includes("]]>", start + 9);
	}
	if (/^<![A-Z]/.test(value.slice(start))) {
		return !value.includes(">", start + 3);
	}
	return false;
};

/**
 * Decode label escapes and semicolon character references in one pass.
 * @param {string} label the raw reference label
 * @returns {string} its mdast label
 */
const decodeLabel = (label) =>
	label.replace(
		/\\([!-/:-@[-`{-~])|&(?:#(?:[xX][\dA-Fa-f]{1,6}|\d{1,7})|[A-Za-z][A-Za-z0-9]{0,31});/g,
		/**
		 * @param {string} match the whole escape or character reference
		 * @param {string | undefined} escaped the backslash-escaped punctuation
		 * @returns {string} the decoded token
		 */
		(match, escaped) =>
			escaped === undefined ? decodeHTMLStrict(match) : escaped
	);

/**
 * One SoA node as a plain mdast node.
 * @param {number} n SoA node id
 * @returns {MdastNode} the mdast projection
 */
const toMdastNode = (n) => {
	const type = A.type(n);
	switch (type) {
		case NodeType.Root:
			return { type: "root", children: mdastChildren(n) };
		case NodeType.Paragraph:
			return { type: "paragraph", children: mdastChildren(n) };
		case NodeType.Heading:
			return {
				type: "heading",
				depth: /** @type {number} */ (A.value(n)),
				children: mdastChildren(n)
			};
		case NodeType.ThematicBreak:
			return { type: "thematicBreak" };
		case NodeType.Blockquote:
			return { type: "blockquote", children: mdastChildren(n) };
		case NodeType.List: {
			const ordered = A.flag(Flag.ordered, n);
			return {
				type: "list",
				ordered,
				start: ordered
					? typeof A.value(n) === "number"
						? /** @type {number} */ (A.value(n))
						: 1
					: null,
				spread: A.flag(Flag.spread, n),
				children: mdastChildren(n)
			};
		}
		case NodeType.ListItem:
			return {
				type: "listItem",
				spread: A.flag(Flag.spread, n),
				checked: checkedOf(n),
				children: mdastChildren(n)
			};
		case NodeType.Code: {
			const lang = A.name(n);
			const meta = A.textOf(Part.meta, n);
			let value = String(A.value(n));
			// mdast drops the final newline of a fenced/indented body.
			value = value.replace(/(?:\r\n?|\n)$/, "");
			return {
				type: "code",
				lang: lang === "" ? null : lang,
				meta: meta === null || meta === "" ? null : meta,
				value
			};
		}
		case NodeType.Text: {
			const value = String(A.value(n));
			const source = A.source(n);
			return {
				type: "text",
				value: value === "\n" && /^(?:\r\n?|\n)$/.test(source) ? source : value
			};
		}
		case NodeType.Emphasis:
			return { type: "emphasis", children: mdastChildren(n) };
		case NodeType.Strong:
			return { type: "strong", children: mdastChildren(n) };
		case NodeType.InlineCode:
			return { type: "inlineCode", value: String(A.value(n)) };
		case NodeType.Link: {
			const title = A.textOf(Part.title, n);
			const raw = A.textOf(Part.url, n) || "";
			const url =
				A.flag(Flag.email, n) && !raw.startsWith("mailto:")
					? `mailto:${raw}`
					: raw;
			return {
				type: "link",
				title: title === null || title === "" ? null : title,
				url,
				children: mdastChildren(n)
			};
		}
		case NodeType.Frontmatter:
			return {
				type: A.name(n) === "toml" ? "toml" : "yaml",
				value: String(A.value(n))
			};
		case NodeType.Delete:
			return { type: "delete", children: mdastChildren(n) };
		case NodeType.Table: {
			const alignRaw = String(A.value(n) || "");
			const align = alignRaw.split(",").map((part) => {
				if (part === "left" || part === "right" || part === "center") {
					return part;
				}
				return null;
			});
			return {
				type: "table",
				align,
				children: mdastChildren(n)
			};
		}
		case NodeType.TableRow:
			return { type: "tableRow", children: mdastChildren(n) };
		case NodeType.TableCell:
			return { type: "tableCell", children: mdastChildren(n) };
		case NodeType.Image: {
			const title = A.textOf(Part.title, n);
			const alt = plainText(mdastChildren(n));
			return {
				type: "image",
				title: title === null || title === "" ? null : title,
				url: A.textOf(Part.url, n) || "",
				alt
			};
		}
		case NodeType.Definition: {
			const title = A.textOf(Part.title, n);
			const label = decodeLabel(String(A.value(n)));
			return {
				type: "definition",
				identifier: A.name(n),
				label,
				title: title === null || title === "" ? null : title,
				url: A.textOf(Part.url, n) || ""
			};
		}
		case NodeType.LinkReference: {
			const label = decodeLabel(String(A.value(n)));
			return {
				type: "linkReference",
				identifier: A.name(n),
				label,
				referenceType: referenceTypeOf(n),
				children: mdastChildren(n)
			};
		}
		case NodeType.ImageReference: {
			const label = decodeLabel(String(A.value(n)));
			const alt = plainText(mdastChildren(n));
			return {
				type: "imageReference",
				identifier: A.name(n),
				label,
				referenceType: referenceTypeOf(n),
				alt
			};
		}
		case NodeType.Break:
			return { type: "break" };
		case NodeType.FootnoteReference: {
			const label = String(A.value(n));
			return {
				type: "footnoteReference",
				identifier: A.name(n),
				label
			};
		}
		case NodeType.FootnoteDefinition: {
			const label = String(A.value(n));
			return {
				type: "footnoteDefinition",
				identifier: A.name(n),
				label,
				children: mdastChildren(n)
			};
		}
		case NodeType.Html: {
			let value = String(A.value(n));
			const end = A.range(n)[1];
			if (A.source(end, end + 1) !== "" || !unclosedHtmlFlow(value)) {
				value = value.replace(/(?:\r\n?|\n)$/, "");
			}
			return { type: "html", value };
		}
		default:
			return {
				type: `unknown:${type}`,
				value: A.source(n)
			};
	}
};

/**
 * Parse `source` with webpack's markdown parser and project the tree to mdast.
 * @param {string} source a markdown document
 * @param {import("../../lib/markdown/syntax-parser").MarkdownParseOptions=} options parse options
 * @returns {MdastNode} the root
 */
const toMdast = (source, options) => {
	const root = parseMarkdown(source, 0, options);
	return toMdastNode(root);
};

/**
 * mdast keeps raw newlines inside inlineCode; our SoA already ran
 * `decodeCodeSpan`. Convert only line endings to spaces so padding stays.
 * @param {string} raw an inlineCode value
 * @returns {string} newlines as spaces
 */
const normalizeInlineCodeValue = (raw) => {
	let out = "";
	for (let i = 0; i < raw.length; i++) {
		const cc = raw.charCodeAt(i);
		if (cc === 13) {
			if (raw.charCodeAt(i + 1) === 10) i++;
			out += " ";
		} else if (cc === 10) {
			out += " ";
		} else {
			out += raw.charAt(i);
		}
	}
	return out;
};

/**
 * Drop `position` and rebuild objects with sorted keys so two trees compare
 * on meaning, not key insertion order.
 * @param {TreeValue} value a tree or a value in one
 * @returns {TreeValue} a clone without positions
 */
const stripPositions = (value) => {
	if (value === null || typeof value !== "object") return value;
	if (Array.isArray(value)) {
		/** @type {TreeArray} */
		const out = [];
		for (let i = 0; i < value.length; i++) out.push(stripPositions(value[i]));
		return out;
	}
	/** @type {TreeObject} */
	const out = {};
	const record = /** @type {TreeObject} */ (value);
	const keys = Object.keys(record).sort();
	for (let i = 0; i < keys.length; i++) {
		const key = keys[i];
		if (key === "position") continue;
		let next = stripPositions(record[key]);
		if (
			key === "value" &&
			record.type === "inlineCode" &&
			typeof next === "string"
		) {
			next = normalizeInlineCodeValue(next);
		}
		if (next !== undefined) out[key] = next;
	}
	return out;
};

/**
 * Canonicalize formatting choices and the rendered width of GFM body rows.
 * @param {MdastNode} node a position-free mdast node
 * @returns {MdastNode} the semantic projection
 */
const normalizeMdast = (node) => {
	const out = { ...node };
	if (typeof out.label === "string") {
		out.label = out.label.replace(/\r\n?/g, "\n");
	}
	if (node.children !== undefined) {
		out.children = node.children.map(normalizeMdast);
	}
	if (
		out.type === "table" &&
		out.children !== undefined &&
		out.align !== undefined &&
		out.align !== null
	) {
		for (let i = 1; i < out.children.length; i++) {
			const cells = out.children[i].children;
			if (cells === undefined) continue;
			if (cells.length > out.align.length) cells.length = out.align.length;
			while (cells.length < out.align.length) {
				cells.push({ children: [], type: "tableCell" });
			}
		}
	}
	if (out.type === "imageReference" || out.type === "linkReference") {
		out.referenceType = "full";
	}
	return out;
};

/**
 * Stable JSON for a mdast tree (no positions, sorted keys).
 * @param {TreeValue} tree a mdast tree
 * @returns {string} the digest
 */
const mdastDigest = (tree) =>
	`${JSON.stringify(
		normalizeMdast(/** @type {MdastNode} */ (stripPositions(tree))),
		null,
		2
	)}\n`;

/**
 * Deep equality for plain mdast objects after stripping positions.
 * @param {TreeValue} a left
 * @param {TreeValue} b right
 * @returns {boolean} whether they match
 */
const mdastEqual = (a, b) =>
	JSON.stringify(
		normalizeMdast(/** @type {MdastNode} */ (stripPositions(a)))
	) ===
	JSON.stringify(normalizeMdast(/** @type {MdastNode} */ (stripPositions(b))));

/**
 * A short path through a mdast tree where `a` and `b` first disagree.
 * @param {TreeValue} a left
 * @param {TreeValue} b right
 * @param {string=} path current path
 * @returns {string | null} a path, or null when equal
 */
const mdastFirstDiff = (a, b, path = "$") => {
	const left = normalizeMdast(/** @type {MdastNode} */ (stripPositions(a)));
	const right = normalizeMdast(/** @type {MdastNode} */ (stripPositions(b)));
	if (JSON.stringify(left) === JSON.stringify(right)) return null;
	return mdastFirstDiffRaw(left, right, path);
};

/**
 * @param {TreeValue} a left (already stripped)
 * @param {TreeValue} b right (already stripped)
 * @param {string} path current path
 * @returns {string | null} a path, or null when equal
 */
const mdastFirstDiffRaw = (a, b, path) => {
	if (JSON.stringify(a) === JSON.stringify(b)) return null;
	if (
		a === null ||
		b === null ||
		typeof a !== "object" ||
		typeof b !== "object"
	) {
		return `${path}: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`;
	}
	if (Array.isArray(a) || Array.isArray(b)) {
		if (!Array.isArray(a) || !Array.isArray(b)) {
			return `${path}: array mismatch`;
		}
		const n = Math.max(a.length, b.length);
		for (let i = 0; i < n; i++) {
			const diff = mdastFirstDiffRaw(a[i], b[i], `${path}[${i}]`);
			if (diff !== null) return diff;
		}
		return `${path}: array contents differ`;
	}
	const leftObj = /** @type {TreeObject} */ (a);
	const rightObj = /** @type {TreeObject} */ (b);
	const ak = Object.keys(leftObj);
	const bk = Object.keys(rightObj);
	const keys = new Set([...ak, ...bk]);
	for (const key of keys) {
		const diff = mdastFirstDiffRaw(
			leftObj[key],
			rightObj[key],
			`${path}.${key}`
		);
		if (diff !== null) return diff;
	}
	return `${path}: object contents differ`;
};

module.exports = {
	mdastDigest,
	mdastEqual,
	mdastFirstDiff,
	normalizeInlineCodeValue,
	stripPositions,
	toMdast,
	toMdastNode
};
