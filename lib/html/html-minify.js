/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { HtmlPrintOptions, HtmlTransformOptions } from "../html/syntax-printer.js" */
/** @import { CssEnvironment, CssTransformOptions } from "../css/syntax-parser.js" */

/**
 * What a renderer made of one embedded body: the minified text, and anything it
 * has to report about it. A bare string is the text alone.
 * @typedef {{ code?: string, warnings?: (Error | string)[], errors?: (Error | string)[] }} EmbeddedSourceResult
 */

/**
 * Minifies source a document embeds; may answer asynchronously.
 * @typedef {(source: string, info: EmbeddedPrintInfo) => Promise<string | EmbeddedSourceResult | undefined> | string | EmbeddedSourceResult | undefined} AsyncEmbeddedSourceRenderer
 */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { OptimizationMinimizeXml, OptimizationMinimizeExtractComments as MinimizeExtractComments } from "../../declarations/WebpackOptions.js" */
/** @import { DeferredEmbeddedSource, EmbeddedPrintInfo } from "../util/dataURL.js" */
/** @import { HtmlPath } from "./syntax-parser.js" */
/** @import { PluginExtractComments as ExtractCommentsOption } from "../util/extractComments.js" */
/** @import { AssetInfo } from "../Compilation.js" */
/** @import lib from "../index.js" */

