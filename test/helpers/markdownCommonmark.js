"use strict";

// cspell:words emph softbreak

/** @import { MdastNode } from "./markdownMdast.js" */
/** @import { Node as CommonmarkNode } from "commonmark" */
const commonmark = require("commonmark");

const parser = new commonmark.Parser();
const renderer = new commonmark.HtmlRenderer();
/** @type {Map<string, string>} */
const names = new Map([
	["document", "root"],
	["block_quote", "blockquote"],
	["emph", "emphasis"],
	["code", "inlineCode"],
	["code_block", "code"],
	["html_inline", "html"],
	["html_block", "html"],
	["item", "listItem"],
	["thematic_break", "thematicBreak"],
	["linebreak", "break"]
]);

/**
 * Resolve definitions and compare the fields shared by both tree formats.
 * @param {MdastNode} root native or mdast tree
 * @returns {MdastNode} rendered structure without formatting metadata
 */
const semanticTree = (root) => {
	/** @type {Map<string | undefined, MdastNode>} */
	const definitions = new Map();
	/**
	 * @param {MdastNode} node a definition or container
	 * @returns {void}
	 */
	const collect = (node) => {
		if (node.type === "definition" && !definitions.has(node.identifier)) {
			definitions.set(node.identifier, node);
		}
		if (node.children) {
			for (const child of node.children) collect(child);
		}
	};
	collect(root);
	/**
	 * @param {MdastNode} node a semantic node
	 * @returns {MdastNode} its shared fields
	 */
	const visit = (node) => {
		const reference =
			node.type === "linkReference" || node.type === "imageReference";
		const definition = reference ? definitions.get(node.identifier) : undefined;
		return {
			type: definition
				? node.type === "imageReference"
					? "image"
					: "link"
				: node.type,
			value: node.value,
			depth: node.depth,
			ordered: node.ordered,
			start: node.start,
			url: definition ? definition.url : node.url,
			title: definition ? definition.title : node.title,
			lang: node.lang,
			alt: node.alt,
			children:
				node.children &&
				node.children.filter((child) => child.type !== "definition").map(visit)
		};
	};
	return visit(root);
};

/**
 * Read image alternative text with mdast's soft- and hard-break semantics.
 * @param {CommonmarkNode} node image content
 * @returns {string} the alternative text
 */
const imageAlt = (node) => {
	if (node.type === "softbreak") return "\n";
	if (node.literal !== null) return node.literal;
	let text = "";
	for (let child = node.firstChild; child !== null; child = child.next) {
		text += imageAlt(child);
	}
	return text;
};

/**
 * Project an independent CommonMark tree without positions or formatting metadata.
 * @param {CommonmarkNode} node an independent node
 * @returns {MdastNode} its shared semantic fields
 */
const independentTree = (node) => {
	if (node.type === "softbreak") return { type: "text", value: "\n" };
	/** @type {MdastNode} */
	const result = { type: names.get(node.type) || node.type };
	if (node.literal !== null) result.value = node.literal;
	if (node.type === "code_block" || node.type === "html_block") {
		result.value = (node.literal || "").replace(/\n$/, "");
	}
	if (node.type === "code_block") {
		result.lang = (node.info || "").split(/\s/, 1)[0] || null;
	} else if (node.type === "heading") {
		result.depth = node.level;
	} else if (node.type === "list") {
		result.ordered = node.listType === "ordered";
		result.start = result.ordered ? node.listStart : null;
	} else if (node.type === "link" || node.type === "image") {
		result.url = node.destination || "";
		result.title = node.title || null;
		if (node.type === "image") result.alt = imageAlt(node);
	}
	if (
		[
			"document",
			"block_quote",
			"list",
			"item",
			"paragraph",
			"heading",
			"emph",
			"strong",
			"link"
		].includes(node.type)
	) {
		result.children = [];
		for (let child = node.firstChild; child !== null; child = child.next) {
			const next = independentTree(child);
			const previous = result.children[result.children.length - 1];
			if (previous && previous.type === "text" && next.type === "text") {
				previous.value = (previous.value || "") + next.value;
			} else {
				result.children.push(next);
			}
		}
	}
	return result;
};

/**
 * @param {string} source Markdown input
 * @returns {MdastNode} independently parsed semantic tree
 */
const parseCommonmark = (source) => independentTree(parser.parse(source));
/**
 * @param {string} source Markdown input
 * @returns {string} exact independent HTML
 */
const renderCommonmark = (source) => renderer.render(parser.parse(source));

module.exports = {
	independentTree,
	parseCommonmark,
	renderCommonmark,
	semanticTree
};
