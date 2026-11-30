/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const SourceProcessor = require("../util/SourceProcessor");

/** @import { JavascriptPath, JavascriptProcessOptions, TreeValue } from "./syntax-parser.js" */
/** @import { AnyParts, PrintOptions, RunState, SourceMap, SourceMapOptions, VisitorMap } from "../util/SourceProcessor.js" */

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
	 * @overload
	 * @param {string} input the source
	 * @param {JavascriptProcessOptions & RunState<TState> & { mode: PrintOptions["mode"] } & SourceMapOptions} options process options, naming the input so a map is built
	 * @returns {{ code: string, map: SourceMap }} the output and its map
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {JavascriptProcessOptions & RunState<TState> & { mode: PrintOptions["mode"] }} options process options, asking for output but no map
	 * @returns {{ code: string, map: undefined }} the output alone
	 */
	/**
	 * @overload
	 * @param {string} input the source
	 * @param {(JavascriptProcessOptions & RunState<TState>)=} options process options, asking for no output
	 * @returns {undefined} nothing - the walk alone
	 */
	/**
	 * @param {string} input source text
	 * @param {(JavascriptProcessOptions & RunState<TState> & { mode?: PrintOptions["mode"] } & Partial<SourceMapOptions>)=} options process options
	 * @returns {{ code: string, map: SourceMap | undefined } | undefined} `{ code, map }` when printing, else `undefined`
	 */
	process(input, options) {
		if (options === undefined || options.mode === undefined) {
			return super.process(input, options);
		}
		const printing =
			/** @type {JavascriptProcessOptions & RunState<TState> & { mode: PrintOptions["mode"] } & Partial<SourceMapOptions>} */ (
				options
			);
		const result = super.process(input, printing);
		// `processDeferred` builds the output later, once, with no pass after.
		if (result === undefined) return result;
		const { compress } = printing;
		const passes =
			printing.mode === "minify" &&
			typeof compress === "object" &&
			compress !== null
				? compress.passes || 1
				: 1;
		let { code } = result;
		/** @type {SourceMap | undefined} */
		let map = result.map;
		for (let pass = 1; pass < passes; pass++) {
			const next = /** @type {{ code: string, map: SourceMap | undefined }} */ (
				super.process(
					code,
					map === undefined ? printing : { ...printing, content: code }
				)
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
						/** @type {string} */ (printing.source),
						/** @type {SourceMap} */ (next.map),
						code,
						map,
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
