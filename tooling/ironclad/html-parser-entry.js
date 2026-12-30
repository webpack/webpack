/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * What `html-parser.js` calls in WebAssembly: the HTML parser's entry points,
 * and its tree and state lent to JavaScript, whose path reads them in place.
 */

/** @import { i32 } from "./ironclad.d.ts" */
/** @import { HtmlParseOptions, Parser as SyntaxParser } from "../../lib/html/syntax-parser.js" */
/** @import { HtmlTokenCallbacks } from "../../lib/html/syntax-tokenizer.js" */
/** @typedef {SyntaxParser["_tree"]} SyntaxTree */

const { S } = require("../../lib/html/syntax-core");
const { A, parseHtml, tokenize } = require("../../lib/html/syntax-parser");

/**
 * @param {string} input HTML or XML source
 * @param {i32} pos where to start
 * @param {HtmlParseOptions} options parse options
 * @returns {i32} the document node
 */
function parse(input, pos, options) {
	return parseHtml(input, pos, options);
}

/**
 * @param {string} input HTML source
 * @param {i32} pos where to start
 * @param {HtmlTokenCallbacks} callbacks what each token is reported to
 * @returns {i32} where it stopped
 */
function tokens(input, pos, callbacks) {
	return tokenize(input, pos, callbacks);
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

/**
 * @param {i32} node a processing instruction
 * @returns {string | undefined} its target
 */
function piTarget(node) {
	return S._piTargets.get(node);
}

/**
 * An XML attribute's value is decoded against the entities its document
 * declared, which stay in WebAssembly.
 * @param {i32} node an attribute, as the path names it
 * @returns {string} its value
 */
function attributeValue(node) {
	return A.value(node);
}

module.exports = { attributeValue, parse, piTarget, state, tokens, tree };
