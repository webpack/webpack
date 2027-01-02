/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssEnvironment, CssTransformOptions } from "./syntax-parser.js" */

/**
 * What a renderer made of one embedded body: the minified text, and anything it
 * has to report about it. A bare string is the text alone.
 * @typedef {{ code?: string, warnings?: (Error | string)[], errors?: (Error | string)[] }} EmbeddedSourceResult
 */

/**
 * Minifies source a stylesheet embeds; may answer asynchronously.
 * @typedef {(source: string, info: { type: string, hostType: string, fragment?: string }) => Promise<string | EmbeddedSourceResult | undefined> | string | EmbeddedSourceResult | undefined} AsyncEmbeddedSourceRenderer
 */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { SourceMap } from "../util/SourceProcessor.js" */
/** @import { DeferredEmbeddedSource } from "../util/dataURL.js" */
/** @import { OptimizationMinimizeXml, OptimizationMinimizeExtractComments as MinimizeExtractComments } from "../../declarations/WebpackOptions.js" */
/** @import { PluginExtractComments as ExtractCommentsOption } from "../util/extractComments.js" */
/** @import lib from "../index.js" */
/** @import { AssetInfo } from "../Compilation.js" */

/**
 * This webpack, whatever the name `webpack` resolves to. Absent where an older
 * `minimizer-webpack-plugin` runs the minimizer from its source.
 * @returns {typeof lib} webpack
 */
const ownWebpack = () => require("..");

/**
 * A `minify` function for `minimizer-webpack-plugin` (passed as its `minify`
 * option): safely serializes one CSS asset's minimized form (collapse
 * whitespace, drop redundant separators and empty rules, shorten colors /
 * numbers / easing functions / identifier escapes, normalize string and `url()`
 * quoting, keep custom-property values verbatim unless asked otherwise), so CSS minification reuses
 * that plugin's pipeline - source maps, caching and worker-thread parallelization.
 *
 * The parser is read from the public `webpack.css.syntax` API inside the body, not
 * imported at module scope: a `minimizer-webpack-plugin` that does not read `path`
 * ships this function to its worker pool as source, where a top-level import is gone
 * and `require("webpack")` re-resolves - via the installed package, or the dev self-link.
 * @param {{ [file: string]: string | Buffer }} input a single `{ filename: code }` entry; a `Buffer` is read as UTF-8
 * @param {Partial<RawSourceMap>=} sourceMap the asset's input source map - the plugin chains it onto the map returned here, so it isn't read directly
 * @param {{ as?: "stylesheet" | "block-contents" | "embedded-stylesheet", environment?: CssEnvironment, charset?: "auto" | "always" | false, convertLengthUnits?: boolean, convertApproximateColors?: boolean, dropOverriddenDeclarations?: boolean, extractComments?: MinimizeExtractComments, mergeDistantRules?: boolean, rewriteCustomProperties?: boolean, unusedSymbols?: string[], pseudoClasses?: { [name: string]: string }, renderEmbeddedSource?: AsyncEmbeddedSourceRenderer, svg?: boolean | OptimizationMinimizeXml } & CssTransformOptions=} minimizerOptions minimizer options - `as` names what the input is: a stylesheet asset (the default, which declares `@charset` where it needs one), the declaration list of a `style=""`, or a stylesheet another document embeds, read in that document's encoding and so never declaring one; `environment` carries the target's CSS abilities (see `output.environment`), so a spelling the target cannot read is not reached for; the rest is `optimization.minimize.css` (e.g. `convertLengthUnits`, and the per-transform switches). `renderEmbeddedSource` minifies source this stylesheet embeds, and may be asynchronous: one parse serves both it and the output; `svg` minifies an SVG `data:` URL it declines as the `.svg` assets are, with `optimization.minimize.xml`'s switches when it is that object. Its `extractComments` decides which comments move into a separate file, over the plugin's
 * @param {ExtractCommentsOption=} extractComments the plugin's `extractComments`, read where `minimize.css.extractComments` is not set
 * @param {AssetInfo=} info the asset's info, whose `charset` names what the pages loading it read it in; a `charset` option wins over it
 * @returns {Promise<{ code: string, map?: SourceMap, extractedComments?: string[], warnings?: (Error | string)[], errors?: (Error | string)[] }>} the minified CSS, its input->output source map (one anchor for the whole of a `block-contents` print, which is emitted as one piece), the comments taken out of it, and what a renderer reported over what this embeds
 */
