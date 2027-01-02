/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { HtmlPrintOptions, HtmlTransformOptions } from "../html/syntax-printer.js" */
/** @import { EmbeddedLanguageOptions } from "./builtinEmbeddedRenderer.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { OptimizationMinimizeXml, OptimizationMinimizeExtractComments as MinimizeExtractComments } from "../../declarations/WebpackOptions.js" */
/** @import { AsyncEmbeddedSourceRenderer } from "./minifyDocument.js" */
/** @import { PluginExtractComments as ExtractCommentsOption } from "../util/extractComments.js" */
/** @import { AssetInfo } from "../Compilation.js" */
/** @import lib from "../index.js" */

/**
 * @typedef {EmbeddedLanguageOptions & { renderEmbeddedSource?: AsyncEmbeddedSourceRenderer }} DocumentMinifyOptions
 */

/**
 * @typedef {object} HtmlMinifierSettings
 * @property {string=} as `document`, `srcdoc` or the name of a fragment's context element
 * @property {boolean=} minifyConditionalComments minify the contents of hidden conditional comments
 * @property {MinimizeExtractComments=} extractComments which comments to extract
 * @property {(boolean | OptimizationMinimizeXml)=} svg options for inline SVG and SVG data URLs
 */

/** @typedef {Omit<HtmlPrintOptions, "renderEmbeddedSource" | "deferEmbeddedSource"> & HtmlTransformOptions & HtmlMinifierSettings & DocumentMinifyOptions} HtmlMinifyOptions */

/**
 * This webpack, whatever the name `webpack` resolves to. Absent where an older
 * `minimizer-webpack-plugin` runs the minimizer from its source.
 * @returns {typeof lib} webpack
 */
const ownWebpack = () => require("..");

/**
 * Minify one HTML asset. The plugin sends this function to workers as source,
 * so its runtime dependencies must be reachable through the webpack package.
 * @param {{ [file: string]: string | Buffer }} input one HTML asset
 * @param {(RawSourceMap | undefined)=} sourceMap unused input map
 * @param {HtmlMinifyOptions=} minimizerOptions HTML transforms and embedded language settings
 * @param {ExtractCommentsOption=} extractComments the plugin's `extractComments`, read where `minimize.html.extractComments` is not set
 * @param {AssetInfo=} info the asset's info, whose `fragmentContext` names the element a page is the inner HTML of; an `as` option wins over it
 * @returns {Promise<{ code: string, extractedComments?: string[], warnings?: (Error | string)[], errors?: (Error | string)[] }>} the minified HTML, the comments taken out of it, and what a renderer reported over what it embeds
 */
const htmlMinify = async (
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

	const [[, given]] = Object.entries(input);
	// The plugin hands a text minifier a string; the type admits an image's bytes.
	const source = typeof given === "string" ? given : given.toString("utf8");
	const {
		as = info && info.fragmentContext,
		environment,
		css,
		javascript,
		svg,
		renderEmbeddedSource
	} = minimizerOptions;
	const srcdoc = as === "srcdoc";
	// A `srcdoc` document is text of the page around it, not a file of its own.
	const page = srcdoc
		? { text: source, write: (/** @type {string} */ output) => output }
		: webpack.util.pageEncoding.readPage(source);
	if (page === undefined) {
		return {
			code: source,
			warnings: [
				"Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from"
			]
		};
	}

	const transforms =
		webpack.html.syntax.parser.pickTransforms(minimizerOptions);
	// An inline `<svg>` is held to the `.svg` assets' own switches.
	const xml = typeof svg === "object" ? svg : {};
	const options = {
		mode: /** @type {"minify"} */ ("minify"),
		transforms,
		collapseWhitespace: minimizerOptions.collapseWhitespace,
		mergeStyles: minimizerOptions.mergeStyles,
		mergeScripts: minimizerOptions.mergeScripts,
		minifyConditionalComments: minimizerOptions.minifyConditionalComments,
		removeEmptyAttributes: minimizerOptions.removeEmptyAttributes,
		removeEmptyElements: minimizerOptions.removeEmptyElements,
		removeRedundantAttributes: minimizerOptions.removeRedundantAttributes,
		sortAttributes: minimizerOptions.sortAttributes,
		sortTokenLists: minimizerOptions.sortTokenLists,
		removeImpliedTags: minimizerOptions.removeImpliedTags,
		removeSvgMetadata: xml.removeMetadata,
		shortenSvgNumbers: xml.shortenNumbers,
		shortenSvgPathData: xml.shortenPathData,
		srcdoc
	};
	// Only the asset's own document gives comments up: a nested one keeps them,
	// as an inline `<style>` does, and its places are not the asset's.
	const extraction = webpack.util.extractComments.extractComments(
		minimizerOptions.extractComments === undefined
			? extractComments
			: minimizerOptions.extractComments,
		transforms && transforms.comments,
		{
			open: "<!--",
			close: "-->",
			// Every comment the HTML minifier reaches here is inert.
			some: () => false,
			unstated: () => false
		}
	);
	const result = await webpack.html.minifyDocument(
		page.text,
		{
			...options,
			// Any other `as` names the element a fragment is the inner HTML of.
			fragmentContext: srcdoc || as === "document" ? undefined : as,
			transforms:
				extraction === undefined
					? transforms
					: {
							...transforms,
							comments: /** @type {(comment: string) => boolean} */ (
								extraction.comments
							)
						}
		},
		{
			languages: { environment, css, javascript, svg },
			renderEmbeddedSource,
			nested: options,
			accepts: page.accepts
		}
	);
	return {
		...result,
		code: page.write(result.code),
		...(extraction !== undefined &&
			extraction.extracted.length > 0 && {
				extractedComments: extraction.extracted
			})
	};
};

