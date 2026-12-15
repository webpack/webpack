/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Raj Aryan (based on SWC parser by Alexander Akait)
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @typedef {typeof syntaxParser} SyntaxParser */
/** @typedef {typeof syntaxPrinter} SyntaxPrinter */
/** @typedef {import("../util/SourceProcessor").SyntaxApi<SyntaxParser, SyntaxPrinter>} HtmlSyntaxApi */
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
 * new HtmlSourceProcessor().use({ [NodeType.Element]: (path) => {}, [NodeType.Comment]: { enter, exit } }).processSync(source, { skip });
 * ```
 * @experimental exposed as `webpack.html.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions, HtmlParts, TState, HtmlVisitorMap<TState>, HtmlSyntaxApi>}
 */
class HtmlSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
		super({
			parser: parser().grammar,
			printer: () => printer().printer,
			path: parser().A,
			api: module.exports
		});
	}
}

module.exports = {
	/**
	 * @returns {SyntaxParser} the parser: what reads a source into nodes
	 * @experimental exposed as `webpack.html.syntax.parser`; unstable API
	 */
	get parser() {
		return parser();
	},
	/**
	 * @returns {string} webpack's version, which a plugin function reads off its `api`
	 * @experimental exposed as `webpack.html.syntax.version`; unstable API
	 */
	get version() {
		return require("../../package.json").version;
	},
	/**
	 * @returns {SyntaxPrinter} the printer: what writes nodes back out
	 * @experimental exposed as `webpack.html.syntax.printer`; unstable API
	 */
	get printer() {
		return printer();
	},
	SourceProcessor: HtmlSourceProcessor
};
