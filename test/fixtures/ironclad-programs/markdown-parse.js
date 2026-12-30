"use strict";

// The Markdown parser compiled whole: a document parsed inside WebAssembly, its
// tree read back as one string through the parser's own path.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { A, parseMarkdown } = require("../../../lib/markdown/syntax-parser");

/**
 * @param {i32} node a node
 * @returns {string} its type and range, then each child's the same way
 */
function shape(node) {
	let out = `${A.type(node)}@${A.start(node)}-${A.end(node)}`;
	const count = A.childCount(node);
	if (count === 0) return out;
	out += "(";
	for (let i = 0; i < count; i++) out += ` ${shape(A.child(i, node))}`;
	return `${out} )`;
}

/**
 * @param {string} input a document
 * @returns {string} its tree
 */
function parsed(input) {
	return shape(parseMarkdown(input, 0));
}

module.exports = { parsed };
