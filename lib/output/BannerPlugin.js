/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, ReplaceSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const ModuleFilenameHelpers = require("../devtool/ModuleFilenameHelpers");
const Template = require("../template/Template");

/** @import { Source } from "webpack-sources" */
/** @import { PathDataChunk } from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import { MatcherFn } from "../devtool/ModuleFilenameHelpers.js" */
/** @import { TemplatePathFn } from "../template/TemplatedPathPlugin.js" */

/**
 * The banner as function, it will be wrapped in a comment.
 * @tsType import('./BannerPlugin').BannerFunction
 * @typedef {(data: { hash?: string, chunk: Chunk, filename: string }) => string} BannerFunction
 */

/**
 * @inline
 * @minLength 1
 * @typedef {string} NonEmptyString
 */

/**
 * A glob pattern.
 * @inline
 * @minLength 1
 * @typedef {string} RuleGlobPattern
 */

/**
 * @minItems 1
 * @inline
 * @typedef {RuleGlobPattern[]} RuleGlobList
 */

/**
 * Glob patterns matched against the file name, `!` in front of a pattern excludes it, and a relative pattern matches at any depth.
 * @since 5.112.0
 * @inline
 * @typedef {object} RuleGlob
 * @property {RuleGlobList | NonEmptyString} glob Glob patterns to match.
 */

/**
 * Filtering rule as regex or string.
 * @typedef {RegExp | NonEmptyString | RuleGlob | MatcherFn} Rule
 */

/**
 * A rule condition.
 * @inline
 * @typedef {Rule} RuleCondition
 */

/**
 * Filtering rules.
 * @typedef {RuleCondition[] | Rule} Rules
 */

/**
 * @inline
 * @title BannerPluginOptions
 * @typedef {object} BannerPluginOptions
 * @property {string | BannerFunction} banner Specifies the banner.
 * @property {boolean=} entryOnly If true, the banner will only be added to the entry chunks.
 * @property {Rules=} exclude Exclude all modules matching any of these conditions.
 * @property {boolean=} footer If true, banner will be placed at the end of the output.
 * @property {Rules=} include Include all modules matching any of these conditions.
 * @property {boolean=} raw If true, banner will not be wrapped in a comment.
 * @property {number=} stage Specifies the stage when add a banner.
 * @property {Rules=} test Include all modules that pass test assertion.
 */

/**
 * The banner as string, it will be wrapped in a comment.
 * @inline
 * @typedef {NonEmptyString} BannerString
 */

/**
 * @schema plugins/BannerPlugin
 * @typedef {BannerString | BannerPluginOptions | BannerFunction} BannerPluginArgument
 */

/**
 * Wraps banner text in a JavaScript block comment, preserving multi-line
 * formatting and escaping accidental comment terminators.
 * @param {string} str string to wrap
 * @returns {string} wrapped string
 */
const wrapComment = (str) => {
	if (!str.includes("\n")) {
		return Template.toComment(str);
	}
	return `/*!\n * ${str
		.replace(/\*\//g, "* /")
		.split("\n")
		.join("\n * ")
		.replace(/\s+\n/g, "\n")
		.trimEnd()}\n */`;
};

const PLUGIN_NAME = "BannerPlugin";

const SHEBANG_REGEXP = /^#!.*/;
const SHEBANG_LINE_REGEXP = /^#!.*(?:\r\n|[\n\r\u2028\u2029])?/;

/**
 * Compilations where any instance added a shebang, so the others read an asset
 * to look for one only there.
 * @type {WeakSet<Compilation>}
 */
const compilationsWithShebang = new WeakSet();

/**
 * Prepends a banner, keeping a shebang the asset already starts with on the
 * first line and dropping the banner's own one then.
 * @param {string} banner rendered banner
 * @param {Source} old asset source
 * @returns {Source} source with the banner
 */
const prependBannerAfterShebang = (banner, old) => {
	const content = old.source();
	const shebang =
		typeof content === "string" ? SHEBANG_REGEXP.exec(content) : null;
	if (shebang === null) return new ConcatSource(banner, "\n", old);
	const rest = banner.replace(SHEBANG_LINE_REGEXP, "");
	if (rest === "") return old;
	const source = new ReplaceSource(old);
	source.insert(shebang[0].length, `\n${rest}`);
	return source;
};

/**
 * Prepends or appends banner text to emitted assets that match the configured
 * file filters.
 */
class BannerPlugin {
	/**
	 * Normalizes banner options and compiles the configured banner source into a
	 * function that can render per-asset banner text.
	 * @param {BannerPluginArgument} options options object
	 */
	constructor(options) {
		if (typeof options === "string" || typeof options === "function") {
			options = {
				banner: options
			};
		}

		/** @type {BannerPluginOptions} */
		this.options = options;

		const bannerOption = options.banner;
		// The comment is wrapped in `apply` after placeholders are substituted,
		// so a substituted value (e.g. a chunk name) cannot end it.
		/** @type {BannerFunction} */
		this.banner =
			typeof bannerOption === "function" ? bannerOption : () => bannerOption;
	}

	/**
	 * Validates the configured options and injects rendered banner comments into
	 * matching compilation assets at the configured process-assets stage.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/BannerPlugin.json"),
				this.options,
				{
					name: "Banner Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/BannerPlugin.check")(options)
			);
		});
		const options = this.options;
		const banner = this.banner;
		const matchObject = ModuleFilenameHelpers.matchObject.bind(
			undefined,
			options
		);
		/** @type {WeakMap<Source, { source: Source, comment: string }>} */
		const cache = new WeakMap();
		const stage =
			this.options.stage !== undefined
				? this.options.stage
				: Compilation.PROCESS_ASSETS_STAGE_ADDITIONS;

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.processAssets.tap({ name: PLUGIN_NAME, stage }, () => {
				/** @type {Map<string, Set<string>>} */
				const filesByBanner = new Map();
				for (const chunk of compilation.chunks) {
					if (options.entryOnly && !chunk.canBeInitial()) {
						continue;
					}

					for (const file of chunk.files) {
						if (!matchObject(file)) {
							continue;
						}

						/** @type {PathDataChunk} */
						const data = { chunk, filename: file };

						const text = compilation.getPath(
							/** @type {string | TemplatePathFn<PathDataChunk>} */
							(banner),
							data
						);
						const comment = options.raw ? text : wrapComment(text);

						// Chunks can share a file but render different banners for it.
						let files = filesByBanner.get(comment);
						if (files === undefined) {
							filesByBanner.set(comment, (files = new Set()));
						} else if (files.has(file)) {
							continue;
						}
						files.add(file);

						if (!options.footer && comment.startsWith("#!")) {
							compilationsWithShebang.add(compilation);
						}

						compilation.updateAsset(file, (old) => {
							const cached = cache.get(old);
							if (!cached || cached.comment !== comment) {
								/** @type {Source} */
								let source;
								if (options.footer) {
									source = new ConcatSource(old, "\n", comment);
								} else if (compilationsWithShebang.has(compilation)) {
									source = prependBannerAfterShebang(comment, old);
								} else {
									source = new ConcatSource(comment, "\n", old);
								}
								cache.set(old, { source, comment });
								return source;
							}
							return cached.source;
						});
					}
				}
			});
		});
	}
}

module.exports = BannerPlugin;
