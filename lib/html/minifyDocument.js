/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { CSS_TYPE, HTML_TYPE } = require("../module/ModuleSourceTypeConstants");
const {
	CONDITIONAL_COMMENT,
	EMBEDDED_STYLESHEET,
	askEmbeddedRenderer,
	collectEmbeddedDiagnostics,
	embeddedText
} = require("../util/dataURL");
const { builtinEmbeddedRenderer } = require("./builtinEmbeddedRenderer");
const { SourceProcessor, compressionPlugin } = require("./syntax");

/** @import { DeferredEmbeddedSource, EmbeddedPrintInfo, EmbeddedSourceResult } from "../util/dataURL.js" */
/** @import { BuiltinEmbeddedRendererOptions } from "./builtinEmbeddedRenderer.js" */
/** @import { HtmlProcessOptions } from "./syntax-printer.js" */

/** @typedef {(source: string, info: EmbeddedPrintInfo) => Promise<string | EmbeddedSourceResult | undefined> | string | EmbeddedSourceResult | undefined} AsyncEmbeddedSourceRenderer */
/** @typedef {Omit<HtmlProcessOptions, "renderEmbeddedSource" | "deferEmbeddedSource" | "mode"> & { mode: "minify" }} DocumentPrintOptions */

/**
 * How to minify what a document embeds.
 * @typedef {object} EmbeddedSettings
 * @property {BuiltinEmbeddedRendererOptions} languages options for webpack's own minifiers
 * @property {AsyncEmbeddedSourceRenderer=} renderEmbeddedSource the caller's renderer, asked before webpack's own
 * @property {DocumentPrintOptions=} nested print options for the HTML documents it embeds, which are left as written without them
 * @property {((answer: string, source: string) => boolean)=} accepts whether the document can hold a minified body
 */

// What may hold an HTML document: a `srcdoc`, a `data:` URL, SVG's included, or
// a conditional comment.
const NESTED_DOCUMENT_REGEXP = /srcdoc|data:[^,]*(?:html|svg)|<!--\[if\s/i;

/**
 * Minify one HTML, XML or SVG document together with everything it embeds.
 * @experimental exposed as `webpack.html.minifyDocument`; unstable API
 * @param {string} document the document
 * @param {DocumentPrintOptions} options its print options
 * @param {EmbeddedSettings} embedded how to minify what it embeds
 * @returns {Promise<{ code: string, warnings?: (Error | string)[], errors?: (Error | string)[] }>} the minified document and what the renderers reported
 */
const minifyDocument = async (document, options, embedded) => {
	const { languages, renderEmbeddedSource, nested, accepts } = embedded;
	// Nested documents report here too.
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	const builtin = builtinEmbeddedRenderer({
		...languages,
		reportError: (error) => reported.push({ errors: [error] })
	});

	/**
	 * @param {string} source an embedded body
	 * @param {EmbeddedPrintInfo} info where it is embedded
	 * @returns {string | undefined} webpack's own answer, or undefined to leave it as written
	 */
	const renderBuiltin = (source, info) => {
		const answer = builtin(source, info);
		return answer === undefined ||
			accepts === undefined ||
			accepts(answer, source)
			? answer
			: undefined;
	};

	/**
	 * @param {string} source a document
	 * @param {DocumentPrintOptions} printOptions its print options
	 * @returns {Promise<string>} it minified
	 */
	const minify = async (source, printOptions) => {
		// Waiting costs a second print where an answer changes what the first
		// chose, so it is only for the caller's renderer and nested documents.
		const waitForRenderer =
			renderEmbeddedSource !== undefined ||
			(nested !== undefined && NESTED_DOCUMENT_REGEXP.test(source));
		const { code } = await new SourceProcessor()
			.use(compressionPlugin)
			.processAsync(source, {
				...printOptions,
				waitForRenderer,
				renderEmbeddedSource: waitForRenderer ? render : renderBuiltin
			});
		return code;
	};

	/**
	 * @param {string} source an HTML document this one embeds
	 * @param {string | undefined} as what holds it
	 * @returns {Promise<string | undefined>} it minified, or undefined to leave it as written
	 */
	const minifyNested = async (source, as) => {
		if (nested === undefined) return undefined;
		if (as === CONDITIONAL_COMMENT) {
			// Which tags may go depends on what surrounds the comment.
			return minify(source, {
				...nested,
				transforms: { ...nested.transforms, removeOptionalTags: false },
				removeImpliedTags: false
			});
		}
		const srcdoc = as === "srcdoc";
		// A `data:` page is read by its own declaration; a `srcdoc` one is text.
		if (!srcdoc && require("./pageEncoding").needsDecoding(source)) {
			return undefined;
		}
		return minify(source, { ...nested, srcdoc });
	};

	/**
	 * @param {string} source an embedded body
	 * @param {DeferredEmbeddedSource} hole where it is embedded
	 * @returns {Promise<string | undefined>} it minified, or undefined to leave it as written
	 */
	const render = async (source, hole) => {
		if (hole.as === CONDITIONAL_COMMENT) return minifyNested(source, hole.as);
		// `output.html.inline` replaces its placeholder after this runs.
		if (!options.xml && source.includes("__WEBPACK_HTML_INLINE__")) {
			return source;
		}
		if (renderEmbeddedSource !== undefined) {
			// Bodies render concurrently, so each keeps what it heard apart.
			/** @type {EmbeddedSourceResult[]} */
			const heard = [];
			const answer = embeddedText(
				await askEmbeddedRenderer(renderEmbeddedSource, hole, heard)
			);
			reported.push(...heard);
			// A body the caller failed on stays as written, reported once.
			if (
				heard.some(({ errors }) => errors !== undefined && errors.length > 0)
			) {
				return undefined;
			}
			if (
				typeof answer === "string" &&
				(accepts === undefined || accepts(answer, source))
			) {
				// A stylesheet must not close the `<style>` around it.
				return !options.xml &&
					hole.type === CSS_TYPE &&
					hole.as === EMBEDDED_STYLESHEET &&
					/<\/style[\t\n\f\r />]/i.test(answer)
					? source
					: answer;
			}
		}
		return hole.type === HTML_TYPE
			? minifyNested(source, hole.as)
			: renderBuiltin(source, hole);
	};

	const code = await minify(document, options);
	return { code, ...collectEmbeddedDiagnostics(reported) };
};

module.exports = minifyDocument;
