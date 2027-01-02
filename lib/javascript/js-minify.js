/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { MinifyOptions } from "./syntax-printer.js" */
/** @import { RawSourceMap } from "webpack-sources" */
/** @import { SourceMap } from "../util/SourceProcessor.js" */

/** @import { JavascriptSourceType } from "./syntax-parser.js" */
/** @import lib from "../index.js" */

/**
 * A comment the minifier asks a condition about, in the shape a `comments` callback is handed one.
 * @typedef {{ value: string, type: "comment1" | "comment2" | "comment3" | "comment4", pos: number, line: number, col: number }} CommentToken
 */
/** @typedef {(node: number, comment: CommentToken) => boolean} CommentCondition */

/**
 * A condition as it may be written: the plugin's values plus the pattern any
 * other string is.
 * @typedef {boolean | "all" | "some" | RegExp | CommentCondition | string} CommentConditionOption
 */
/** @typedef {CommentConditionOption | { condition?: CommentConditionOption }} ExtractCommentsOption */

/**
 * This webpack, whatever the name `webpack` resolves to. Absent where an older
 * `minimizer-webpack-plugin` runs the minimizer from its source.
 * @returns {typeof lib} webpack
 */
const ownWebpack = () => require("..");

/**
 * A `minify` function for `minimizer-webpack-plugin` (passed as its `minify`
 * option): minifies one JavaScript asset in one `JavascriptSourceProcessor`
 * run, which reads, mangles, compresses and prints it, so JavaScript
 * minification reuses that plugin's pipeline - source maps, caching and
 * worker-thread parallelization.
 *
 * The processor is read inside the body rather than imported at module scope:
 * `minimizer-webpack-plugin` ships this function to its worker pool as source,
 * where this module's own scope is gone.
 * @param {{ [file: string]: string | Buffer }} input a single `{ filename: code }` entry; a `Buffer` is read as UTF-8
 * @param {Partial<RawSourceMap>=} sourceMap the asset's input source map - the plugin chains it onto the map returned here, so it isn't read directly
 * @param {(MinifyOptions & { as?: JavascriptSourceType })=} minimizerOptions `optimization.minimize.javascript`; `as` names the production the source is written in, which is the source's own rather than the configuration's
 * @param {ExtractCommentsOption=} extractComments which comments to move into a separate file
 * @returns {Promise<{ code: string, map?: SourceMap, extractedComments?: string[] }>} the minified code, its input->output source map, and the comments taken out of it
 */
