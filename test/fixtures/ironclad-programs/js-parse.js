"use strict";

// The JavaScript parser compiled whole: a program parsed inside WebAssembly,
// its tree read back as one string through the parser's own path.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */
/** @import { JavascriptParseOptions } from "../../../lib/javascript/syntax-parser" */

const { A, parseProgram } = require("../../../lib/javascript/syntax-parser");

/**
 * @param {i32} node a node
 * @returns {string} its value when it is a number or a quoted string, else nothing
 */
function valueOf(node) {
	const value = A.value(node);
	if (typeof value === "number") return `=${value}`;
	const source = A.source(node);
	const quote = source.length > 0 ? source.charCodeAt(0) : 0;
	if (typeof value === "string" && (quote === 34 || quote === 39)) {
		return `="${value}"`;
	}
	return "";
}

/**
 * @param {i32} node a node
 * @returns {string} its type, range, name and value, then each child's the same way
 */
function shape(node) {
	let out = `${A.type(node)}@${A.start(node)}-${A.end(node)}:${A.name(node)}${valueOf(node)}`;
	const count = A.childCount(node);
	if (count === 0) return out;
	out += "(";
	for (let i = 0; i < count; i++) out += ` ${shape(A.child(i, node))}`;
	return `${out} )`;
}

/**
 * @param {string} input a module
 * @returns {string} its tree
 */
function parsed(input) {
	return shape(parseProgram(input, 0));
}

/**
 * @param {string} input a module
 * @param {JavascriptParseOptions} options what to read it as, its comments collected
 * @returns {string} its tree
 */
function parsedWith(input, options) {
	return shape(parseProgram(input, 0, options));
}

module.exports = { parsed, parsedWith };
