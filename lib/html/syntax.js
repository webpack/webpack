/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

const { SourceProcessor } = require("../util/SourceProcessor");

/** @typedef {typeof syntaxParser} SyntaxParser */
/** @typedef {typeof syntaxPrinter} SyntaxPrinter */
/**
 * @template [S=undefined]
 * @typedef {GenericHtmlVisitorMap<S>} HtmlVisitorMap
 */
/** @import syntaxParser, { HtmlParts, HtmlNodeRef, HtmlPath, HtmlVisitorMap as GenericHtmlVisitorMap } from "./syntax-parser.js" */
/** @import syntaxPrinter, { HtmlProcessOptions, HtmlPrintOptions } from "./syntax-printer.js" */

/** @type {SyntaxParser | undefined} */
let _parser;
/** @type {SyntaxPrinter | undefined} */
let _printer;

// HTML's two halves, as `javascript` names theirs. Both are reached through
// a getter and remembered after the first read, so parsing never loads the
// printer and printing never loads the parser.
/**
 * @returns {SyntaxParser} the parser half
 */
const parser = () => _parser || (_parser = require("./syntax-parser"));
/**
 * @returns {SyntaxPrinter} the printer half
 */
const printer = () => _printer || (_printer = require("./syntax-printer"));

/**
 * The generic visitor coordinator (`util/SourceProcessor`) bound to the HTML
 * `grammar`. Usage:
 *
 * ```
 * new HtmlSourceProcessor().use({ [NodeType.Element]: (path) => {}, [NodeType.Comment]: { enter, exit } }).process(source, { skip });
 * ```
 * @experimental exposed as `webpack.html.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions, HtmlParts, TState, HtmlVisitorMap<TState>>}
 */
class HtmlSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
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
	 * @returns {typeof import("./syntax-core").documentEncoding} conversions between page bytes and text
	 * @experimental exposed as `webpack.html.syntax.documentEncoding`; unstable API
	 */
	get documentEncoding() {
		return require("./syntax-core").documentEncoding;
	},
	/**
	 * @returns {SyntaxParser} the parser: what reads a source into nodes
	 * @experimental exposed as `webpack.html.syntax.parser`; unstable API
	 */
	get parser() {
		return parser();
	},
	/**
	 * @returns {SyntaxPrinter} the printer: what writes nodes back out
	 * @experimental exposed as `webpack.html.syntax.printer`; unstable API
	 */
	get printer() {
		return printer();
	},
	/**
	 * @returns {HtmlVisitorMap} the visitors a minifying print applies with `use` to compress the tree
	 * @experimental exposed as `webpack.html.syntax.compressionPlugin`; unstable API
	 */
	get compressionPlugin() {
		return require("./syntax-compression-plugin").compressionPlugin;
	},
	SourceProcessor: HtmlSourceProcessor
};
