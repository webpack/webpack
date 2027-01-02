/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { OptimizationMinimizeXml } from "../../declarations/WebpackOptions.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { DocumentMinifyOptions } from "./html-minify.js" */

const ENCODING_DECLARATION_REGEXP =
	/^\uFEFF?<\?xml[\t\n\r ][^>]*?\bencoding[\t\n\r ]*=[\t\n\r ]*(["'])([^"']*)\1/;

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
	// Another encoding is only known to share printable ASCII with UTF-8.
	const declaration = ENCODING_DECLARATION_REGEXP.exec(code);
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

	const { getXmlPrintOptions } = require("./builtinEmbeddedRenderer");

	const { environment, css, javascript, renderEmbeddedSource } =
		minimizerOptions;
	const result = await require("./minifyDocument")(
		code,
		getXmlPrintOptions(minimizerOptions),
		{
			languages: { environment, css, javascript, svg: minimizerOptions },
			renderEmbeddedSource
		}
	);
	// A renderer can turn an ASCII escape into a character written as UTF-8.
	if (asciiOnly && /[^\t\n\f\r -~]/.test(result.code)) {
		return {
			...result,
			code: given,
			warnings: [
				...(result.warnings || []),
				"Left as written: minification introduced non-ASCII text in a document declaring an encoding other than UTF-8"
			]
		};
	}
	return result;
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

// Where a worker loads this from; not enumerable, so that `Object.assign` does
// not hand it to a wrapper. Typed, it would read as the plugin's `{ path }`
// form, whose options go unchecked.
Object.defineProperty(/** @type {{ path?: string }} */ (xmlMinify), "path", {
	value: __filename
});

module.exports = xmlMinify;
