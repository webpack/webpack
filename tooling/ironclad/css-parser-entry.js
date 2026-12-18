/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `css-parser.js` calls in WebAssembly: the CSS parser's entry points,
 * and its state lent to JavaScript, whose path reads it in place.
 */

/** @import { i32 } from "./numbers.d.ts" */
/** @import { CssParseOptions, Parser as SyntaxParser } from "../../lib/css/syntax-parser.js" */
/** @typedef {SyntaxParser["_tree"]} SyntaxTree */

const { S } = require("../../lib/css/syntax-core");
const {
	parseABlocksContents,
	parseAComponentValue,
	parseADeclaration,
	parseAListOfComponentValues,
	parseARule,
	parseAStylesheet
} = require("../../lib/css/syntax-parser");

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {i32} the stylesheet node
 */
function stylesheet(input, pos, options) {
	return parseAStylesheet(input, pos, options);
}

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {i32} the rule node, `0` for none
 */
function rule(input, pos, options) {
	const parsed = parseARule(input, pos, options);
	return parsed === undefined ? 0 : parsed;
}

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {i32} the declaration node, `0` for none
 */
function declaration(input, pos, options) {
	const parsed = parseADeclaration(input, pos, options);
	return parsed === undefined ? 0 : parsed;
}

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {i32} the component value node, `0` for none
 */
function componentValue(input, pos, options) {
	const parsed = parseAComponentValue(input, pos, options);
	return parsed === undefined ? 0 : parsed;
}

/**
 * @param {number[]} nodes nodes
 * @returns {string} their ids, each after a comma: an array is not shared with JavaScript yet
 * @borrow nodes
 */
const listed = (nodes) => {
	let out = "";
	for (const node of nodes) out += `,${node}`;
	return out;
};

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {string} the component value nodes, listed
 */
function componentValues(input, pos, options) {
	return listed(parseAListOfComponentValues(input, pos, options));
}

/**
 * @param {string} input CSS source
 * @param {i32} pos where to start
 * @param {CssParseOptions} options parse options
 * @returns {string} the declaration nodes listed, `;`, then the rule nodes listed
 */
function blocksContents(input, pos, options) {
	const { decls, rules } = parseABlocksContents(input, pos, options);
	return `${listed(decls)};${listed(rules)}`;
}

/**
 * @returns {SyntaxTree} the tree the last parse built, lent
 */
function tree() {
	return S._tree;
}

/**
 * @returns {SyntaxParser} the parser's state after the last parse, lent
 */
function state() {
	return S;
}

module.exports = {
	blocksContents,
	componentValue,
	componentValues,
	declaration,
	rule,
	state,
	stylesheet,
	tree
};
