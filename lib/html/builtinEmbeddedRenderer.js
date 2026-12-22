/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { SourceProcessor: CssSourceProcessor } = require("../css/syntax");
const {
	CSS_TYPE,
	HTML_TYPE,
	JAVASCRIPT_TYPE
} = require("../module/ModuleSourceTypeConstants");
const { EMBEDDED_STYLESHEET, JSON_TYPE, SVG_TYPE } = require("../util/dataURL");
const memoize = require("../util/memoize");
const htmlSyntax = require("./syntax");

const getStripJsonWhitespace = memoize(() =>
	require("../json/stripJsonWhitespace")
);
const getFormatJson = memoize(() => require("../json/formatJson"));
// `#svgView(...)`, `#xywh=...`: a view of the document, not an element of it
const VIEW_FRAGMENT_REGEXP = /^#(?:svgView\(|xywh=)/;
const getJavascriptSourceProcessor = memoize(() =>
	require("../javascript/JavascriptSourceProcessor")
);

/** @import { CssPrintOptions, CssProcessOptions } from "../css/syntax-parser.js" */
/** @import { EmbeddedSourceRenderer } from "./syntax-parser.js" */
/** @import { OptimizationMinimizeXml } from "../../declarations/WebpackOptions.js" */

/**
 * What this minifies inline CSS with: the CSS minifier's own options, so an
 * inline declaration is held to the rules a `.css` asset is.
 * @typedef {Pick<CssProcessOptions, "environment" | "convertLengthUnits" | "convertApproximateColors" | "dropOverriddenDeclarations" | "rewriteCustomProperties" | "transforms" | "unusedSymbols" | "pseudoClasses"> & BuiltinSvgOptions} BuiltinEmbeddedRendererOptions
 */

/**
 * @typedef {object} BuiltinSvgOptions
 * @property {(boolean | OptimizationMinimizeXml)=} svg minify an SVG `data:` URL as the `.svg` assets are, with their `optimization.minimize.xml` switches when given, wherever that is shorter (default false)
 * @property {((error: Error) => void)=} reportError called with what a language processor throws on a body, which is then left as written
 */

/**
 * The renderer webpack ships for what a document embeds: CSS and JSON in both
 * print modes, JavaScript in beautify mode and, with `svg`, the XML minifier
 * for an SVG `data:` URL in minify mode, declining every other language. A
 * caller passes it where it has no renderer of its own, or behind one for the
 * languages that one declines - the HTML printer minifies none of this itself.
 * @param {BuiltinEmbeddedRendererOptions=} options the CSS minifier's options, so an inline declaration is minified as the `.css` assets are, and `svg`, whether an SVG `data:` URL is minified as the `.svg` assets are
 * @returns {EmbeddedSourceRenderer} the renderer
 */
