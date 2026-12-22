/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { HtmlPrintOptions, HtmlTransformOptions } from "../html/syntax-printer.js" */
/** @import { EmbeddedLanguageOptions } from "./builtinEmbeddedRenderer.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { OptimizationMinimizeXml, OptimizationMinimizeExtractComments as MinimizeExtractComments } from "../../declarations/WebpackOptions.js" */
/** @import { DeferredEmbeddedSource, EmbeddedPrintInfo, EmbeddedSourceResult } from "../util/dataURL.js" */
/** @import { HtmlPath } from "./syntax-parser.js" */
/** @import { PluginExtractComments as ExtractCommentsOption } from "../util/extractComments.js" */
/** @import { AssetInfo } from "../Compilation.js" */
/** @import lib from "../index.js" */

/** @typedef {(source: string, info: EmbeddedPrintInfo) => Promise<string | EmbeddedSourceResult | undefined> | string | EmbeddedSourceResult | undefined} AsyncEmbeddedSourceRenderer */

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
	const webpack = require(/** @type {string} */ ("webpack"));

	const { SourceProcessor, compressionPlugin, parser } = webpack.html.syntax;
	const { NodeType, pickTransforms } = parser;
	const { builtinEmbeddedRenderer } = webpack.html;
	const {
		EMBEDDED_STYLESHEET,
		askEmbeddedRenderer,
		collectEmbeddedDiagnostics,
		embeddedText
	} = webpack.util.dataURL;
	const [[, given]] = Object.entries(input);
	// The plugin hands a text minifier a string; the type admits an image's bytes.
	let code = typeof given === "string" ? given : given.toString("utf8");
	// A page in another encoding is read here as UTF-8: its bytes past printable
	// ASCII could spell markup it never holds, and a reference printed as its
	// character would be written in UTF-8.
	/** @type {(text: string) => boolean} */
	const inAnotherEncoding = (text) =>
		parser.declaredEncoding(text) === "other" && /[^\t\n\f\r -~]|&/.test(text);
	/** @type {string | undefined} */
	let pageEncoding;
	// A `srcdoc` document is text of the page around it, not a file of its own.
	if (minimizerOptions.as !== "srcdoc" && inAnotherEncoding(code)) {
		// Webpack hands a page in another encoding over one character per byte;
		// it is minified as the characters those bytes spell, then written back.
		const decoded = webpack.util.pageEncoding.decodePage(code);
		if (decoded === undefined) {
			return {
				code,
				warnings: [
					"Left as written: the document declares an encoding other than UTF-8 that its bytes cannot be read in and written back from"
				]
			};
		}
		({ encoding: pageEncoding, text: code } = decoded);
	}
	const { environment, css, javascript, renderEmbeddedSource, svg } =
		minimizerOptions;
	const as =
		minimizerOptions.as === undefined && info !== undefined
			? info.fragmentContext
			: minimizerOptions.as;
	// Any other `as` names the element a fragment is the inner HTML of.
	const fragmentContext =
		as === undefined || as === "srcdoc" || as === "document" ? undefined : as;
	// Nested documents share the outer document's diagnostics.
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	const builtin = builtinEmbeddedRenderer({
		environment,
		css,
		javascript,
		svg,
		reportError: (error) => reported.push({ errors: [error] })
	});
	/**
	 * Whether an answer holds only characters the page's encoding has, or none
	 * the body it answers lacked: a script or stylesheet body is written as it
	 * stands, where a character reference would be text of its own.
	 * @param {string} answer the minified body
	 * @param {string} source the body
	 * @returns {boolean} whether the page can hold the answer
	 */
	const fitsPage = (answer, source) =>
		pageEncoding === undefined ||
		!webpack.util.pageEncoding.lacksCharacter(answer, pageEncoding) ||
		webpack.util.pageEncoding.lacksCharacter(source, pageEncoding);
	/** @type {typeof builtin} */
	const ownAnswer =
		pageEncoding === undefined
			? builtin
			: (source, hole) => {
					const answer = builtin(source, hole);
					return typeof answer !== "string" || fitsPage(answer, source)
						? answer
						: undefined;
				};
	// One set of options, handed to the document pass and to each conditional
	// comment's body below.
	const printOptions = {
		mode: /** @type {"minify"} */ ("minify"),
		transforms: pickTransforms(minimizerOptions),
		collapseWhitespace: minimizerOptions.collapseWhitespace,
		mergeStyles: minimizerOptions.mergeStyles,
		mergeScripts: minimizerOptions.mergeScripts,
		removeEmptyAttributes: minimizerOptions.removeEmptyAttributes,
		removeEmptyElements: minimizerOptions.removeEmptyElements,
		removeRedundantAttributes: minimizerOptions.removeRedundantAttributes,
		sortAttributes: minimizerOptions.sortAttributes,
		sortTokenLists: minimizerOptions.sortTokenLists,
		removeImpliedTags: minimizerOptions.removeImpliedTags,
		// An inline `<svg>` is held to the `.svg` assets' own switches.
		removeSvgMetadata: typeof svg === "object" && svg.removeMetadata,
		shortenSvgNumbers: typeof svg === "object" && svg.shortenNumbers,
		shortenSvgPathData: typeof svg === "object" && svg.shortenPathData,
		// A caller's renderer minifying a frame's document says so with `as`.
		srcdoc: as === "srcdoc"
	};

	// Ask the caller first. A declined body falls back to the built-in renderer.
	const renderer = async (
		/** @type {string} */ source,
		/** @type {DeferredEmbeddedSource} */ hole
	) => {
		// `output.html.inline` writes a chunk into its body only after this runs,
		// so the body is still its placeholder, which a CSS minifier drops.
		if (source.includes("__WEBPACK_HTML_INLINE__")) return source;
		if (renderEmbeddedSource !== undefined) {
			// Bodies render concurrently, so each keeps what it heard apart.
			/** @type {EmbeddedSourceResult[]} */
			const heard = [];
			const answered = embeddedText(
				await askEmbeddedRenderer(renderEmbeddedSource, hole, heard)
			);
			reported.push(...heard);

			// A body the caller's renderer failed on stays as written, reported once.
			if (heard.some((result) => result.errors !== undefined)) {
				return undefined;
			}
			if (typeof answered === "string" && fitsPage(answered, source)) {
				// A delegated CSS minifier must keep the enclosing HTML style open.
				return hole.type === "css" &&
					hole.as === EMBEDDED_STYLESHEET &&
					/<\/style[\t\n\f\r />]/i.test(answered)
					? source
					: answered;
			}
		}

		// Use the built-in renderer for unclaimed bodies, then recurse for HTML.
		const own = ownAnswer(source, hole);
		if (own !== undefined) return own;
		if (hole.type !== "html") return undefined;
		// A `data:` page's bytes are read by its own declaration; `srcdoc` is text.
		if (hole.as !== "srcdoc" && inAnotherEncoding(source)) return undefined;
		// A browser never reads an `<iframe srcdoc>` document in quirks mode.
		return minifyDocument(source, {
			...printOptions,
			srcdoc: hole.as === "srcdoc"
		});
	};

	/**
	 * A revealed comment's body is already visible to the main print. Only
	 * hidden comments need a separate walk to find their source ranges.
	 * @param {string} source the document
	 * @param {string=} fragmentContext the enclosing element for a fragment
	 * @returns {Promise<string>} the document with safe replacements applied
	 */
	const minifyConditionals = async (source, fragmentContext) => {
		/** @type {{ start: number, end: number, value: string }[]} */
		const found = [];
		/** @type {{ [type: number]: (path: HtmlPath) => void }} */
		const visitors = {};

		visitors[NodeType.Comment] = (path) => {
			const comment = path.source();
			const opened = comment.indexOf("]>");
			const closes = comment.lastIndexOf("<![endif]");

			if (!/^<!--\[if\s/i.test(comment) || opened === -1 || closes <= opened) {
				return;
			}

			const [commentStart] = path.range();
			const start = commentStart + opened + 2;
			const end = commentStart + closes;

			found.push({
				start,
				end,
				value: comment.slice(opened + 2, closes)
			});
		};

		// Read as the browser does: with scripting on, a `<noscript>` holds text.
		new SourceProcessor().use(visitors).process(source, {
			scripting: true,
			fragmentContext
		});

		/**
		 * @param {string} markup a conditional comment's body
		 * @returns {string} the start and end tags it spells, in order
		 */
		const tagsOf = (markup) => {
			/** @type {string[]} */
			const tags = [];
			parser.tokenize(markup, 0, {
				openTag: (text, _start, end, nameStart, nameEnd) => {
					tags.push(`<${text.slice(nameStart, nameEnd).toLowerCase()}`);
					return end;
				},
				closeTag: (text, _start, end, nameStart, nameEnd) => {
					tags.push(`</${text.slice(nameStart, nameEnd).toLowerCase()}`);
					return end;
				}
			});
			return tags.join(" ");
		};

		// Every tag stays: which ones a body may leave out depends on what
		// surrounds the comment, which its own print cannot see.
		const bodyOptions = {
			...printOptions,
			transforms: { ...printOptions.transforms, removeOptionalTags: false },
			removeImpliedTags: /** @type {false} */ (false)
		};

		// Tree order is not source order (fostered content, nodes after
		// `</body>`), and a `<selectedcontent>` copy repeats its original's range.
		found.sort((a, b) => a.start - b.start);
		/** @type {{ start: number, end: number, value: string }[]} */
		const ranges = [];
		for (const range of found) {
			if (ranges.length === 0 || range.start >= ranges[ranges.length - 1].end) {
				ranges.push(range);
			}
		}

		// Keep renderer calls in reverse source order. Join changed ranges
		// once so each replacement does not copy the rest of the page.
		let read = source.length;
		/** @type {string[]} */
		const parts = [];
		for (let i = ranges.length - 1; i >= 0; i--) {
			const { start, end, value } = ranges[i];
			const inner = await minifyDocument(value, bodyOptions);
			if (inner === value) continue;

			// Read where the comment sits, not as a document: a print that adds,
			// drops or moves a tag (a wrapper another comment closes, a table's
			// row) decided as one would, or spells what ends the comment, stays.
			if (/--!?>/.test(inner) || tagsOf(inner) !== tagsOf(value)) continue;

			parts.push(source.slice(end, read), inner);
			read = start;
		}
		if (parts.length !== 0) {
			parts.push(source.slice(0, read));
			source = parts.reverse().join("");
		}
		return source;
	};

	/**
	 * @param {string} source the document or fragment
	 * @param {typeof printOptions & { fragmentContext?: string }} options settings for this print
	 * @returns {Promise<string>} the minified document
	 */
	const minifyDocument = async (source, options) => {
		if (
			minimizerOptions.minifyConditionalComments &&
			/<!--\[if\s(?![^<>\]]*\]><!-->)/i.test(source)
		) {
			source = await minifyConditionals(source, options.fragmentContext);
		}

		// Only a custom renderer or a nested document needs asynchronous printing.
		const processor = new SourceProcessor().use(compressionPlugin);
		const nested = svg
			? /srcdoc|data:[^,]*(?:html|svg)/i
			: /srcdoc|data:[^,]*html/i;
		if (renderEmbeddedSource === undefined && !nested.test(source)) {
			return processor.process(source, {
				...options,
				renderEmbeddedSource: ownAnswer
			}).code;
		}
		const result = await processor.processAsync(source, {
			...options,
			renderEmbeddedSource: renderer
		});
		return result.code;
	};

	// Only the asset's own document gives comments up: a nested one keeps them,
	// as an inline `<style>` does, and its places are not the asset's.
	const extraction = webpack.util.extractComments.extractComments(
		minimizerOptions.extractComments === undefined
			? extractComments
			: minimizerOptions.extractComments,
		printOptions.transforms === undefined
			? undefined
			: printOptions.transforms.comments,
		{
			open: "<!--",
			close: "-->",
			// Every comment the HTML minifier reaches here is inert.
			some: () => false,
			unstated: () => false
		}
	);
	const options = { ...printOptions, fragmentContext };
	if (extraction !== undefined) {
		options.transforms = {
			...printOptions.transforms,
			comments: /** @type {(comment: string) => boolean} */ (
				extraction.comments
			)
		};
	}
	const minified = await minifyDocument(code, options);
	return {
		code:
			pageEncoding === undefined
				? minified
				: webpack.util.pageEncoding.encodePage(minified, pageEncoding),
		...(extraction !== undefined &&
			extraction.extracted.length > 0 && {
				extractedComments: extraction.extracted
			}),
		...(reported.length > 0 && collectEmbeddedDiagnostics(reported))
	};
};

