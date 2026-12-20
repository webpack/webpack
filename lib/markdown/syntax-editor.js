/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author OpenAI
*/

"use strict";

const { Field, Flag, NodeType, Part } = require("./syntax-parser");

/** @import { EditContext, EditableTree } from "../util/SourceProcessor.js" */
/** @typedef {Omit<EditableTree, "typeName" | "fieldName" | "isList" | "isOptional" | "locate" | "itemsOf" | "write" | "parse" | "check">} WalkSteps */
/**
 * @typedef {object} MarkdownEditedTree
 * @property {(n: number) => number} type the node type
 * @property {(n: number) => string | number} valueOf its current value
 * @property {(flag: number, n: number) => boolean} flagOf reads a flag
 * @property {(n: number) => number[]} children its children
 * @property {(n: number, value: string | number) => void} value sets its decoded value
 * @property {(n: number, part: number, text: string) => void} part sets a part's escaped source
 * @property {(flag: number, on: boolean, n: number) => void} flag sets a serialization flag
 * @property {(n: number, items: number[]) => void} write writes its children
 * @property {(inline: boolean, text: string) => number[]} parse reads detached fragment nodes
 */

/**
 * @param {number} type a node type
 * @returns {boolean} whether its children are inline content
 */
const holdsInline = (type) =>
	type === NodeType.Paragraph ||
	type === NodeType.Heading ||
	type === NodeType.Emphasis ||
	type === NodeType.Strong ||
	type === NodeType.Delete ||
	type === NodeType.Link ||
	type === NodeType.Image ||
	type === NodeType.LinkReference ||
	type === NodeType.ImageReference ||
	type === NodeType.TableCell;

/**
 * @param {number} type a node type
 * @returns {boolean} whether it is inline content
 */
const isInline = (type) =>
	type === NodeType.Text ||
	type === NodeType.InlineCode ||
	type === NodeType.Break ||
	type === NodeType.FootnoteReference ||
	(holdsInline(type) &&
		type !== NodeType.Paragraph &&
		type !== NodeType.Heading &&
		type !== NodeType.TableCell);

/**
 * @param {number} type a node type
 * @returns {boolean} whether it holds block content
 */
const holdsBlocks = (type) =>
	type === NodeType.Root ||
	type === NodeType.Blockquote ||
	type === NodeType.ListItem ||
	type === NodeType.FootnoteDefinition;

/**
 * @param {MarkdownEditedTree} tree the parser's adapter
 * @param {WalkSteps} steps the walk's steps
 * @returns {EditableTree} the shared edit adapter
 */
const editableTreeOf = (tree, steps) => {
	const names = Object.keys(NodeType);
	/**
	 * @param {number} node the container
	 * @returns {boolean} whether it holds children
	 */
	const holdsChildren = (node) => {
		const type = tree.type(node);
		return (
			holdsInline(type) ||
			holdsBlocks(type) ||
			type === NodeType.List ||
			type === NodeType.Table ||
			type === NodeType.TableRow
		);
	};
	return {
		...steps,
		typeName: (n) => names[tree.type(n) - 1] || "Node",
		fieldName: () => "children",
		isList: (n, field) => {
			if (field !== Field.children || !holdsChildren(n)) {
				throw new Error("markdown syntax: this node has no children field");
			}
			return true;
		},
		isOptional: () => true,
		locate: (container, n) => {
			const index = tree.children(container).indexOf(n);
			return index < 0 ? undefined : { field: Field.children, index };
		},
		itemsOf: (n) => tree.children(n),
		write: (n, field, index, removeCount, items) => {
			const children = tree.children(n);
			children.splice(index, removeCount, ...items);
			tree.write(n, children);
		},
		parse: (n, field, text) => {
			const type = tree.type(n);
			if (type === NodeType.List) {
				const roots = tree.parse(false, text);
				if (roots.length !== 1 || tree.type(roots[0]) !== NodeType.List) {
					throw new Error("markdown syntax: list children must read as a list");
				}
				return tree.children(roots[0]);
			}
			if (type === NodeType.Table || type === NodeType.TableRow) {
				throw new Error(
					"markdown syntax: replace the table to change its rows or cells"
				);
			}
			return tree.parse(holdsInline(type), text);
		},
		check: (n, field, added) => {
			if (field !== Field.children || !holdsChildren(n)) {
				throw new Error("markdown syntax: this node has no children field");
			}
			const type = tree.type(n);
			for (const item of added) {
				const childType = tree.type(item);
				const valid = holdsInline(type)
					? isInline(childType) || childType === NodeType.Html
					: type === NodeType.List
						? childType === NodeType.ListItem
						: // Tables carry column alignments; structural edits replace the table.
							type === NodeType.Table || type === NodeType.TableRow
							? false
							: childType !== NodeType.Root &&
								childType !== NodeType.ListItem &&
								childType !== NodeType.TableRow &&
								childType !== NodeType.TableCell &&
								!isInline(childType);
				if (!valid) throw new Error("markdown syntax: incompatible child type");
			}
		}
	};
};

