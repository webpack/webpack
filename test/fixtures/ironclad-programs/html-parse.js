"use strict";

// The HTML parser compiled whole: a document parsed inside WebAssembly, its
// tree read back as one string through the parser's own accessors.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */
/** @import { HtmlParseOptions } from "../../../lib/html/syntax-parser" */

const {
	A,
	NodeType,
	_attributeList,
	_firstChild,
	_namespaceOf,
	_nextSibling,
	_tagNameOf,
	parseHtml
} = require("../../../lib/html/syntax-parser");

/**
 * @param {i32} node a node
 * @param {i32} depth how deep it is
 * @returns {string} what it holds, each child's name or text and depth
 */
function shape(node, depth) {
	let out = "";
	for (
		let child = _firstChild(node);
		child !== 0;
		child = _nextSibling(child)
	) {
		// Only an element's columns hold a namespace and attributes.
		let element = "";
		if (A.type(child) === NodeType.Element) {
			element = `[${_namespaceOf(child)}`;
			const list = _attributeList(child);
			for (let i = 0; i < list.length; i++) {
				element += ` ${list[i].name}=${list[i].value}`;
			}
			element += "]";
		}
		out += `${depth}:${_tagNameOf(child)}${element}(${shape(child, depth + 1)})`;
	}
	return out;
}

/**
 * @param {string} input HTML source
 * @returns {string} its tree
 */
function parsed(input) {
	return shape(parseHtml(input, 0), 0);
}

/**
 * @param {string} input an HTML or XML source
 * @param {HtmlParseOptions} options how to parse it, `{ xml: true }` for XML
 * @returns {string} its tree
 */
function parsedWith(input, options) {
	return shape(parseHtml(input, 0, options), 0);
}

module.exports = { parsed, parsedWith };