// Worker-safe (see the body's in-worker `require`), so it may run in the shared
// worker-thread pool alongside jsMinify.
htmlMinify.supportsWorkerThreads = () => true;

/**
 * Never, read under `parallel: "auto"`: a cold worker pool costs more than it saves.
 * Re-measure with any change to time or memory: docs/performance.md#minimizer-pool-cutoffs.
 * @returns {number} the size
 */
htmlMinify.getMinPoolInputSize = () => Infinity;

/**
 * The language this minifies, for a caller dispatching source that carries no
 * filename - HTML a module embeds in a JavaScript string literal.
 * @returns {string[]} the languages
 */
htmlMinify.getTypes = () => ["html"];

/**
 * The languages this can offer a caller through `renderEmbeddedSource` - an
 * inline `<style>`, a `<script>`, every event handler attribute (as the
 * function body it is), an `<svg>` subtree and the document an
 * `<iframe srcdoc>` holds, and every `style=""` as the block's contents it is.
 * @returns {string[]} the languages
 */
htmlMinify.getEmbeddedTypes = () => [
	// A copy of the shared list, as `cssMinify` makes one. Read from there and
	// not off the parser, which the minimizer would then load - 1.9 MB - to
	// answer this for a build holding no HTML at all.
	...ownWebpack().util.dataURL.EMBEDDED_LANGUAGES
];

// Sharing one `minimizer-webpack-plugin` instance, each asset reaches only the
// minify functions whose `filter` accepts it. This claims HTML, so jsMinify and
// cssMinify coexist with it in one worker pool.
/**
 * @param {string} name asset filename
 * @returns {boolean} true for HTML assets
 */
htmlMinify.filter = (name) => /^[^?#]*\.html(?:[?#].*)?$/i.test(name);

/**
 * The comment the minimizer plugin writes its `extractComments` banner as: a
 * `/*!` line would be text in the document. A `-->` or `--!>` in the text, as
 * a filename may spell, would end the comment early, so its `--` is split.
 * @param {string} banner the banner's text
 * @returns {string} the banner as an HTML comment
 */
htmlMinify.formatBanner = (banner) =>
	`<!-- ${banner.replace(/--(?=!?>)/g, "- -")} -->`;

/**
 * Where the minimizer plugin puts its `extractComments` banner: at the end, so
 * the doctype stays first for an engine that reads anything before it oddly.
 * @returns {"end"} the position
 */
htmlMinify.getBannerPosition = () => /** @type {const} */ ("end");

// Where a worker loads this from; not enumerable, so that `Object.assign` does
// not hand it to a wrapper. Typed, it would read as the plugin's `{ path }`
// form, whose options go unchecked.
Object.defineProperty(/** @type {{ path?: string }} */ (htmlMinify), "path", {
	value: __filename
});

module.exports = htmlMinify;