// Worker-safe (see the body's in-worker `require`), so it may run in the shared
// worker-thread pool alongside jsMinify.
htmlMinify.supportsWorkerThreads = () => true;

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
	.../** @type {typeof lib} */ (require(/** @type {string} */ ("webpack"))).util
		.dataURL.EMBEDDED_LANGUAGES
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

// What the HTML minifier needs of a page in another encoding, which webpack
// hands it one character per byte (see `documentEncoding`).

const NON_ASCII_REGEXP = /[^\0-\u007F]/;

/**
 * Whether text holds a character the encoding has no bytes for.
 * @param {string} text the characters
 * @param {string} encoding the encoding
 * @returns {boolean} whether one is missing
 */
const lacksCharacter = (text, encoding) => {
	if (encoding.startsWith("utf-16") || !NON_ASCII_REGEXP.test(text)) {
		return false;
	}

	const encode =
		require("./syntax").documentEncoding.getCharacterEncoder(encoding);

	for (const char of text) {
		if (char.charCodeAt(0) >= 0x80 && encode(char) === undefined) return true;
	}
	return false;
};

/**
 * The characters of a page held one character per byte (see `decodeDocument`),
 * when the encoding its `<meta>` declares reads them and writes them back.
 * @param {string} text the page's bytes, one character per byte
 * @returns {{ encoding: string, text: string } | undefined} its encoding and characters
 */
