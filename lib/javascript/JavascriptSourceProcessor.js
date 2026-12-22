/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor } = require("../util/SourceProcessor");

/** @import { JavascriptPath, JavascriptPrintContext, JavascriptProcessOptions, JavascriptVisitors, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, KeptTree, PrintOptions, VisitorMap } from "../util/SourceProcessor.js" */
/** @import { NodePrintOptions } from "./syntax-printer.js" */

/**
 * The JavaScript grammar behind the minifier's entry: a print or a kept tree
 * naming `minify` options has them read, and its source wrapped, before any parse.
 * @param {string | KeptTree} input the source, or a tree `tree: true` kept
 * @param {JavascriptVisitors} visitors compiled visitor map
 * @param {JavascriptPrintContext | undefined} writer the print context, when printing
 * @param {JavascriptProcessOptions} options process options
 * @param {JavascriptPath=} path the processor's own path, handed to the visitors
 * @returns {KeptTree | undefined} the kept tree's handle, where `tree: true` asked for one
 */
const grammar = (input, visitors, writer, options, path) => {
	const { grammar: parse } = require("./syntax").parser;

	if (
		writer === undefined &&
		(options.tree !== true || typeof input !== "string")
	) {
		return parse(input, visitors, writer, options, path);
	}

	const minify = require("./terser-option-names");

	if (!minify.readsMinifyOptions(options)) {
		return parse(input, visitors, writer, options, path);
	}
	const read = minify.readMinifyOptions(options);
	const wrapper = minify.wrapperOf(read);
	if (wrapper.prefix !== "") {
		if (typeof input === "string") input = minify.wrapSource(input, wrapper);
		if (writer !== undefined) {
			/** @type {NodePrintOptions} */
			const wrapped = {
				mapsFrom: {
					offset: wrapper.prefix.length,
					trailing: wrapper.suffix.length
				}
			};
			writer.options = { ...writer.options, ...wrapped };
		}
	}
	return parse(input, visitors, writer, read, path);
};

/**
 * The JavaScript visitor map, each path carrying the run's `state`.
 * @template [S=undefined]
 * @typedef {VisitorMap<JavascriptPath & { readonly state: S }>} JavascriptVisitorMap
 */

/**
 * The generic visitor coordinator (`util/SourceProcessor`) bound to the
 * JavaScript `grammar`, which walks the `SyntaxTree` a parse writes.
 * `process(src, { mode: "minify" })` returns `{ code, map }`, printed by the
 * same walk as `minify` prints a source it neither compresses nor mangles,
 * comments left out; without `mode` it only walks. Usage:
 *
 * ```
 * new JavascriptSourceProcessor().use({ [NodeType.CallExpression]: (path) => {} }).process(source, { sourceType: "module" });
 * ```
 * @experimental exposed as `webpack.javascript.syntax.SourceProcessor`; unstable API
 * @template [TState=undefined] what `process` hands every visitor as `path.state`, none by default
 * @extends {SourceProcessor<JavascriptPath, number, TreeValue | undefined, JavascriptProcessOptions, PrintOptions, AnyParts, TState, JavascriptVisitorMap<TState>>}
 */
class JavascriptSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
		super(
			grammar,
			undefined,
			() => require("./syntax-printer").getNodePrinter(),
			require("./syntax").parser.A
		);
	}
}

module.exports = JavascriptSourceProcessor;
