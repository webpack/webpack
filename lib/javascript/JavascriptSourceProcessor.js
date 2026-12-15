/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @import { JavascriptPath, JavascriptProcessOptions, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, PrintOptions, SyntaxApi, VisitorMap } from "../util/SourceProcessor.js" */
/** @typedef {SyntaxApi<typeof import("./syntax-parser"), typeof import("./syntax-printer")>} JavascriptSyntaxApi */

/**
 * The generic visitor coordinator (`util/SourceProcessor`) bound to the
 * JavaScript `grammar`, which walks the `SyntaxTree` a parse writes.
 * `process(src, { mode: "minify" })` returns `{ code, map }`, printed by the
 * same walk as `minify` prints a source it neither compresses nor mangles,
 * comments left out; without `mode` it only walks. Usage:
 *
 * ```
 * new JavascriptSourceProcessor().use({ [NodeType.CallExpression]: (path) => {} }).processSync(source, { sourceType: "module" });
 * ```
 * @experimental exposed as `webpack.javascript.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<JavascriptPath, number, TreeValue | undefined, JavascriptProcessOptions, PrintOptions, AnyParts, TState, VisitorMap<JavascriptPath & { readonly state: TState }>, JavascriptSyntaxApi>}
 */
class JavascriptSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
		super({
			parser: require("./syntax").parser.grammar,
			printer: () => require("./syntax-printer").getNodePrinter(),
			path: require("./syntax").parser.A,
			api: require("./syntax")
		});
	}
}

module.exports = JavascriptSourceProcessor;
