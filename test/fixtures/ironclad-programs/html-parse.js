"use strict";

// The HTML parser compiled whole: a document parsed inside WebAssembly, its
// tree read back as one string through the parser's own accessors.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

const {
	_firstChild,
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
		out += `${depth}:${_tagNameOf(child)}(${shape(child, depth + 1)})`;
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

module.exports = { parsed };
