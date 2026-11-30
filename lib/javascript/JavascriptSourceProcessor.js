/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @import { JavascriptPath, JavascriptProcessOptions, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, PrintOptions, SourceMap, VisitorMap } from "../util/SourceProcessor.js" */

/**
 * @param {string} code printed code
 * @returns {number} its size gzipped, as what is downloaded
 */
const gzippedLength = (code) =>
	require("zlib").gzipSync(code, { level: 9 }).length;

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
 * @extends {SourceProcessor<JavascriptPath, number, TreeValue | undefined, JavascriptProcessOptions, PrintOptions, AnyParts, TState, VisitorMap<JavascriptPath & { readonly state: TState }>>}
 */
class JavascriptSourceProcessor extends SourceProcessor {
	constructor() {
		// The printer is not named here but asked for on the first print, so a
		// walk that only fires visitors never loads it.
		super(
			require("./syntax").parser.grammar,
			undefined,
			() => require("./syntax-printer").getNodePrinter(),
			require("./syntax").parser.A
		);
	}

	/**
	 * terser's `compress.passes`: under `mode: "minify"` the output is printed
	 * again while that shortens it and passes are left, each map chained.
	 * @param {string} input source text
	 * @param {EXPECTED_ANY=} options process options, as `SourceProcessor#process` takes them
	 * @returns {EXPECTED_ANY} what `SourceProcessor#process` returns
	 */
	process(input, options) {
		const result = super.process(input, options);
		const compress = options === undefined ? undefined : options.compress;
		const passes =
			result === undefined ||
			options.mode !== "minify" ||
			typeof compress !== "object" ||
			compress === null
				? 1
				: Number(compress.passes) || 1;
		let { code, map } = result || { code: "", map: undefined };
		for (let pass = 1; pass < passes; pass++) {
			const next = super.process(
				code,
				map === undefined ? options : { ...options, content: code }
			);
			// A pass that saves nothing once gzipped ends them.
			if (
				next.code.length >= code.length ||
				gzippedLength(next.code) >= gzippedLength(code)
			) {
				break;
			}
			if (map !== undefined) {
				const { SourceMapSource } = require("webpack-sources");

				map = /** @type {SourceMap} */ (
					new SourceMapSource(
						next.code,
						options.source,
						/** @type {EXPECTED_ANY} */ (next.map),
						code,
						/** @type {EXPECTED_ANY} */ (map),
						true
					).map()
				);
			}
			code = next.code;
		}
		return passes === 1 ? result : { code, map };
	}
}

module.exports = JavascriptSourceProcessor;
