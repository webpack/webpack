/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, RawSource } = require("webpack-sources");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { toScriptSafeJsStringLiteral } = require("../util/identifier");
const ModuleFilenameHelpers = require("./ModuleFilenameHelpers");

/** @import { Source } from "webpack-sources" */
/**
 * @import {
 * 	DevtoolNamespace,
 * 	DevtoolModuleFilenameTemplate
 * } from "../../declarations/WebpackOptions.js"
 */
/** @import Compiler from "../Compiler.js" */

// A [fullhash] namespace must not retain a wrapper for every rebuild.
/** @type {WeakMap<Source, { namespace: string, source: Source }>} */
const cache = new WeakMap();

const CLEAR_SOURCE_COPIES = { maps: false, source: true };

const devtoolWarning = new RawSource(`/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
`);

/**
 * Defines the eval dev tool module plugin options type used by this module.
 * @typedef {object} EvalDevToolModulePluginOptions
 * @property {DevtoolNamespace=} namespace namespace
 * @property {string=} sourceUrlComment source url comment
 * @property {DevtoolModuleFilenameTemplate=} moduleFilenameTemplate module filename template
 */

const PLUGIN_NAME = "EvalDevToolModulePlugin";

class EvalDevToolModulePlugin {
	/**
	 * Creates an instance of EvalDevToolModulePlugin.
	 * @param {EvalDevToolModulePluginOptions=} options options
	 */
	constructor(options = {}) {
		/** @type {DevtoolNamespace} */
		this.namespace = options.namespace || "";
		/** @type {string} */
		this.sourceUrlComment = options.sourceUrlComment || "\n//# sourceURL=[url]";
		/** @type {DevtoolModuleFilenameTemplate} */
		this.moduleFilenameTemplate =
			options.moduleFilenameTemplate ||
			"webpack://[namespace]/[resourcePath]?[loaders]";
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);
			// Shared across modules to avoid clearing shared subtrees repeatedly.
			/** @type {WeakSet<Source>} */
			const clearCacheVisited = new WeakSet();
			hooks.renderModuleContent.tap(
				PLUGIN_NAME,
				(source, module, { chunk, runtimeTemplate, chunkGraph }) => {
					const namespace = compilation.getPath(this.namespace, {
						chunk
					});
					const cacheEntry = cache.get(source);
					if (cacheEntry !== undefined && cacheEntry.namespace === namespace) {
						return cacheEntry.source;
					}
					if (module.is("external")) {
						cache.set(source, { namespace, source });
						return source;
					}
					const content = source.source();
					const str = ModuleFilenameHelpers.createFilename(
						module,
						{
							moduleFilenameTemplate: this.moduleFilenameTemplate,
							namespace
						},
						{
							requestShortener: runtimeTemplate.requestShortener,
							chunkGraph,
							hashFunction: compilation.options.output.hashFunction,
							hashDigest: compilation.options.output.hashDigest,
							hashSalt: compilation.options.output.hashSalt
						}
					);
					const footer = `\n${this.sourceUrlComment.replace(
						/\[url\]/g,
						encodeURI(str)
							.replace(/%2F/g, "/")
							.replace(/%20/g, "_")
							.replace(/%5E/g, "^")
							.replace(/%5C/g, "\\")
							.replace(/^\//, "")
					)}`;
					const result = new RawSource(
						`eval(${
							compilation.options.output.trustedTypes
								? `${RuntimeGlobals.createScript}(${toScriptSafeJsStringLiteral(
										`{${content + footer}\n}`
									)})`
								: toScriptSafeJsStringLiteral(`{${content + footer}\n}`)
						});`
					);
					cache.set(source, { namespace, source: result });
					// WHY: reading `source.source()` above caches the flattened module
					// text. The wrapper replaces it for this render, and hashing ran
					// before this; another namespace may read the source again. Clearing is
					// a memory hint, so the worst case is re-flattening on a later read.
					// Feature-detected, since `clearCache` landed in webpack-sources 3.5
					// and a third-party plugin may hand us an older `Source`.
					if (typeof source.clearCache === "function") {
						source.clearCache(
							CLEAR_SOURCE_COPIES,
							clearCacheVisited.has(source) ? undefined : clearCacheVisited
						);
					}
					return result;
				}
			);
			hooks.inlineInRuntimeBailout.tap(
				PLUGIN_NAME,
				() => "the eval devtool is used."
			);
			hooks.render.tap(
				PLUGIN_NAME,
				(source) => new ConcatSource(devtoolWarning, source)
			);
			hooks.chunkHash.tap(PLUGIN_NAME, (chunk, hash) => {
				hash.update(PLUGIN_NAME);
				hash.update("2");
			});
			if (compilation.options.output.trustedTypes) {
				compilation.hooks.additionalModuleRuntimeRequirements.tap(
					PLUGIN_NAME,
					(module, set, _context) => {
						set.add(RuntimeGlobals.createScript);
					}
				);
			}
		});
	}
}

module.exports = EvalDevToolModulePlugin;