/**
 * A `minify` function for `minimizer-webpack-plugin` (passed as its `minify`
 * option): safely serializes one HTML asset's minimized form. Every node is
 * rebuilt from its parsed form to the same DOM (text whitespace and attribute
 * values preserved); the transforms are dropping inert comments (conditional /
 * SSI comments are kept) and rewriting opening tags to their shortest equivalent
 * spelling. HTML minification thus reuses that plugin's pipeline - caching and
 * worker-thread parallelization.
 *
 * The parser is read from the public `webpack.html.syntax` API inside the body, not
 * imported at module scope: `minimizer-webpack-plugin` ships this function to its
 * worker pool as source (a top-level import wouldn't survive), and `require("webpack")`
 * re-resolves in the worker - via the installed package, or the dev self-link.
 * @param {{ [file: string]: string | Buffer }} input a single `{ filename: code }` entry; a `Buffer` is read as UTF-8
 * @param {(RawSourceMap | undefined)=} sourceMap input source map (unused: safe serialize keeps positions token-coarse, so no map is produced yet)
 * @param {Omit<HtmlPrintOptions, "renderEmbeddedSource" | "deferEmbeddedSource"> & { as?: string, environment?: CssEnvironment, css?: { convertLengthUnits?: boolean, convertApproximateColors?: boolean, dropOverriddenDeclarations?: boolean, rewriteCustomProperties?: boolean, unusedSymbols?: string[], pseudoClasses?: { [name: string]: string } } & CssTransformOptions, minifyConditionalComments?: boolean, extractComments?: MinimizeExtractComments, renderEmbeddedSource?: AsyncEmbeddedSourceRenderer, svg?: boolean | OptimizationMinimizeXml } & HtmlTransformOptions=} minimizerOptions minimizer options - `as: "srcdoc"` says the input is the document an `<iframe srcdoc>` holds, which is never read in quirks mode, and any other `as` but `"document"` names the element the input is the inner HTML of, as `parser.html.as` does; `environment` and `css` (`optimization.minimize.css`, whole) reach the CSS minifier this runs over inline CSS; the rest is `optimization.minimize.html`. The two stand apart rather than merged: both languages name a `quotes` and a `comments`, and one flat object would hand each the other's answer. `renderEmbeddedSource` minifies source this document embeds and may be asynchronous - one parse serves both it and the output. What it declines this minifies itself, for the languages webpack ships a minifier for, SVG `data:` URLs among them when `svg` is set; an `svg` object is `optimization.minimize.xml`, whose geometry and metadata switches reach each inline `<svg>` too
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
	// The nested CSS minifier gets the abilities and options a `.css` asset
	// gets, or the inline copy of a declaration would disagree with it.
	const {
		environment,
		css = {},
		collapseWhitespace,
		mergeStyles,
		mergeScripts,
		removeEmptyAttributes,
		removeEmptyElements,
		removeRedundantAttributes,
		minifyConditionalComments,
		sortAttributes,
		sortTokenLists,
		removeImpliedTags,
		renderEmbeddedSource,
		svg
	} = minimizerOptions;
	const as =
		minimizerOptions.as === undefined && info !== undefined
			? info.fragmentContext
			: minimizerOptions.as;
	// Any other `as` names the element a fragment is the inner HTML of.
	const fragmentContext =
		as === undefined || as === "srcdoc" || as === "document" ? undefined : as;
	// One list for the whole run: a nested document reaches this same collector,
	// so what a renderer reports inside an `<iframe srcdoc>` is reported once at
	// the top rather than lost at the level that heard it.
	/** @type {EmbeddedSourceResult[]} */
	const reported = [];
	// Webpack's own renderer, handed the CSS minifier's options so an inline
	// declaration agrees with the `.css` asset; each language picks its switches.
	const builtin = builtinEmbeddedRenderer({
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
		svg,
		reportError: (error) => {
			reported.push({ errors: [error] });
		}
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
	const ownAnswer = (source, hole) => {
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
		collapseWhitespace,
		mergeStyles,
		mergeScripts,
		removeEmptyAttributes,
		removeEmptyElements,
		removeRedundantAttributes,
		sortAttributes,
		sortTokenLists,
		removeImpliedTags,
		// An inline `<svg>` is held to the `.svg` assets' own switches.
		removeSvgMetadata: typeof svg === "object" && svg.removeMetadata,
		shortenSvgNumbers: typeof svg === "object" && svg.shortenNumbers,
		shortenSvgPathData: typeof svg === "object" && svg.shortenPathData,
		// A caller's renderer minifying a frame's document says so with `as`.
		srcdoc: as === "srcdoc"
	};
	// Handed each body the print offers, keeping what it reported: the element or
	// attribute around one is written from that answer, and a body declined or
	// thrown on is spelled as an untapped run spells it.

	// A caller's renderer is asked first; whatever it declines this minifies
	// itself, for the languages webpack ships a minifier for.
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

		// Webpack's own answers for what the caller's left: CSS and JSON, and a
		// nested document, which is a document minified the same way.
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
	 * @param {string} text a whole document, or the fragment `fragmentContext` names the context of
	 * @param {typeof printOptions & { fragmentContext?: string }} options the print's options
	 * @returns {Promise<string>} the same document, printed
	 */
	const printDocument = async (text, options) => {
		// The built-in renderer is synchronous, so with no caller's renderer only
		// a nested document needs the async pass - an `<iframe srcdoc>` or a
		// `data:` URL naming HTML, or SVG with `svg`; with none spelled, none is there.
		if (
			renderEmbeddedSource === undefined &&
			!(svg ? /srcdoc|data:[^,]*(?:html|svg)/i : /srcdoc|data:[^,]*html/i).test(
				text
			)
		) {
			return new SourceProcessor().use(compressionPlugin).process(text, {
				...options,
				renderEmbeddedSource: ownAnswer
			}).code;
		}
		return (
			await new SourceProcessor().use(compressionPlugin).processAsync(text, {
				...options,
				renderEmbeddedSource: renderer
			})
		).code;
	};

	// Recursion goes through this local name, never the module's own: the plugin
	// ships this function to its workers as source, where that binding is absent.

	// A marker cannot cross a parse, the preprocessor turning its NUL into U+FFFD,
	// so each nested document is finished before it is spliced in.
	/**
	 * @param {string} text a whole document, or the fragment `fragmentContext` names the context of
	 * @param {typeof printOptions & { fragmentContext?: string }} options the print's options, the asset's own for the outermost document
	 * @returns {Promise<string>} the same document, minified
	 */
	const minifyDocument = async (text, options) => {
		// Put back into the source, not the output: the printer respells an
		// attribute value, so the recorded text is not what the output holds.
		let source = text;
		// Only hidden conditional comments need a separate walk. A revealed
		// opener ends at `<!-->`, so the main print already sees its body.
		const wantsConditional =
			Boolean(minifyConditionalComments) &&
			/<!--\[if\s(?![^<>\]]*\]><!-->)/i.test(source);

		if (wantsConditional) {
			/** @type {{ start: number, end: number, value: string }[]} */
			const found = [];
			/** @type {{ [type: number]: (path: HtmlPath) => void }} */
			const visitors = {};

			visitors[NodeType.Comment] = (path) => {
				const comment = path.source();
				const opened = comment.indexOf("]>");
				const closes = comment.lastIndexOf("<![endif]");

				if (
					!/^<!--\[if\s/i.test(comment) ||
					opened === -1 ||
					closes <= opened
				) {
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
				fragmentContext: options.fragmentContext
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
				if (
					ranges.length === 0 ||
					range.start >= ranges[ranges.length - 1].end
				) {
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
		}
		// `process` parses once, and with `mode: "minify"` its walk also prints the
		// safely minified serialization - no second parse. No `source` is named, so no
		// map is built: the HTML serialize is token-coarse and only the code is used.
		return printDocument(source, options);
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
	const minified = await minifyDocument(
		code,
		extraction === undefined
			? { ...printOptions, fragmentContext }
			: {
					...printOptions,
					fragmentContext,
					transforms: {
						...printOptions.transforms,
						comments: /** @type {(comment: string) => boolean} */ (
							extraction.comments
						)
					}
				}
	);
	// Text and attribute values hold the rest of a character the encoding lacks,
	// which the printer wrote decoded, so a reference to it is written in its place.
	const result = {
		code:
			pageEncoding === undefined
				? minified
				: webpack.util.pageEncoding.encodePage(minified, pageEncoding)
	};
	const answer =
		extraction === undefined || extraction.extracted.length === 0
			? result
			: { ...result, extractedComments: extraction.extracted };

	return reported.length === 0
		? answer
		: { ...answer, ...collectEmbeddedDiagnostics(reported) };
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

module.exports = htmlMinify;
