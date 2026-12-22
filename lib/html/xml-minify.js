/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { OptimizationMinimizeXml } from "../../declarations/WebpackOptions.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { DocumentMinifyOptions } from "./html-minify.js" */
/** @import { EmbeddedSourceResult } from "../util/dataURL.js" */

/**
 * Minify an XML or SVG asset on the main thread. A worker cannot transport
 * the original bytes when the document cannot be read as UTF-8.
 * @template {string | Buffer} T
 * @param {{ [file: string]: T }} input one XML asset
 * @param {(RawSourceMap | undefined)=} sourceMap unused input map
 * @param {OptimizationMinimizeXml & DocumentMinifyOptions=} minimizerOptions XML transforms and embedded language settings
 * @returns {Promise<{ code: string | T, warnings?: (Error | string)[], errors?: (Error | string)[] }>} the output and any diagnostics
 */
const xmlMinify = async (input, sourceMap, minimizerOptions = {}) => {
	const [[, given]] = Object.entries(input);
	const code = typeof given === "string" ? given : given.toString("utf8");
	// Keep the original bytes if decoding or printing as UTF-8 could change them.
	const declaration =
		/^\uFEFF?<\?xml[\t\n\r ][^>]*?\bencoding[\t\n\r ]*=[\t\n\r ]*(["'])([^"']*)\1/.exec(
			code
		);
	const asciiOnly = declaration !== null && !/^utf-?8$/i.test(declaration[2]);
	if (asciiOnly && /[^\t\n\f\r -~]|&/.test(code)) {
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

	const { SourceProcessor, compressionPlugin } = require("./syntax");
	const {
		builtinEmbeddedRenderer,
		getXmlPrintOptions
	} = require("./builtinEmbeddedRenderer");
	const {
		askEmbeddedRenderer,
		collectEmbeddedDiagnostics,
		embeddedText
	} = require("../util/dataURL");

	const { environment, css, javascript, renderEmbeddedSource } =
		minimizerOptions;
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	const builtin = builtinEmbeddedRenderer({
		environment,
		css,
		javascript,
		svg: minimizerOptions,
		reportError: (error) => reported.push({ errors: [error] })
	});
	const processor = new SourceProcessor().use(compressionPlugin);
	const options = getXmlPrintOptions(minimizerOptions);
	let output;
	if (renderEmbeddedSource === undefined) {
		options.renderEmbeddedSource = builtin;
		output = processor.process(code, options).code;
	} else {
		const result = await processor.processAsync(code, {
			...options,
			renderEmbeddedSource: async (source, hole) => {
				/** @type {EmbeddedSourceResult[]} */
				const heard = [];
				const answer = await askEmbeddedRenderer(
					renderEmbeddedSource,
					hole,
					heard
				);
				reported.push(...heard);
				if (heard.some((entry) => entry.errors !== undefined)) return undefined;
				const text = embeddedText(answer);
				return text === undefined ? builtin(source, hole) : text;
			}
		});
		output = result.code;
	}

	// A renderer can turn an ASCII escape into a literal character that
	// would be written as UTF-8 under the original encoding declaration.
	if (asciiOnly && /[^\t\n\f\r -~]/.test(output)) {
		reported.push({
			warnings: [
				"Left as written: minification introduced non-ASCII text in a document declaring an encoding other than UTF-8"
			]
		});
		return { code: given, ...collectEmbeddedDiagnostics(reported) };
	}
	return reported.length === 0
		? { code: output }
		: { code: output, ...collectEmbeddedDiagnostics(reported) };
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
	...require("../util/dataURL").EMBEDDED_LANGUAGES
];

/**
 * @param {string} name asset filename
 * @returns {boolean} true for SVG and XML assets
 */
xmlMinify.filter = (name) => /^[^?#]*\.(?:svg|xml)(?:[?#].*)?$/i.test(name);

module.exports = xmlMinify;