const decodePage = (text) => {
	// a NUL is read as U+FFFD, which a script could only hold as text of its own
	if (text.includes("\0") || /[^\0-\u00FF]/.test(text)) return;

	const label = require("./syntax").parser.declaredCharset(text);

	if (label === undefined) return;
	/** @type {string} */
	let encoding;
	/** @type {string} */
	let decoded;
	try {
		const { TextDecoder } = require("../util/nodeApi");

		const decoder = new TextDecoder(label.trim(), { fatal: true });
		encoding = decoder.encoding;
		if (encoding.startsWith("utf-") || encoding === "iso-2022-jp") return;
		decoded = decoder.decode(Buffer.from(text, "latin1"));
	} catch (_err) {
		return;
	}
	// Keep the original bytes when the encoding cannot round-trip them.
	if (encodePage(decoded, encoding) !== text) return;
	return { encoding, text: decoded };
};

/**
 * Characters written back into a page in another encoding: each one it holds
 * as its bytes, any other as a character reference.
 * @param {string} text the characters
 * @param {string} encoding the page's encoding
 * @returns {string} the page's bytes, one character per byte
 */
const encodePage = (text, encoding) => {
	const { toDocument, escapeHtmlCodePoint } =
		require("./syntax").documentEncoding;

	return toDocument(text, encoding, escapeHtmlCodePoint);
};

// Workers receive htmlMinify as source and reach these helpers through webpack.
htmlMinify.pageEncoding = { decodePage, encodePage, lacksCharacter };

module.exports = htmlMinify;
