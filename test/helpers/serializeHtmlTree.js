"use strict";

const {
	A,
	Field,
	Namespace,
	NodeType,
	Part,
	attributeList,
	decodeEntities,
	namespaceOf
} = require("../../lib/html/syntax-parser");

/** @import { HtmlAttribute, HtmlNodeRef } from "../../lib/html/syntax-parser.js" */

/**
 * Write a tree's html5lib lines one at a time, each as its depth and its text
 * after the `| ` and indent, so a tree too deep for one string can be digested.
 * @param {HtmlNodeRef} root node whose children are serialized
 * @param {(depth: number, text: string) => void} line takes each line in order
 * @returns {void}
 */
const writeHtmlTree = (root, line) => {
	// Depth first from a stack of its own, so a tree nested past the call
	// stack serializes too; children go on in reverse to come off in order.
	// Each entry is a node and its depth, kept in two columns.
	/** @type {Mutable<HtmlNodeRef[]>} */
	const nodes = [];
	/** @type {Mutable<number[]>} */
	const depths = [];
	/**
	 * @param {HtmlNodeRef} parent the node whose children are next
	 * @param {number} depth their depth
	 * @returns {void}
	 */
	const pushChildren = (parent, depth) => {
		const start = nodes.length;
		for (
			let cIndex = 0, c = A.child(0, parent);
			c !== 0;
			c = A.child(++cIndex, parent)
		) {
			nodes.push(c);
			depths.push(depth);
		}
		for (let i = start, j = nodes.length - 1; i < j; i++) {
			const swap = nodes[i];
			nodes[i] = nodes[j];
			nodes[j] = swap;
			j--;
		}
	};
	pushChildren(root, 0);
	while (nodes.length > 0) {
		const node = /** @type {HtmlNodeRef} */ (nodes.pop());
		const depth = /** @type {number} */ (depths.pop());
		const type = A.type(node);
		if (type === NodeType.Doctype) {
			let s = `<!DOCTYPE ${A.name(node) || ""}`;
			const publicId = A.textOf(Part.publicId, node);
			const systemId = A.textOf(Part.systemId, node);
			if (publicId !== null || systemId !== null) {
				s += ` "${publicId || ""}" "${systemId || ""}"`;
			}
			line(depth, `${s}>`);
			continue;
		}
		if (type === NodeType.Comment) {
			line(depth, `<!-- ${A.value(node)} -->`);
			continue;
		}
		if (type === NodeType.ProcessingInstruction) {
			line(depth, `<?${A.name(node)} ${A.value(node)}?>`);
			continue;
		}
		if (type === NodeType.Text) {
			line(depth, `"${A.value(node)}"`);
			continue;
		}
		const namespace = namespaceOf(node);
		const prefix =
			namespace === Namespace.SVG
				? "svg "
				: namespace === Namespace.MathML
					? "math "
					: "";
		line(depth, `<${prefix}${A.name(node)}>`);
		/** @type {Mutable<HtmlAttribute[]>} */
		const attrs = attributeList(node);
		attrs.sort((a, b) => {
			const an = a.serializedName || a.name;
			const bn = b.serializedName || b.name;
			return an < bn ? -1 : an > bn ? 1 : 0;
		});
		for (const a of attrs) {
			line(
				depth + 1,
				`${a.serializedName || a.name}="${decodeEntities(a.value, true)}"`
			);
		}
		const tc = A.field(0, Field.content, node);
		if (tc !== 0) {
			line(depth + 1, "content");
			pushChildren(tc, depth + 2);
		} else {
			pushChildren(node, depth + 1);
		}
	}
};

/**
 * Serialize an AST in the html5lib tree-construction format, reading the SoA
 * tree through the accessor `A`. Shared by the html5lib conformance suite and
 * the tree-construction unit suite so both read one tree the same way.
 * @param {HtmlNodeRef} root node whose children are serialized
 * @returns {string} serialized tree
 */
const serializeHtmlTree = (root) => {
	let out = "";
	writeHtmlTree(root, (depth, text) => {
		out += `${out === "" ? "" : "\n"}| ${"  ".repeat(depth)}${text}`;
	});
	return out;
};

module.exports = serializeHtmlTree;