const jsMinify = async (
	input,
	sourceMap,
	minimizerOptions,
	extractComments
) => {
	// `output` is the older spelling of `format`, merged into it below.
	const { as, output, ...options } = minimizerOptions || {};

	/** @type {typeof lib} */
	const webpack =
		typeof ownWebpack === "function"
			? ownWebpack()
			: require(/** @type {string} */ ("webpack"));

	const someComments = /@preserve|@lic|@cc_on|^\**!/i;

	/**
	 * One comment condition, whatever shape it was written in. A string other
	 * than `all` or `some` is a pattern, as the minifier reads it.
	 * @param {CommentConditionOption} condition as configured
	 * @returns {CommentCondition} the condition as a function
	 */
	const asCondition = (condition) => {
		if (typeof condition === "boolean") {
			return condition ? () => true : () => false;
		}
		if (typeof condition === "function") return condition;
		if (condition instanceof RegExp) {
			return (/** @type {number} */ node, comment) => {
				// Inlines `lib/util/testRegExp.js`: a worker gets this function as
				// source, without this module's imports.
				if (
					(condition.global || condition.sticky) &&
					condition.lastIndex !== 0
				) {
					condition.lastIndex = 0;
				}
				return condition.test(comment.value);
			};
		}
		if (condition === "all") return () => true;
		if (condition === "some") {
			return (/** @type {number} */ node, comment) =>
				(comment.type === "comment2" || comment.type === "comment1") &&
				someComments.test(comment.value);
		}
		// Compile once, but only when asked: a malformed pattern must still be
		// harmless when there are no comments to test against it.
		/** @type {RegExp | undefined} */
		let pattern;
		return (/** @type {number} */ node, comment) => {
			if (pattern === undefined) pattern = new RegExp(condition);
			return pattern.test(comment.value);
		};
	};

	/** @type {NonNullable<MinifyOptions["format"]>} */
	const format = { beautify: false, ...options.format, ...output };
	/** @type {string[]} */
	const extracted = [];
	/** @type {CommentConditionOption} */
	let stated = false;
	// Whether extraction was asked for at all, which is not the same as asking
	// for it and naming a condition nothing matches: only the first leaves the
	// comments the minifier calls `some` in the file.
	let extracting = true;
	if (typeof extractComments === "boolean") {
		if (extractComments) stated = "some";
		else extracting = false;
	} else if (
		typeof extractComments === "string" ||
		extractComments instanceof RegExp ||
		typeof extractComments === "function"
	) {
		stated = extractComments;
	} else if (extractComments && typeof extractComments === "object") {
		const { condition } = extractComments;
		stated =
			typeof condition === "boolean"
				? condition && "some"
				: condition === undefined
					? "some"
					: condition;
	} else {
		extracting = false;
	}
	const kept =
		format.comments === undefined
			? extracting
				? false
				: "some"
			: /** @type {CommentConditionOption} */ (format.comments);
	if (!extracting && kept === false) {
		// Nothing to keep and nothing to take out, so the minifier is told that rather
		// than handed a callback it must ask about every comment it reads.
		format.comments = false;
	} else {
		if (
			(stated === "some" || stated === false) &&
			(kept === "some" || kept === false)
		) {
			// Both conditions reject ordinary comments. Let the printer skip
			// building their callback objects and looking up line and column.
			// The worker receives jsMinify as source, so share the key by name.
			Object.assign(format, {
				[Symbol.for("webpack.javascript.commentPattern")]: someComments
			});
		}
		const extract = asCondition(stated);
		const preserve = asCondition(kept);
		/** @type {Set<string>} */
		const seen = new Set();
		format.comments = (
			/** @type {number} */ node,
			/** @type {Parameters<CommentCondition>[1]} */ comment
		) => {
			if (extract(node, comment)) {
				const text =
					comment.type === "comment2"
						? `/*${comment.value}*/`
						: `//${comment.value}`;
				if (!seen.has(text)) {
					seen.add(text);
					extracted.push(text);
				}
			}
			return preserve(node, comment);
		};
	}

	const compress =
		typeof options.compress === "boolean"
			? options.compress
				? {}
				: false
			: { ...options.compress };
	// `ecma` is read per option group, and the compressor is the one that
	// would otherwise write syntax the asset's own `ecma` excludes.
	if (compress && typeof compress.ecma === "undefined") {
		compress.ecma = options.ecma;
		// The plugin's `ecma` is the edition of any one feature the target has:
		// 2020 proves ES2017's built-ins, and 2015, which Safari 7 gets, none.
		if (
			options.ecma !== undefined &&
			compress.builtinsEcma === undefined &&
			compress.builtins_ecma === undefined
		) {
			compress.builtinsEcma = options.ecma >= 2017 ? 2017 : 5;
		}
	}
	// As the plugin does for terser (webpack#16135): below ES2015 a method
	// returning a value would print as an arrow.
	if (compress && compress.ecma === 5 && compress.arrows === undefined) {
		compress.arrows = false;
	}

	const [[file, given]] = Object.entries(input);
	const code = typeof given === "string" ? given : given.toString("utf8");
	const minifyOptions = {
		...options,
		...(as !== undefined && { sourceType: as }),
		compress,
		mangle:
			options.mangle === undefined || options.mangle === null
				? true
				: typeof options.mangle === "boolean"
					? options.mangle
					: { ...options.mangle },
		parse: { ...options.parse },
		format
	};
	const { syntax } = webpack.javascript;
	const processor = new syntax.SourceProcessor();
	// Read off the facade only where it runs, so one turned off is never loaded.
	if (compress) processor.use(syntax.compressionPlugin);
	if (minifyOptions.mangle) processor.use(syntax.manglePlugin);
	// One run reads, compresses, mangles and prints it. Naming the input asks
	// for the map the plugin chains.
	const result = processor.process(code, {
		...minifyOptions,
		mode: "minify",
		...(sourceMap && { source: file, content: code })
	});

	return {
		// A handler printed as nothing (dropped whole, or no code asked for) is
		// given back as written, as the plugin's own entry points answer.
		code: as === "event-handler" && !result.code ? code : result.code,
		map: result.map,
		extractedComments: extracted
	};
};

// Worker-safe (see the body's in-worker `require`), so it may run in the shared
// worker-thread pool alongside cssMinify and htmlMinify.
jsMinify.supportsWorkerThreads = () => true;

/**
 * Bytes of input a cold worker pool pays for, read under `parallel: "auto"`.
 * Re-measure with any change to time or memory: docs/performance.md#minimizer-pool-cutoffs.
 * @param {number} workers how many workers the pool may run
 * @returns {number} the size
 */
jsMinify.getMinPoolInputSize = (workers) =>
	(workers < 4 ? 16 : 1) * 1024 * 1024;

/**
 * The version minified output is cached against, so an upgrade of the printer -
 * which ships inside webpack - invalidates what it minified.
 * @returns {string} webpack's version
 */
jsMinify.getMinimizerVersion = () => require("../../package.json").version;

/**
 * The language this minifies, for a caller dispatching source that carries no
 * filename - a `<script>` an HTML document embeds.
 * @returns {string[]} the languages
 */
jsMinify.getTypes = () => ["javascript"];

// Sharing one `minimizer-webpack-plugin` instance, each asset reaches only the
// minify functions whose `filter` accepts it. This claims JavaScript, so
// cssMinify and htmlMinify coexist with it in one worker pool.
/**
 * @param {string} name asset filename
 * @returns {boolean} true for JavaScript assets
 */
jsMinify.filter = (name) => /^[^?#]*\.[cm]?js(?:[?#].*)?$/i.test(name);

// Where a worker loads this from; not enumerable, so that `Object.assign` does
// not hand it to a wrapper. Typed, it would read as the plugin's `{ path }`
// form, whose options go unchecked.
Object.defineProperty(/** @type {{ path?: string }} */ (jsMinify), "path", {
	value: __filename
});

module.exports = jsMinify;
