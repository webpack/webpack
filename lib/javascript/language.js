/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { JavascriptPath, JavascriptProcessOptions, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, Language, PrintOptions } from "../util/SourceProcessor.js" */

/**
 * JavaScript, as a `SourceProcessor` runs it: `new SourceProcessor(webpack.javascript.language)`.
 * Each member loads its half of the syntax on first read, so a walk that never
 * prints never loads the printer.
 * @experimental exposed as `webpack.javascript.language`; unstable API
 * @type {Language<JavascriptPath, number, TreeValue | undefined, JavascriptProcessOptions, PrintOptions, AnyParts, typeof import("./syntax-parser").NodeType>}
 */
module.exports = {
	name: "javascript",
	get NodeType() {
		return require("./syntax").parser.NodeType;
	},
	get parser() {
		return require("./syntax").parser.grammar;
	},
	get printer() {
		return require("./syntax").printer.getNodePrinter();
	},
	get path() {
		return require("./syntax").parser.A;
	}
};
