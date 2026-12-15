/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @typedef {typeof syntaxParser} SyntaxParser */
/** @typedef {typeof syntaxPrinter} SyntaxPrinter */
/** @typedef {import("../util/SourceProcessor").SyntaxApi<SyntaxParser, SyntaxPrinter>} MarkdownSyntaxApi */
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
 * @extends {SourceProcessor<MarkdownPath, Node, string | number, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownParts, TState, MarkdownVisitorMap<TState>, MarkdownSyntaxApi>}
 */
class MarkdownSourceProcessor extends SourceProcessor {
	constructor() {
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
	 * @experimental exposed as `webpack.markdown.syntax.parser`; unstable API
	 */
	get parser() {
		return parser();
	},
	/**
	 * @returns {string} webpack's version, which a plugin function reads off its `api`
	 * @experimental exposed as `webpack.markdown.syntax.version`; unstable API
	 */
	get version() {
		return require("../../package.json").version;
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