/**
 * @param {MarkdownEditedTree} tree the tree
 * @param {EditContext} ctx the edits
 * @param {string | number} value the decoded value
 * @param {number} n the node
 * @returns {void}
 */
const setValue = (tree, ctx, value, n) => {
	ctx.checkNode(n);
	ctx.checkWritable(n, true);
	const type = tree.type(n);
	if (type === NodeType.Heading || type === NodeType.List) {
		if (
			typeof value !== "number" ||
			!Number.isInteger(value) ||
			value < (type === NodeType.Heading ? 1 : 0) ||
			value > (type === NodeType.Heading ? 6 : 999999999)
		) {
			throw ctx.error("invalid heading depth or list start");
		}
	} else {
		if (
			typeof value !== "string" ||
			(type !== NodeType.Text &&
				type !== NodeType.Code &&
				type !== NodeType.InlineCode &&
				type !== NodeType.Html &&
				type !== NodeType.Frontmatter)
		) {
			throw ctx.error("this node has no editable value");
		}
		if (
			type === NodeType.InlineCode &&
			(value === "" || /[\r\n]/.test(value))
		) {
			throw ctx.error("inline code needs a nonempty single line value");
		}
	}
	if (
		type === NodeType.Heading &&
		typeof value === "number" &&
		value > 2 &&
		tree.flagOf(Flag.setext, n)
	) {
		tree.flag(Flag.setext, false, n);
	}
	tree.value(n, value);
};

/**
 * @param {MarkdownEditedTree} tree the tree
 * @param {EditContext} ctx the edits
 * @param {number} part the text part
 * @param {string} text its decoded value
 * @param {number} n the node
 * @returns {void}
 */
const setText = (tree, ctx, part, text, n) => {
	ctx.checkNode(n);
	ctx.checkWritable(n, true);
	const type = tree.type(n);
	const valid =
		type === NodeType.Code
			? part === Part.lang || part === Part.meta
			: type === NodeType.Link ||
				  type === NodeType.Image ||
				  type === NodeType.Definition
				? part === Part.url || part === Part.title
				: false;
	if (
		!valid ||
		typeof text !== "string" ||
		/[\r\n]/.test(text) ||
		(part === Part.lang && /\s/.test(text))
	) {
		throw ctx.error("invalid text part");
	}
	// The parser's accessor decodes escapes and entities once.
	tree.part(n, part, text.replace(/&/g, "&amp;").replace(/\\/g, "\\\\"));
};

/**
 * @param {MarkdownEditedTree} tree the tree
 * @param {EditContext} ctx the edits
 * @param {number} flag a serialization flag
 * @param {boolean} on whether it is set
 * @param {number} n the node
 * @returns {void}
 */
const setFlag = (tree, ctx, flag, on, n) => {
	ctx.checkNode(n);
	ctx.checkWritable(n, true);
	const type = tree.type(n);
	const valid =
		type === NodeType.Heading
			? flag === Flag.setext
			: type === NodeType.List || type === NodeType.ListItem
				? flag === Flag.spread
				: type === NodeType.Emphasis || type === NodeType.Strong
					? flag === Flag.underscore
					: type === NodeType.Code
						? flag === Flag.indented
						: false;
	if (!valid || (flag === Flag.setext && on && Number(tree.valueOf(n)) > 2)) {
		throw ctx.error("this flag follows from syntax; replace the node instead");
	}
	tree.flag(flag, on, n);
};

module.exports = { editableTreeOf, setFlag, setText, setValue };
