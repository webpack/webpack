/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { CssEnvironment, CssTransformOptions } from "../css/syntax-parser.js" */
/** @import { OptimizationMinimizeXml } from "../../declarations/WebpackOptions.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { AsyncEmbeddedSourceRenderer, EmbeddedSourceResult } from "./html-minify.js" */
/** @import { DeferredEmbeddedSource } from "../util/dataURL.js" */
/** @import lib from "../index.js" */

/**
 * A `minify` function for `minimizer-webpack-plugin`: prints one `.svg` or `.xml`
 * asset minified, reading it as XML 1.0 and minifying each SVG or XHTML stylesheet
 * it holds with the CSS minifier.
 * It preserves unsupported byte encodings and runs on the main thread because
 * the minimizer plugin's workers cannot transport bytes.
 * @template {string | Buffer} T
 * @param {{ [file: string]: T }} input a single `{ filename: code }` entry; a `Buffer` is read as UTF-8 when possible
 * @param {(RawSourceMap | undefined)=} sourceMap input source map (unused: the printer is token-coarse, so no map is produced)
 * @param {OptimizationMinimizeXml & { environment?: CssEnvironment, css?: { convertLengthUnits?: boolean, convertApproximateColors?: boolean, dropOverriddenDeclarations?: boolean, rewriteCustomProperties?: boolean, unusedSymbols?: string[], pseudoClasses?: { [name: string]: string } } & CssTransformOptions, renderEmbeddedSource?: AsyncEmbeddedSourceRenderer }=} minimizerOptions `environment` and `css` (`optimization.minimizeOptions.css`, whole) reach the CSS minifier this runs over each stylesheet; `renderEmbeddedSource`, the minimizer plugin's, is asked first for each body the document embeds, its scripts and event handlers among them
 * @returns {Promise<{ code: string | T, warnings?: (Error | string)[], errors?: (Error | string)[] }>} the minified document or the original input when it cannot be read, why it was left as written, and what the CSS minifier threw on a stylesheet it left as written and the caller's renderer reported
 */
