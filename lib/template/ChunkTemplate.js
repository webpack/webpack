/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const { deprecate } = require("../util/deprecation");

/** @import { Tap, IfSet } from "tapable" */
/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	OutputNormalizedWithDefaults as OutputOptions
 * } from "../config/defaults.js"
 */
/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation, { ChunkHashContext } from "../Compilation.js" */
/** @import ModuleTemplate from "./ModuleTemplate.js" */
/** @import { RenderContext } from "../javascript/JavascriptModulesPlugin.js" */
/** @import { RenderManifestEntry, RenderManifestOptions } from "./Template.js" */
/** @import Hash from "../util/Hash.js" */

const getOutputOptions = deprecate(
	/**
	 * Returns output options.
	 * @this {ChunkTemplate}
	 * @returns {OutputOptions} output options
	 */
	function outputOptions() {
		return this._compilation.options.output;
	},
	"ChunkTemplate.outputOptions is deprecated (use Compilation.options.output instead)",
	"DEP_WEBPACK_CHUNK_TEMPLATE_OUTPUT_OPTIONS"
);

// TODO in the next major release: remove this class
class ChunkTemplate {
	/**
	 * Creates an instance of ChunkTemplate.
	 * @param {OutputOptions} outputOptions unused, `compilation.options.output` is read instead
	 * @param {Compilation} compilation the compilation
	 */
	constructor(outputOptions, compilation) {
		/** @type {Compilation} */
		this._compilation = compilation;
		this.hooks = Object.freeze({
			renderManifest: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(renderManifestEntries: RenderManifestEntry[], renderManifestOptions: RenderManifestOptions) => RenderManifestEntry[]} fn function
					 */
					(options, fn) => {
						compilation.hooks.renderManifest.tap(
							options,
							(entries, options) => {
								if (options.chunk.hasRuntime()) return entries;
								return fn(entries, options);
							}
						);
					},
					"ChunkTemplate.hooks.renderManifest is deprecated (use Compilation.hooks.renderManifest instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_RENDER_MANIFEST"
				)
			},
			modules: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, moduleTemplate: ModuleTemplate, renderContext: RenderContext) => Source} fn function
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderChunk.tap(options, (source, renderContext) =>
							fn(source, compilation.moduleTemplates.javascript, renderContext)
						);
					},
					"ChunkTemplate.hooks.modules is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderChunk instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_MODULES"
				)
			},
			render: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, moduleTemplate: ModuleTemplate, renderContext: RenderContext) => Source} fn function
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).renderChunk.tap(options, (source, renderContext) =>
							fn(source, compilation.moduleTemplates.javascript, renderContext)
						);
					},
					"ChunkTemplate.hooks.render is deprecated (use JavascriptModulesPlugin.getCompilationHooks().renderChunk instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_RENDER"
				)
			},
			renderWithEntry: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(source: Source, chunk: Chunk) => Source} fn function
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(compilation).render.tap(
							options,
							(source, renderContext) => {
								if (
									renderContext.chunkGraph.getNumberOfEntryModules(
										renderContext.chunk
									) === 0 ||
									renderContext.chunk.hasRuntime()
								) {
									return source;
								}
								return fn(source, renderContext.chunk);
							}
						);
					},
					"ChunkTemplate.hooks.renderWithEntry is deprecated (use JavascriptModulesPlugin.getCompilationHooks().render instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_RENDER_WITH_ENTRY"
				)
			},
			hash: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(hash: Hash) => void} fn function
					 */
					(options, fn) => {
						compilation.hooks.fullHash.tap(options, fn);
					},
					"ChunkTemplate.hooks.hash is deprecated (use Compilation.hooks.fullHash instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_HASH"
				)
			},
			hashForChunk: {
				tap: deprecate(
					/**
					 * Handles the callback logic for this hook.
					 * @template AdditionalOptions
					 * @param {string | Tap & IfSet<AdditionalOptions>} options options
					 * @param {(hash: Hash, chunk: Chunk, chunkHashContext: ChunkHashContext) => void} fn function
					 */
					(options, fn) => {
						JavascriptModulesPlugin.getCompilationHooks(
							compilation
						).chunkHash.tap(options, (chunk, hash, context) => {
							if (chunk.hasRuntime()) return;
							fn(hash, chunk, context);
						});
					},
					"ChunkTemplate.hooks.hashForChunk is deprecated (use JavascriptModulesPlugin.getCompilationHooks().chunkHash instead)",
					"DEP_WEBPACK_CHUNK_TEMPLATE_HASH_FOR_CHUNK"
				)
			}
		});
	}

	/**
	 * Returns output options.
	 * @deprecated Use Compilation.options.output instead
	 * @returns {OutputOptions} output options
	 */
	get outputOptions() {
		return getOutputOptions.call(this);
	}
}

module.exports = ChunkTemplate;
