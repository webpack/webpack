/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor } = require("../util/SourceProcessor");

/** @typedef {typeof syntaxParser} SyntaxParser */
/** @typedef {typeof syntaxPrinter} SyntaxPrinter */
/**
 * @template [S=undefined]
 * @typedef {GenericMarkdownVisitorMap<S>} MarkdownVisitorMap
 */
/** @import syntaxParser, { MarkdownParts, Node, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownPath, MarkdownVisitorMap as GenericMarkdownVisitorMap } from "./syntax-parser.js" */
/** @import syntaxPrinter from "./syntax-printer.js" */

/** @type {SyntaxParser | undefined} */
let _parser;
/** @type {SyntaxPrinter | undefined} */
let _printer;

/**
 * @returns {SyntaxParser} the parser half
 */
const parser = () => _parser || (_parser = require("./syntax-parser"));
/**
 * @returns {SyntaxPrinter} the printer half
 */
const printer = () => _printer || (_printer = require("./syntax-printer"));

/**
 * The generic visitor coordinator bound to the markdown grammar.
 * @experimental exposed as `webpack.markdown.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`
 * @extends {SourceProcessor<MarkdownPath, Node, string | number, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownParts, TState, MarkdownVisitorMap<TState>>}
 */
class MarkdownSourceProcessor extends SourceProcessor {
	constructor() {
		super(
			parser().grammar,
			undefined,
			() => printer().printer,
			parser().A,
			require("./syntax-core").visitedTree,
			require("./syntax-core").openRun
		);
	}
}

module.exports = {
	/**
	 * @returns {SyntaxParser} the parser: what reads a source into nodes
	 * @experimental exposed as `webpack.markdown.syntax.parser`; unstable API
	 */
	get parser() {
		return parser();
	},
	/**
	 * @returns {SyntaxPrinter} the printer: what writes nodes back out
	 * @experimental exposed as `webpack.markdown.syntax.printer`; unstable API
	 */
	get printer() {
		return printer();
	},
	SourceProcessor: MarkdownSourceProcessor
};