const xmlMinify = async (input, sourceMap, minimizerOptions = {}) => {
	/** @type {typeof lib} */
	const webpack = require(/** @type {string} */ ("webpack"));

	const [[, given]] = Object.entries(input);
	const code = typeof given === "string" ? given : given.toString("utf8");
	// Read as UTF-8 here, a document in another encoding could spell markup it
	// never holds through its bytes past printable ASCII, and a reference printed
	// as its character would be written in UTF-8.
	const declaration =
		/^\uFEFF?<\?xml[\t\n\r ][^>]*?\bencoding[\t\n\r ]*=[\t\n\r ]*(["'])([^"']*)\1/.exec(
			code
		);
	if (
		declaration !== null &&
		!/^utf-?8$/i.test(declaration[2]) &&
		/[^\t\n\f\r -~]|&/.test(code)
	) {
		return {
			code: given,
			warnings: [
				"Left as written: the document declares an encoding other than UTF-8, which the XML minifier reads only as UTF-8"
			]
		};
	}
	if (
		typeof given !== "string" &&
		(code.includes("\0") ||
			(code.includes("\uFFFD") && !Buffer.from(code).equals(given)))
	) {
		return {
			code: given,
			warnings: [
				"Left as written: the document is not a UTF-8 XML document, which the XML minifier reads only as UTF-8"
			]
		};
	}
	const {
		environment,
		css = {},
		collapseWhitespace,
		sortAttributes,
		removeMetadata,
		removeEditorData,
		removeEmptyAttributes,
		removeEmptyElements,
		shortenColors,
		shortenNumbers,
		shortenPathData,
		sortSymbols,
		convertShapes,
		cleanupStructure,
		mergePaths,
		reusePaths,
		sortDefinitions,
		removeUnusedNamespaces,
		removeScripts,
		removeTitles,
		removeDescriptions,
		removeRasterImages,
		removeXlink,
		removeDimensions,
		removeViewBox,
		removeDoctype,
		cleanupIds,
		removeHiddenElements,
		removeAttributes,
		removeElements,
		inlineStyles,
		precision,
		comments,
		convertTransforms,
		applyTransforms,
		convertCurvesToArcs,
		removeOffCanvasPaths,
		removeUnknownElements,
		removeUnknownAttributes,
		removeDeprecatedAttributes,
		collapseAttributeWhitespace,
		anglePrecision,
		inlineStylePseudoClasses,
		mergeDisjointPaths,
		renderEmbeddedSource: callerRenderer
	} = minimizerOptions;
	const { askEmbeddedRenderer, collectEmbeddedDiagnostics, embeddedText } =
		webpack.util.dataURL;
	/** @type {Error[]} */
	const errors = [];
	// The same renderer and options HTML hands an inline `<style>`, so a
	// stylesheet an SVG holds agrees with the `.css` asset for the same target.
	const builtin = webpack.html.builtinEmbeddedRenderer({
		environment,
		convertLengthUnits: css.convertLengthUnits,
		convertApproximateColors: css.convertApproximateColors,
		dropOverriddenDeclarations: css.dropOverriddenDeclarations,
		rewriteCustomProperties: css.rewriteCustomProperties,
		unusedSymbols: css.unusedSymbols,
		pseudoClasses: css.pseudoClasses,
		// Picked on first CSS render, which loads the CSS parser anyway.
		get transforms() {
			return webpack.css.syntax.parser.pickTransforms(css);
		},
		// A nested SVG `data:` URL minifies with the same switches as this document.
		svg: minimizerOptions,
		reportError: (error) => {
			errors.push(error);
		}
	});
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	// The caller's renderer first, as HTML asks it, so a script or an event handler
	// reaches the JavaScript minifier; what it declines webpack's own answers.
	const renderer = async (
		/** @type {string} */ source,
		/** @type {DeferredEmbeddedSource} */ hole
	) => {
		/** @type {EmbeddedSourceResult[]} */
		const heard = [];
		const answered = embeddedText(
			await askEmbeddedRenderer(
				/** @type {AsyncEmbeddedSourceRenderer} */ (callerRenderer),
				hole,
				heard
			)
		);
		reported.push(...heard);
		if (heard.some((result) => result.errors !== undefined)) return undefined;
		return typeof answered === "string" ? answered : builtin(source, hole);
	};
	const options = {
		xml: true,
		mode: /** @type {"minify"} */ ("minify"),
		collapseWhitespace,
		shortenSvgNumbers: shortenNumbers,
		shortenSvgColors: shortenColors,
		shortenSvgPathData: shortenPathData,
		sortSvgSymbols: sortSymbols,
		convertSvgShapes: convertShapes,
		cleanupSvgStructure: cleanupStructure,
		mergeSvgPaths: mergePaths,
		reuseSvgPaths: reusePaths,
		sortSvgDefinitions: sortDefinitions,
		sortAttributes,
		removeSvgMetadata: removeMetadata,
		removeSvgEditorData: removeEditorData,
		removeEmptyAttributes,
		removeEmptyElements,
		removeUnusedSvgNamespaces: removeUnusedNamespaces,
		removeSvgScripts: removeScripts,
		removeSvgTitles: removeTitles,
		removeSvgDescriptions: removeDescriptions,
		removeSvgRasterImages: removeRasterImages,
		removeSvgXlink: removeXlink,
		removeSvgDimensions: removeDimensions,
		removeSvgViewBox: removeViewBox,
		removeXmlDoctype: removeDoctype,
		cleanupSvgIds: cleanupIds,
		removeHiddenSvgElements: removeHiddenElements,
		removeSvgAttributes: removeAttributes,
		removeSvgElements: removeElements,
		inlineSvgStyles: inlineStyles,
		svgPrecision: precision,
		convertSvgTransforms: convertTransforms,
		applySvgTransforms: applyTransforms,
		convertSvgCurvesToArcs: convertCurvesToArcs,
		removeOffCanvasSvgPaths: removeOffCanvasPaths,
		removeUnknownSvgElements: removeUnknownElements,
		removeUnknownSvgAttributes: removeUnknownAttributes,
		removeDeprecatedSvgAttributes: removeDeprecatedAttributes,
		collapseSvgAttributeWhitespace: collapseAttributeWhitespace,
		svgAnglePrecision: anglePrecision,
		inlineSvgStylePseudoClasses: inlineStylePseudoClasses,
		mergeDisjointSvgPaths: mergeDisjointPaths,
		transforms: comments === undefined ? undefined : { comments }
	};
	const result = {
		code:
			callerRenderer === undefined
				? new webpack.html.syntax.SourceProcessor()
						.use(webpack.html.syntax.compressionPlugin)
						.process(code, {
							...options,
							renderEmbeddedSource: builtin
						}).code
				: (
						await new webpack.html.syntax.SourceProcessor()
							.use(webpack.html.syntax.compressionPlugin)
							.processAsync(code, {
								...options,
								renderEmbeddedSource: renderer
							})
					).code
	};
	const diagnostics = collectEmbeddedDiagnostics(reported);
	if (errors.length !== 0) {
		diagnostics.errors = [...errors, ...(diagnostics.errors || [])];
	}
	return { ...result, ...diagnostics };
};

/**
 * @returns {boolean} whether workers can preserve the input and output bytes
 */
xmlMinify.supportsWorker = () => false;

/**
 * @returns {boolean} whether worker threads can preserve the input and output bytes
 */
xmlMinify.supportsWorkerThreads = () => false;

/**
 * @returns {boolean} whether the minifier accepts binary input
 */
xmlMinify.supportsBinary = () => true;

/**
 * The language this minifies, for a caller dispatching source with no filename.
 * @returns {string[]} the languages
 */
xmlMinify.getTypes = () => ["xml"];

/**
 * The languages this can offer a caller through `renderEmbeddedSource`: what an SVG
 * or XHTML document embeds, scripts and event handlers among them, as HTML offers.
 * @returns {string[]} the languages
 */
xmlMinify.getEmbeddedTypes = () => [
	.../** @type {typeof lib} */ (require(/** @type {string} */ ("webpack"))).util
		.dataURL.EMBEDDED_LANGUAGES
];

/**
 * @param {string} name asset filename
 * @returns {boolean} true for SVG and XML assets
 */
xmlMinify.filter = (name) => /^[^?#]*\.(?:svg|xml)(?:[?#].*)?$/i.test(name);

module.exports = xmlMinify;