const builtinEmbeddedRenderer = (options = {}) => {
	const { svg, reportError } = options;
	const xml = typeof svg === "object" ? svg : {};
	// Built on first CSS render, so reading `options` (a lazy `transforms`
	// included) waits until the CSS minifier loads.
	/** @typedef {CssPrintOptions & { mode: "minify", as?: CssProcessOptions["as"] }} SheetOptions */
	/** @type {SheetOptions | undefined} */
	let sheet;
	/** @type {SheetOptions | undefined} */
	let block;
	/** @type {SheetOptions | undefined} */
	let embedded;
	// A `style=""` repeats across a document far more often than it varies.
	/** @type {Map<string, Map<string, string>>} */
	const blocks = new Map();
	/** @type {EmbeddedSourceRenderer} */
	const render = (source, info) => {
		const beautify = info.mode === "beautify";
		if (info.type === JSON_TYPE) {
			return beautify
				? getFormatJson()(source, info)
				: getStripJsonWhitespace()(source);
		}
		if (info.type === JAVASCRIPT_TYPE && beautify) {
			if (
				info.as !== "script" &&
				info.as !== "module" &&
				info.as !== "event-handler"
			) {
				return undefined;
			}
			try {
				const Processor = getJavascriptSourceProcessor();
				return new Processor().process(source, {
					mode: "beautify",
					sourceType: info.as,
					format: {
						comments: "all",
						preserveAnnotations: true,
						ecma: 2017,
						quoteStyle: info.as === "event-handler" ? 1 : 0
					},
					printWidth: info.printWidth,
					tabWidth: info.tabWidth,
					initialIndent: info.initialIndent
				}).code;
			} catch (err) {
				if (reportError !== undefined) reportError(/** @type {Error} */ (err));
				return undefined;
			}
		}
		// Only a whole `.svg` document: an inline `<svg>` subtree is HTML's to print.
		if (info.type === SVG_TYPE) {
			return !beautify && svg && info.as === undefined
				? renderSvg(source, info.fragment)
				: undefined;
		}
		if (info.type !== CSS_TYPE) return undefined;
		const isBlock = info.as === "block-contents";
		const cacheKey = beautify
			? `beautify:${info.printWidth === undefined ? 80 : info.printWidth}:${info.tabWidth === undefined ? 2 : info.tabWidth}:${info.initialIndent || 0}`
			: "minify";
		let cache = blocks.get(cacheKey);
		if (isBlock) {
			const memoized = cache === undefined ? undefined : cache.get(source);
			if (memoized !== undefined) return memoized;
		}
		let code;
		try {
			if (!beautify && sheet === undefined) {
				const { svg: _svg, reportError: _reportError, ...cssOptions } = options;
				sheet = {
					mode: /** @type {"minify"} */ ("minify"),
					...cssOptions,
					// A stylesheet's own `url(data:image/svg+xml,...)`, which `renderSvg` answers.
					renderEmbeddedSource: svg
						? /** @type {EmbeddedSourceRenderer} */ (
								(source, info) =>
									info.type === SVG_TYPE
										? renderSvg(source, info.fragment)
										: undefined
							)
						: undefined
				};
				block = { ...sheet, as: "block-contents" };
				embedded = { ...sheet, declareCharset: false };
			}
			code = new CssSourceProcessor().process(
				source,
				beautify
					? {
							mode: "beautify",
							as: isBlock ? "block-contents" : undefined,
							declareCharset:
								info.as === EMBEDDED_STYLESHEET ? false : undefined,
							printWidth: info.printWidth,
							tabWidth: info.tabWidth,
							initialIndent: info.initialIndent
						}
					: /** @type {SheetOptions} */ (
							isBlock
								? block
								: info.as === EMBEDDED_STYLESHEET
									? embedded
									: sheet
						)
			).code;
		} catch (err) {
			// Text the minifier cannot read is left as written, by declining.
			if (reportError !== undefined) reportError(/** @type {Error} */ (err));
			return undefined;
		}
		// A decoded URL must not close the HTML stylesheet containing it.
		if (
			!isBlock &&
			info.hostType === HTML_TYPE &&
			/<\/style[\t\n\f\r />]/i.test(code)
		) {
			return undefined;
		}
		if (isBlock) {
			if (cache === undefined) {
				cache = new Map();
				blocks.set(cacheKey, cache);
			}
			cache.set(source, code);
		}
		return code;
	};
	/**
	 * Minify an SVG document as the `.svg` assets are.
	 * @param {string} source an SVG document a `data:` URL holds
	 * @param {string=} fragment the URL's `#...`, whose element keeps its id
	 * @returns {string | undefined} it minified, or undefined where that is no shorter or it is not XML
	 */
	const renderSvg = (source, fragment) => {
		let code;
		try {
			// `'` around an attribute, since the URL usually sits in `"` quotes.
			code = new htmlSyntax.SourceProcessor()
				.use(htmlSyntax.compressionPlugin)
				.process(source, {
					xml: true,
					mode: "minify",
					xmlQuote: "'",
					collapseWhitespace: xml.collapseWhitespace,
					sortAttributes: xml.sortAttributes,
					removeSvgMetadata: xml.removeMetadata,
					removeSvgEditorData: xml.removeEditorData,
					removeEmptyAttributes: xml.removeEmptyAttributes,
					removeEmptyElements: xml.removeEmptyElements,
					removeUnusedSvgNamespaces: xml.removeUnusedNamespaces,
					shortenSvgColors: xml.shortenColors,
					shortenSvgNumbers: xml.shortenNumbers,
					shortenSvgPathData: xml.shortenPathData,
					sortSvgSymbols: xml.sortSymbols,
					convertSvgShapes: xml.convertShapes,
					cleanupSvgStructure: xml.cleanupStructure,
					mergeSvgPaths: xml.mergePaths,
					reuseSvgPaths: xml.reusePaths,
					sortSvgDefinitions: xml.sortDefinitions,
					removeSvgScripts: xml.removeScripts,
					removeSvgTitles: xml.removeTitles,
					removeSvgDescriptions: xml.removeDescriptions,
					removeSvgRasterImages: xml.removeRasterImages,
					removeSvgXlink: xml.removeXlink,
					removeSvgDimensions: xml.removeDimensions,
					removeSvgViewBox: xml.removeViewBox,
					removeXmlDoctype: xml.removeDoctype,
					// A fragment naming an element, not `svgView(...)` or `xywh=...`,
					// is a reference this document cannot see.
					cleanupSvgIds:
						xml.cleanupIds &&
						(fragment === undefined || VIEW_FRAGMENT_REGEXP.test(fragment)),
					removeHiddenSvgElements: xml.removeHiddenElements,
					removeSvgAttributes: xml.removeAttributes,
					removeSvgElements: xml.removeElements,
					inlineSvgStyles: xml.inlineStyles,
					svgPrecision: xml.precision,
					convertSvgTransforms: xml.convertTransforms,
					applySvgTransforms: xml.applyTransforms,
					convertSvgCurvesToArcs: xml.convertCurvesToArcs,
					removeOffCanvasSvgPaths: xml.removeOffCanvasPaths,
					removeUnknownSvgElements: xml.removeUnknownElements,
					removeUnknownSvgAttributes: xml.removeUnknownAttributes,
					removeDeprecatedSvgAttributes: xml.removeDeprecatedAttributes,
					collapseSvgAttributeWhitespace: xml.collapseAttributeWhitespace,
					svgAnglePrecision: xml.anglePrecision,
					inlineSvgStylePseudoClasses: xml.inlineStylePseudoClasses,
					mergeDisjointSvgPaths: xml.mergeDisjointPaths,
					transforms:
						xml.comments === undefined ? undefined : { comments: xml.comments },
					// Its styles too, though a CSS run reached it: that run nests this one.
					renderEmbeddedSource: render
				}).code;
		} catch (_err) {
			// Not well-formed.
			return undefined;
		}
		return code.length < source.length ? code : undefined;
	};
	return render;
};

module.exports.builtinEmbeddedRenderer = builtinEmbeddedRenderer;
