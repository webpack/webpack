/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { MarkdownParts, Node, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownPath } from "./syntax-parser.js" */
/** @import { Language } from "../util/SourceProcessor.js" */

/**
 * Markdown, as a `SourceProcessor` runs it: `new SourceProcessor(webpack.markdown.language)`.
 * Each member loads its half of the syntax on first read, so a walk that never
 * prints never loads the printer.
 * @experimental exposed as `webpack.markdown.language`; unstable API
 * @type {Language<MarkdownPath, Node, string | number, MarkdownProcessOptions, MarkdownPrintOptions, MarkdownParts, typeof import("./syntax-parser").NodeType>}
 */
module.exports = {
	name: "markdown",
	get NodeType() {
		return require("./syntax").parser.NodeType;
	},
	get parser() {
		return require("./syntax").parser.grammar;
	},
	get printer() {
		return require("./syntax").printer.printer;
	},
	get path() {
		return require("./syntax").parser.A;
	}
};