const cssMinify = async (
	input,
	sourceMap,
	minimizerOptions = {},
	extractComments = undefined,
	info = undefined
) => {
	/** @type {typeof lib} */
	const webpack =
		typeof ownWebpack === "function"
			? ownWebpack()
			: require(/** @type {string} */ ("webpack"));

	// WHY: each transform webpack declines, or asks for rather than assumes, is on
	// unconditionally in other minifiers, and each costs something measured.
	// - Dropping a declaration a later one overrides loses a fallback pair an
	//   engine that cannot read the newer spelling depends on, so it waits for
	//   `dropOverriddenDeclarations`.
	// - Merging rules a third stands between, and merging two blocks of one
	//   condition, both reorder the cascade (csso loses ~12,900 Tailwind classes
	//   to doing it without asking), so both wait for `mergeDistantRules`.
	//   Adjacent rules sharing a block do join, nothing being between them to step
	//   over - only where every selector is a shape each engine parses, since one
	//   it cannot invalidates the whole list and loses the rest with it.
	// - The two declined color conversions are `convertApproximateColors`, off
	//   until asked for: a channel landing near a `.5` boundary, where
	//   implementations round opposite ways (which is why esbuild and lightningcss
	//   emit different bytes for `hwb(194 0% 0%)`), and a Lab-family color outside
	//   the sRGB gamut, which hex clips rather than respells.

	// WHY: which longhand families merge into their shorthand is decided in
	// `tooling/generate-css-data.js`, where three kinds are excluded for good
	// rather than pending an option.
	// - A shorthand gathering a whole family (`border`, `font`, `background`,
	//   `transition`, `flex`, `columns`) resets longhands `computed` does not
	//   name - `border` clears `border-image`, `font` clears `font-size-adjust` -
	//   so the merge would drop a declaration nothing in the family wrote. The ones
	//   checked against a browser and found to reset nothing else do merge
	//   (`FAMILY_LONGHANDS`), where each value parses back into its own slot.
	// - A shorthand materially newer than its longhands (`place-items`/`-content`
	//   /`-self`) would lose both declarations, not one, on a target reading only
	//   the longhands. `output.environment` states this for `inset` alone, and
	//   `overflow` is newer only two values wide, so it merges when it collapses.
	// - A pair two shorthands both claim, which cannot be right for both. None
	//   today: `mdn-data` gave `corner-inline-start-shape` the block-start edge's
	//   corners, corrected in the generator to the pair Chromium computes.

	const { SourceProcessor, parser } = webpack.css.syntax;
	const { pickTransforms } = parser;
	const { askEmbeddedRenderer, collectEmbeddedDiagnostics, embeddedText } =
		webpack.util.dataURL;
	const [[file, given]] = Object.entries(input);
	// The plugin hands a text minifier a string; the type admits an image's bytes.
	const code = typeof given === "string" ? given : given.toString("utf8");
	// `process` parses once, and under `mode: "minify"` the same walk prints the
	// minified serialization too. Naming the input with `source` or `content` is
	// what asks for the map the plugin composes back to the original.
	const {
		as,
		environment,
		charset,
		convertLengthUnits,
		convertApproximateColors,
		dropOverriddenDeclarations,
		mergeDistantRules,
		rewriteCustomProperties,
		unusedSymbols,
		pseudoClasses,
		renderEmbeddedSource,
		svg
	} = minimizerOptions;
	// A body another document embeds arrives under that document's name and is
	// read in its encoding, so `as`, not the name, keeps its `@charset` out.
	const embedded = as === webpack.util.dataURL.EMBEDDED_STYLESHEET;
	// What the print left undone to keep its output bounded, from the last print.
	/** @type {string[]} */
	const leftUndone = [];
	// One set of options, handed to the print. `as` names the production: a
	// stylesheet, or the declaration list an HTML `style=""` holds - the printer
	// composes that list the same way it composes a rule's block.
	const printOptions = {
		mode: /** @type {"minify"} */ ("minify"),
		as: embedded ? /** @type {"stylesheet"} */ ("stylesheet") : as,
		source: file,
		content: code,
		environment,
		declareCharset: !embedded && as !== "block-contents",
		// A UTF-8 page reads it as UTF-8 untold, a UTF-16 one not even its ASCII.
		charset:
			charset !== undefined || info === undefined || !info.charset
				? charset
				: // eslint-disable-next-line unicorn/text-encoding-identifier-case
					info.charset === "utf-8"
					? false
					: info.charset.startsWith("utf-16")
						? /** @type {"always"} */ ("always")
						: "auto",
		convertLengthUnits,
		convertApproximateColors,
		dropOverriddenDeclarations,
		mergeDistantRules,
		rewriteCustomProperties,
		unusedSymbols,
		pseudoClasses,
		closeAtEnd: false,
		warning: (/** @type {string} */ message) => {
			leftUndone.push(message);
		},
		// The per-transform switches stand beside those rather than nested in
		// them, so a config names one the way it names `convertLengthUnits`;
		// `pickTransforms` is what knows which names those are.
		transforms: pickTransforms(minimizerOptions)
	};
	const extraction = webpack.util.extractComments.extractComments(
		minimizerOptions.extractComments === undefined
			? extractComments
			: minimizerOptions.extractComments,
		printOptions.transforms === undefined
			? undefined
			: printOptions.transforms.comments,
		{
			open: "/*",
			close: "*/",
			some: (comment) => /^!|@(?:license|preserve)/i.test(comment),
			// A `/*#` pragma names the source's own map, which the minified text no
			// longer matches, so it goes with the other comments.
			unstated: () => false
		}
	);
	if (extraction !== undefined) {
		printOptions.transforms = {
			...printOptions.transforms,
			comments: /** @type {(comment: string) => boolean} */ (
				extraction.comments
			)
		};
	}
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	// Webpack's own minifier for an SVG `data:` URL, the caller's declined.
	const builtin = svg
		? webpack.html.builtinEmbeddedRenderer({
				environment,
				convertLengthUnits,
				convertApproximateColors,
				dropOverriddenDeclarations,
				rewriteCustomProperties,
				pseudoClasses,
				transforms: pickTransforms(minimizerOptions),
				svg
			})
		: undefined;
	// Handed each body the print offers, with what it reported kept: `processAsync`
	// spells the `url()` around one from the answer, and prints an untapped run's
	// spelling for a body declined or thrown on.
	const renderer =
		renderEmbeddedSource === undefined && builtin === undefined
			? undefined
			: async (
					/** @type {string} */ source,
					/** @type {DeferredEmbeddedSource} */ hole
				) => {
					if (renderEmbeddedSource !== undefined) {
						const answered = embeddedText(
							await askEmbeddedRenderer(renderEmbeddedSource, hole, reported)
						);
						if (typeof answered === "string") return answered;
					}
					// Only SVG: the stylesheet's other `data:` URLs are left as written.
					return builtin !== undefined && hole.type === "svg"
						? builtin(source, hole)
						: undefined;
				};
	let result = await new SourceProcessor().processAsync(code, {
		...printOptions,
		renderEmbeddedSource: renderer
	});
	// The banner is appended to the output, so where one is, a value the input
	// ran out in is closed; with none, it stays open as the engine keeps it.
	if (
		extraction !== undefined &&
		extraction.extracted.length > 0 &&
		parser.closeAtEof(result.code) !== result.code
	) {
		// Printed again, it reports what the first print already did.
		const extracted = [...extraction.extracted];
		const reportedFirst = [...reported];
		leftUndone.length = 0;
		result = await new SourceProcessor().processAsync(code, {
			...printOptions,
			closeAtEnd: true,
			renderEmbeddedSource: renderer
		});
		extraction.extracted.splice(0, Infinity, ...extracted);
		reported.splice(0, Infinity, ...reportedFirst);
	}

	const answer =
		extraction === undefined || extraction.extracted.length === 0
			? result
			: { ...result, extractedComments: extraction.extracted };
	if (leftUndone.length !== 0) reported.push({ warnings: leftUndone });
	return reported.length === 0
		? answer
		: { ...answer, ...collectEmbeddedDiagnostics(reported) };
};

