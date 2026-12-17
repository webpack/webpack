/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssParts, Node, CssProcessOptions, CssPrintOptions, CssPath } from "./syntax-parser.js" */
/** @import { Language } from "../util/SourceProcessor.js" */

/**
 * CSS, as a `SourceProcessor` runs it: `new SourceProcessor(webpack.css.language)`.
 * Each member loads its half of the syntax on first read, so a walk that never
 * prints never loads the printer.
 * @experimental exposed as `webpack.css.language`; unstable API
 * @type {Language<CssPath, Node, string | number, CssProcessOptions, CssPrintOptions, CssParts, typeof import("./syntax-parser").NodeType>}
 */
module.exports = {
	name: "css",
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
