/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `js-parser.js` calls in WebAssembly: the JavaScript parser's entry
 * point, and the tree it builds lent to JavaScript, whose path reads it in place.
 */

/** @import { i32 } from "./ironclad.d.ts" */
/** @import { JavascriptParseOptions, SyntaxTree, TemplateElement } from "../../lib/javascript/syntax-parser.js" */

const { A, parseProgram } = require("../../lib/javascript/syntax-parser");

/**
 * @param {string} input a program
 * @param {i32} pos where it starts
 * @param {JavascriptParseOptions} options what to read it as
 * @returns {i32} the program node, `-1` where an error the `parseError` callback was told of stopped the parse
 */
function parse(input, pos, options) {
	const program = parseProgram(input, pos, options);
	return program === undefined ? -1 : program;
}

/**
 * @returns {SyntaxTree} the tree the path reads, the last parse's, lent
 */
function tree() {
	return A._tree;
}

/**
 * @param {i32} index a value's place in the tree's values
 * @returns {i32} what it is: 0 nothing, 1 a number, 2 a string, 3 `false`, 4 `true`, 5 a template element's
 */
function valueKind(index) {
	const value = A._tree._values[index];
	if (typeof value === "number") return 1;
	if (typeof value === "string") return 2;
	if (typeof value === "boolean") return value ? 4 : 3;
	return value === undefined || value === null ? 0 : 5;
}

/**
 * @param {i32} index a number's place in the tree's values
 * @returns {number} the number
 */
function valueNumber(index) {
	const value = A._tree._values[index];
	return typeof value === "number" ? value : 0;
}

/**
 * @param {i32} index a string's or template element's place in the tree's values
 * @returns {string} the string, or the element's raw text
 */
function valueText(index) {
	const value = A._tree._values[index];
	if (typeof value === "string") return value;
	return valueKind(index) === 5
		? /** @type {TemplateElement["value"]} */ (value).raw
		: "";
}

/**
 * @param {i32} index a template element's place in the tree's values
 * @returns {string | null} its cooked text, `null` where an escape left none
 */
function cooked(index) {
	const element = /** @type {TemplateElement["value"]} */ (
		A._tree._values[index]
	);
	return typeof element.cooked === "string" ? element.cooked : null;
}

/**
 * The next literal compiled code builds no value for, told by its raw text.
 * @param {i32} node the node to look past, `0` for none
 * @param {i32} literal the `NodeType` of a literal
 * @returns {i32} the next regular expression or `bigint`, `0` for none
 */
function nextUnbuilt(node, literal) {
	const { _bases: bases, _slots: slots, _types: types } = A._tree;
	const count = A._tree._nodeCount;
	for (let next = node + 1; next <= count; next++) {
		if (types[next] !== literal) continue;
		const raw = valueText(slots[bases[next] + 1] - 1);
		const first = raw.charCodeAt(0);
		if (
			first === 47 ||
			(first >= 48 && first <= 57 && raw.charCodeAt(raw.length - 1) === 110)
		) {
			return next;
		}
	}
	return 0;
}

/**
 * @returns {boolean} whether the tree marks any node as a legacy `assert` clause's
 */
function hasLegacyAsserts() {
	return A._tree._legacyAsserts !== undefined;
}

/**
 * @param {i32} node a node
 * @returns {boolean} whether the tree marks it as a legacy `assert` clause's
 */
function isLegacyAssert(node) {
	const marked = A._tree._legacyAsserts;
	return marked !== undefined && marked.has(node);
}

module.exports = {
	cooked,
	hasLegacyAsserts,
	isLegacyAssert,
	nextUnbuilt,
	parse,
	tree,
	valueKind,
	valueNumber,
	valueText
};
