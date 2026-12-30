"use strict";

// The CSS parser compiled whole: a stylesheet parsed inside WebAssembly, its
// tree read back as one string through the parser's own path.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

const { A, parseAStylesheet } = require("../../../lib/css/syntax-parser");

/**
 * @param {i32} node a node
 * @returns {string} its type, range and name, then each child's the same way
 */
function shape(node) {
	let out = `${A.type(node)}@${A.start(node)}-${A.end(node)}:${A.name(node)}`;
	const count = A.childCount(node);
	if (count === 0) return out;
	out += "(";
	for (let i = 0; i < count; i++) out += ` ${shape(A.child(i, node))}`;
	return `${out} )`;
}

/**
 * @param {string} input a stylesheet
 * @returns {string} its tree
 */
function parsed(input) {
	return shape(parseAStylesheet(input, 0));
}

module.exports = { parsed };
