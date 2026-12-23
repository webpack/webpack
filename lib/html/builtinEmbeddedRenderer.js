/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const cssSyntax = require("../css/syntax");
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
const NON_ASCII_REGEXP = /[^\0-\u007F]/;
// `#svgView(...)`, `#xywh=...`: a view of the document, not an element of it
const VIEW_FRAGMENT_REGEXP = /^#(?:svgView\(|xywh=)/;
const getJavascriptSyntax = memoize(() => require("../javascript/syntax"));

/** @import { CssPrintOptions, CssProcessOptions, CssTransformOptions } from "../css/syntax-parser.js" */
/** @import { MinifyOptions } from "../javascript/syntax-printer.js" */
/** @import { EmbeddedSourceRenderer } from "./syntax-parser.js" */
/** @import { OptimizationMinimizeXml } from "../../declarations/WebpackOptions.js" */

/** @typedef {Pick<CssProcessOptions, "convertLengthUnits" | "convertApproximateColors" | "dropOverriddenDeclarations" | "rewriteCustomProperties" | "unusedSymbols" | "pseudoClasses">} InlineCssOptions */

/**
 * Options shared by the HTML and XML minifiers.
 * @typedef {object} EmbeddedLanguageOptions
 * @property {CssProcessOptions["environment"]=} environment target browsers for inline CSS
 * @property {InlineCssOptions & CssTransformOptions=} css options for stylesheets and style attributes
 * @property {(false | MinifyOptions)=} javascript options for classic and module script tags. An object enables minification. Beautify reads only the format settings.
 */

/**
 * Direct callers may also pass CSS processor options at the top level.
 * @typedef {EmbeddedLanguageOptions & InlineCssOptions & Pick<CssProcessOptions, "transforms"> & BuiltinSvgOptions} BuiltinEmbeddedRendererOptions
 */

/**
 * @typedef {object} BuiltinSvgOptions
 * @property {(boolean | OptimizationMinimizeXml)=} svg minify an SVG `data:` URL with the XML asset options when shorter
 * @property {((error: Error) => void)=} reportError called when a language processor throws, leaving the body as written
 */

/**
 * Translate XML asset options once for both standalone files and SVG data URLs.
 * @param {OptimizationMinimizeXml} xml XML minimizer options
 * @returns {import("./syntax-printer").HtmlProcessOptions & { mode: "minify" }} processor options
 */
const getXmlPrintOptions = (xml) => ({
	xml: true,
	mode: "minify",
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
	cleanupSvgIds: xml.cleanupIds,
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
		xml.comments === undefined ? undefined : { comments: xml.comments }
});

/**
 * Normalize CSS only when a document actually contains a style.
 * @param {BuiltinEmbeddedRendererOptions} options renderer options
 * @returns {CssPrintOptions} stylesheet settings
 */
const getCssPrintOptions = (options) => {
	const { css, environment } = options;
	const settings = css || options;
	return {
		environment,
		convertLengthUnits: settings.convertLengthUnits,
		convertApproximateColors: settings.convertApproximateColors,
		dropOverriddenDeclarations: settings.dropOverriddenDeclarations,
		rewriteCustomProperties: settings.rewriteCustomProperties,
		unusedSymbols: settings.unusedSymbols,
		pseudoClasses: settings.pseudoClasses,
		transforms: css ? cssSyntax.parser.pickTransforms(css) : options.transforms
	};
};

/**
 * An escape in an ASCII script stays one unless the options say otherwise: the
 * document may be in an encoding without its character.
 * @param {string} source a script
 * @param {boolean | MinifyOptions | undefined} javascript its options
 * @returns {MinifyOptions["format"]} the format to print it in
 */
const getScriptFormat = (source, javascript) => {
	const format =
		(typeof javascript === "object" &&
			(javascript.format || javascript.output)) ||
		{};
	return format.asciiOnly === undefined &&
		format.ascii_only === undefined &&
		!NON_ASCII_REGEXP.test(source)
		? { ...format, asciiOnly: true }
		: format;
};

/**
 * The renderer webpack ships for what a document embeds: CSS and JSON in both
 * print modes, JavaScript in beautify mode or with `javascript`, and the XML minifier
 * for an SVG `data:` URL in minify mode with `svg`. A
 * caller passes it where it has no renderer of its own, or behind one for the
 * languages that one declines - the HTML printer minifies none of this itself.
 * @param {BuiltinEmbeddedRendererOptions=} options CSS settings and optional JavaScript and SVG minification
 * @returns {EmbeddedSourceRenderer} the renderer
 */
const builtinEmbeddedRenderer = (options = {}) => {
	const { javascript, svg, reportError } = options;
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
		if (info.type === JAVASCRIPT_TYPE && (beautify || javascript)) {
			if (
				info.as !== "script" &&
				info.as !== "module" &&
				!(beautify && info.as === "event-handler")
			) {
				return undefined;
			}
			// Inline chunks replace their placeholders after HTML minification.
			if (!beautify && source.includes("__WEBPACK_HTML_INLINE__")) {
				return undefined;
			}
			try {
				const syntax = getJavascriptSyntax();
				const processor = new syntax.SourceProcessor();
				// The element determines the grammar even when the caller also
				// uses these options for standalone JavaScript modules.
				if (!beautify) {
					const printed = { compress: true, mangle: true, ...javascript };
					if (printed.compress !== false) {
						processor.use(syntax.compressionPlugin);
					}
					if (printed.mangle !== false) processor.use(syntax.manglePlugin);
					return processor.process(source, {
						...printed,
						format: getScriptFormat(source, javascript),
						output: undefined,
						mode: "minify",
						sourceType: info.as
					}).code;
				}
				const format =
					javascript && info.as !== "event-handler"
						? javascript.format || javascript.output
						: undefined;
				return processor.process(source, {
					mode: "beautify",
					sourceType: info.as,
					format: {
						comments: "all",
						preserveAnnotations:
							!format || format.preserve_annotations !== false,
						ecma: 2017,
						...(info.as === "event-handler" ? { quoteStyle: 1 } : format)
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
				sheet = {
					mode: "minify",
					...getCssPrintOptions(options),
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
			code = new cssSyntax.SourceProcessor().process(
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
					...getXmlPrintOptions(xml),
					xmlQuote: "'",
					// A fragment naming an element, not `svgView(...)` or `xywh=...`,
					// is a reference this document cannot see.
					cleanupSvgIds:
						xml.cleanupIds &&
						(fragment === undefined || VIEW_FRAGMENT_REGEXP.test(fragment)),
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
module.exports.getXmlPrintOptions = getXmlPrintOptions;
