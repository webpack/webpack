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
/** @import syntaxParser, { MarkdownParts, Node, MarkdownPrinterPlugin, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownPath, MarkdownTreePlugin, MarkdownVisitorMap as GenericMarkdownVisitorMap } from "./syntax-parser.js" */
/** @import syntaxPrinter from "./syntax-printer.js" */
/** @import { SourceMap } from "../util/SourceProcessor.js" */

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
 * @extends {SourceProcessor<MarkdownPath, Node, string | number, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownParts, TState, MarkdownVisitorMap<TState>, MarkdownTreePlugin>}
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
		/** @type {MarkdownTreePlugin[] | undefined} */
		this._plugins = [];
		this._takesPrinter = true;
	}

	/**
	 * Refuses a plugin, as a copy prints the source as written: handing that back
	 * would pass for the HTML or the sanitized Markdown it was asked for.
	 * @param {string} input the source
	 * @param {MarkdownProcessOptions} opts process options
	 * @returns {{ code: string, map: SourceMap | undefined }} the output and, where asked for, its map
	 */
	_copy(input, opts) {
		if (
			(this._printer !== undefined && this._printer !== printer().printer) ||
			/** @type {MarkdownTreePlugin[]} */ (this._plugins).length > 0
		) {
			throw new Error(
				'markdown syntax: a `mode: "copy"` run keeps the source as written, so it applies no htmlPlugin or sanitizePlugin; print with "minify" or "beautify"'
			);
		}
		return super._copy(input, opts);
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
	/**
	 * Usage: `new SourceProcessor().use([sanitizePlugin, htmlPlugin]).process(markdown, { mode: "minify" }).code`.
	 * On its own it writes raw HTML and every URL as they are.
	 * @returns {MarkdownPrinterPlugin} the plugin a print applies with `use` to write HTML instead of Markdown
	 * @experimental exposed as `webpack.markdown.syntax.htmlPlugin`; unstable API
	 */
	get htmlPlugin() {
		return require("./syntax-html-plugin").htmlPlugin;
	},
	/**
	 * What a visitor inserts afterwards is the caller's own and stays as given.
	 * @returns {MarkdownTreePlugin} the plugin a print applies with `use` to turn raw HTML into text and empty a URL whose scheme is not allowed
	 * @experimental exposed as `webpack.markdown.syntax.sanitizePlugin`; unstable API
	 */
	get sanitizePlugin() {
		return require("./syntax-sanitize-plugin").sanitizePlugin;
	},
	SourceProcessor: MarkdownSourceProcessor
};
