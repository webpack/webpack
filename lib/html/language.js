/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { HtmlParts, HtmlNodeRef, HtmlPath } from "./syntax-parser.js" */
/** @import { HtmlProcessOptions, HtmlPrintOptions } from "./syntax-printer.js" */
/** @import { Language } from "../util/SourceProcessor.js" */

/**
 * HTML, as a `SourceProcessor` runs it: `new SourceProcessor(webpack.html.language)`.
 * Each member loads its half of the syntax on first read, so a walk that never
 * prints never loads the printer.
 * @experimental exposed as `webpack.html.language`; unstable API
 * @type {Language<HtmlPath, HtmlNodeRef, string, HtmlProcessOptions, HtmlPrintOptions, HtmlParts, typeof import("./syntax-parser").NodeType>}
 */
module.exports = {
	name: "html",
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