// Worker-safe (see the body's in-worker `require`), so it may run in the shared
// worker-thread pool alongside jsMinify.
cssMinify.supportsWorkerThreads = () => true;

/**
 * Bytes of input a cold worker pool pays for, read under `parallel: "auto"`.
 * Re-measure with any change to time or memory: docs/performance.md#minimizer-pool-cutoffs.
 * @param {number} workers how many workers the pool may run
 * @returns {number} the size
 */
cssMinify.getMinPoolInputSize = (workers) =>
	(workers < 5 ? 12 : 1) * 1024 * 1024;

/**
 * Where the minimizer plugin puts its `extractComments` banner: at the end, so
 * a `@charset` the print opens with stays the stylesheet's opening bytes.
 * @returns {"end"} the position
 */
cssMinify.getBannerPosition = () => /** @type {const} */ ("end");

/**
 * The language this minifies, for a caller dispatching source that carries no
 * filename - CSS a module embeds in a JavaScript string literal.
 * @returns {string[]} the languages
 */
cssMinify.getTypes = () => ["css"];

/**
 * The languages this can offer a caller through `renderEmbeddedSource` - what a
 * `url()` `data:` payload's media type may name.
 * @returns {string[]} the languages
 */
cssMinify.getEmbeddedTypes = () => [
	// A copy: the list is one module-level array, and what a caller does with what
	// it is handed is not this module's to bound. `htmlMinify` copies too.
	...ownWebpack().util.dataURL.EMBEDDED_LANGUAGES
];

// When several minify functions share one `minimizer-webpack-plugin` instance,
// each asset is dispatched only to the ones whose `filter` accepts it - this
// claims CSS, so jsMinify and this can coexist in a single plugin / worker pool.
/**
 * @param {string} name asset filename
 * @returns {boolean} true for CSS assets
 */
cssMinify.filter = (name) => /^[^?#]*\.css(?:[?#].*)?$/i.test(name);

// Where a worker loads this from; not enumerable, so that `Object.assign` does
// not hand it to a wrapper. Typed, it would read as the plugin's `{ path }`
// form, whose options go unchecked.
Object.defineProperty(/** @type {{ path?: string }} */ (cssMinify), "path", {
	value: __filename
});

module.exports = cssMinify;
