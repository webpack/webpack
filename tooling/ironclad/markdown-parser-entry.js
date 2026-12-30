/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `markdown-parser.js` calls in WebAssembly: the Markdown parser's entry
 * point, and its tree and state lent to JavaScript, whose path reads them in place.
 */

/** @import { i32 } from "./ironclad.d.ts" */
/** @import { MarkdownParseOptions, Parser as SyntaxParser, SyntaxTree } from "../../lib/markdown/syntax-parser.js" */

const { S, T } = require("../../lib/markdown/syntax-core");
const { parseMarkdown } = require("../../lib/markdown/syntax-parser");

/**
 * @param {string} input Markdown source
 * @param {i32} pos where to start
 * @param {MarkdownParseOptions} options parse options, `frontmatter` listing its kinds
 * @returns {i32} the root node
 */
function parse(input, pos, options) {
	return parseMarkdown(input, pos, options);
}

/**
 * @returns {SyntaxTree} the tree the last parse built, lent
 */
function tree() {
	return T;
}

/**
 * @returns {SyntaxParser} the parser's state after the last parse, lent
 */
function state() {
	return S;
}

module.exports = { parse, state, tree };
