"use strict";

const { RawSource, SourceMapSource } = require("webpack-sources");
const cssLanguage = require("../../lib/css/language");
const htmlLanguage = require("../../lib/html/language");
const {
	CSS_TYPE,
	HTML_TYPE
} = require("../../lib/module/ModuleSourceTypeConstants");
const SourceProcessor = require("../../lib/util/SourceProcessor");

/** @import Compiler from "../../lib/Compiler.js" */
/** @import Module from "../../lib/module/Module.js" */
/** @import { Source } from "webpack-sources" */
/** @import { EmbeddedSourceRenderer } from "../../lib/html/syntax-parser.js" */
/** @import { CssProcessOptions } from "../../lib/css/syntax-parser.js" */
/** @import { HtmlProcessOptions } from "../../lib/html/syntax-printer.js" */

/**
 * Options both the CSS and the HTML serializer take, as they reach either.
 * @typedef {Partial<Omit<CssProcessOptions, "mode"> & Omit<HtmlProcessOptions, "mode">>} MinimizerOptions
 */

const PLUGIN_NAME = "SampleEmbeddedMinifyPlugin";

/**
 * Stands in for `minimizer-webpack-plugin`, which owns the real taps: webpack
 * ships `renderEmbeddedSource` but taps it nowhere.
 */
/**
 * @typedef {object} SampleEmbeddedMinifyPluginOptions
 * @property {boolean=} css tap the CSS hook
 * @property {boolean=} html tap the HTML hook
 * @property {MinimizerOptions=} minimizerOptions options handed to the serializer
 * @property {EmbeddedSourceRenderer=} renderEmbeddedSource renderer for what the HTML itself embeds — an inline `<style>` / `<script>`
 */

class SampleEmbeddedMinifyPlugin {
	/**
	 * @param {SampleEmbeddedMinifyPluginOptions=} options options
	 */
	constructor({
		css = true,
		html = true,
		minimizerOptions = {},
		renderEmbeddedSource
	} = {}) {
		this.options = { css, html, minimizerOptions, renderEmbeddedSource };
	}

	/**
	 * @param {Compiler} compiler the compiler
	 * @returns {void}
	 */
	apply(compiler) {
		const { css, html, minimizerOptions, renderEmbeddedSource } = this.options;
		// Everything a tap varies on has to reach the codegen cache key: module
		// hashes are taken before code generation, so the hook's own output cannot.
		const key = JSON.stringify([
			css,
			html,
			minimizerOptions,
			renderEmbeddedSource === undefined ? null : String(renderEmbeddedSource)
		]);

		// Webpack's own CSS and JSON minifiers stand behind the sample's renderer
		// for what it declines, as `htmlMinify` puts them behind a caller's.
		const builtin =
			require("../../lib/html/builtinEmbeddedRenderer").builtinEmbeddedRenderer();

		/** @type {EmbeddedSourceRenderer} */
		const renderer = (source, info) => {
			const answered =
				renderEmbeddedSource === undefined
					? undefined
					: renderEmbeddedSource(source, info);
			return answered === undefined ? builtin(source, info) : answered;
		};
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			// One tap per language pair — `info.type` says which arrived. Async on
			// purpose: a real minifier may only be loadable that way.
			compilation.hooks.renderEmbeddedSource.tapPromise(
				PLUGIN_NAME,
				async (source, { type, module }) => {
					// Nothing here needs awaiting; the await is what proves webpack waits.
					await Promise.resolve();
					if (type === CSS_TYPE) {
						return css
							? minifyCss(source, module, {
									// A `data:` url inside this sheet reaches the renderer too.
									renderEmbeddedSource,
									...minimizerOptions
								})
							: source;
					}
					if (type === HTML_TYPE && html) {
						const markup = source.source();
						// Answered as bytes, as a minifier working on buffers would: the
						// generator embedding this has to take either.
						return new RawSource(
							Buffer.from(
								new SourceProcessor(htmlLanguage).processSync(
									typeof markup === "string" ? markup : markup.toString("utf8"),
									{
										mode: "minify",
										// What the document itself embeds.
										renderEmbeddedSource: renderer,
										...minimizerOptions
									}
								).code,
								"utf8"
							)
						);
					}
					return source;
				}
			);
			compilation.hooks.embeddedSourceHash.tap(PLUGIN_NAME, (module, hash) => {
				hash.update(key);
			});
		});
	}
}

/**
 * @param {Source} source the stylesheet about to become a JS string literal
 * @param {Module} module the module it belongs to
 * @param {MinimizerOptions} options serializer options
 * @returns {Source} the minified source, or the original when nothing changed
 */
const minifyCss = (source, module, options) => {
	const { source: original, map: inputMap } = source.sourceAndMap();
	const text =
		typeof original === "string" ? original : original.toString("utf8");
	const name = module.identifier();
	// A map is asked for only when the input carried one: inventing one makes the
	// generator inline it as a base64 data URI, costing more than minifying saves.
	const { code, map } = new SourceProcessor(cssLanguage).processSync(
		text,
		inputMap
			? { mode: "minify", source: name, content: text, ...options }
			: { mode: "minify", ...options }
	);
	if (code === text) return source;
	return inputMap
		? new SourceMapSource(code, name, map, text, inputMap, true)
		: new RawSource(code);
};

module.exports = SampleEmbeddedMinifyPlugin;
