/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, RawSource, util } = require("webpack-sources");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const {
	makePathsAbsolute,
	toScriptSafeJsStringLiteral
} = require("../util/identifier");
const ModuleFilenameHelpers = require("./ModuleFilenameHelpers");
const SourceMapDevToolModuleOptionsPlugin = require("./SourceMapDevToolModuleOptionsPlugin");
const generateDebugId = require("./generateDebugId");

/** @import { RawSourceMap, Source } from "webpack-sources" */
/**
 * @import {
 * 	DevtoolNamespace,
 * 	DevtoolModuleFilenameTemplate
 * } from "../../declarations/WebpackOptions.js"
 */
/**
 * @import {
 * 	SourceMapDevToolPluginOptions,
 * 	Rules
 * } from "./SourceMapDevToolPlugin.js"
 */
/** @import Compiler from "../Compiler.js" */
/** @import { ModuleId } from "../graph/ChunkGraph.js" */

// A [fullhash] namespace must not retain a wrapper for every rebuild.
/** @type {WeakMap<Source, { namespace: string, source: Source }>} */
const cache = new WeakMap();

const devtoolWarning = new RawSource(`/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
`);

const PLUGIN_NAME = "EvalSourceMapDevToolPlugin";

class EvalSourceMapDevToolPlugin {
	/**
	 * Creates an instance of EvalSourceMapDevToolPlugin.
	 * @param {SourceMapDevToolPluginOptions | string=} inputOptions Options object
	 */
	constructor(inputOptions = {}) {
		/** @type {SourceMapDevToolPluginOptions} */
		let options;
		if (typeof inputOptions === "string") {
			options = {
				append: inputOptions
			};
		} else {
			options = inputOptions;
		}
		/** @type {string} */
		this.sourceMapComment =
			options.append && typeof options.append !== "function"
				? options.append
				: "//# sourceURL=[module]\n//# sourceMappingURL=[url]";
		/** @type {DevtoolModuleFilenameTemplate} */
		this.moduleFilenameTemplate =
			options.moduleFilenameTemplate ||
			"webpack://[namespace]/[resource-path]?[hash]";
		/** @type {DevtoolNamespace} */
		this.namespace = options.namespace || "";
		/** @type {SourceMapDevToolPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const options = this.options;
		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			const hooks = JavascriptModulesPlugin.getCompilationHooks(compilation);
			new SourceMapDevToolModuleOptionsPlugin(options).apply(compilation);
			const matchModule = ModuleFilenameHelpers.matchObject.bind(
				ModuleFilenameHelpers,
				options
			);
			hooks.renderModuleContent.tap(
				PLUGIN_NAME,
				(source, m, { chunk, runtimeTemplate, chunkGraph }) => {
					const namespace = compilation.getPath(this.namespace, {
						chunk
					});
					const cacheEntry = cache.get(source);
					if (cacheEntry !== undefined && cacheEntry.namespace === namespace) {
						return cacheEntry.source;
					}

					/**
					 * Returns result.
					 * @param {Source} r result
					 * @returns {Source} result
					 */
					const result = (r) => {
						cache.set(source, { namespace, source: r });
						return r;
					};

					const rootModule = m.getRootModule();
					if (!rootModule.is("normal") || !matchModule(rootModule.resource)) {
						return result(source);
					}

					/** @type {RawSourceMap} */
					let sourceMap;
					/** @type {string | Buffer} */
					let content;
					if (source.sourceAndMap) {
						const sourceAndMap = source.sourceAndMap(options);
						sourceMap = /** @type {RawSourceMap} */ (sourceAndMap.map);
						content = sourceAndMap.source;
					} else {
						sourceMap = /** @type {RawSourceMap} */ (source.map(options));
						content = source.source();
					}
					if (!sourceMap) {
						return result(source);
					}

					// Clone (flat) the sourcemap to ensure that the mutations below do not persist.
					sourceMap = { ...sourceMap };
					const context = compiler.context;
					const root = compiler.root;
					const cachedAbsolutify = makePathsAbsolute.bindContextCache(
						context,
						root
					);
					const modules = sourceMap.sources.map((source) => {
						if (!source.startsWith("webpack://")) return source;
						source = cachedAbsolutify(source.slice(10));
						const module = compilation.findModule(source);
						return module || source;
					});
					let moduleFilenames = modules.map((module) =>
						ModuleFilenameHelpers.createFilename(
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
						)
					);
					moduleFilenames = ModuleFilenameHelpers.replaceDuplicates(
						moduleFilenames,
						(filename, i, n) => {
							for (let j = 0; j < n; j++) filename += "*";
							return filename;
						}
					);
					sourceMap.sources = moduleFilenames;
					if (options.ignoreList) {
						const ignoreList = sourceMap.sources.reduce(
							/** @type {(acc: number[], sourceName: string, idx: number) => number[]} */ (
								(acc, sourceName, idx) => {
									const rule = /** @type {Rules} */ (options.ignoreList);
									if (ModuleFilenameHelpers.matchPart(sourceName, rule)) {
										acc.push(idx);
									}
									return acc;
								}
							),
							[]
						);
						if (ignoreList.length > 0) {
							sourceMap.ignoreList = ignoreList;
						}
					}

					if (options.noSources) {
						sourceMap.sourcesContent = undefined;
					}
					sourceMap.sourceRoot = options.sourceRoot || "";
					const moduleId =
						/** @type {ModuleId} */
						(chunkGraph.getModuleId(m));
					sourceMap.file =
						// A path names its file; a number or a hashed id gets an extension.
						typeof moduleId === "number" ||
						(typeof moduleId === "string" &&
							!moduleId.includes("/") &&
							!moduleId.includes("."))
							? `${moduleId}.js`
							: moduleId;

					if (options.debugIds) {
						// The id itself: `a` names `a.js`, as an id `a.js` does.
						sourceMap.debugId = generateDebugId(
							content,
							typeof moduleId === "string" ? moduleId : sourceMap.file
						);
					}

					const { codeGenerationResults } = compilation;
					if (options.scopes && codeGenerationResults) {
						// The clone above shares `names` with the source's own map, and
						// encoding appends to it.
						sourceMap.names = sourceMap.names ? [...sourceMap.names] : [];
						util.scopes.addScopesToSourceMap(sourceMap, (sourceIndex) => {
							const module = modules[sourceIndex];
							if (
								typeof module === "string" ||
								!codeGenerationResults.has(module, chunk.runtime)
							) {
								return;
							}
							return codeGenerationResults.getData(
								module,
								chunk.runtime,
								"importBindings"
							);
						});
					}

					const footer = `${this.sourceMapComment.replace(
						/\[url\]/g,
						`data:application/json;charset=utf-8;base64,${Buffer.from(
							JSON.stringify(sourceMap),
							"utf8"
						).toString("base64")}`
					)}\n//# sourceURL=webpack-internal:///${
						typeof moduleId === "number" ? moduleId : encodeURI(moduleId)
					}\n`; // workaround for chrome bug

					return result(
						new RawSource(
							`eval(${
								compilation.options.output.trustedTypes
									? `${RuntimeGlobals.createScript}(${toScriptSafeJsStringLiteral(
											`{${content + footer}\n}`
										)})`
									: toScriptSafeJsStringLiteral(`{${content + footer}\n}`)
							});`
						)
					);
				}
			);
			hooks.inlineInRuntimeBailout.tap(
				PLUGIN_NAME,
				() => "the eval-source-map devtool is used."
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
					(module, set, context) => {
						set.add(RuntimeGlobals.createScript);
					}
				);
			}
		});
	}
}

module.exports = EvalSourceMapDevToolPlugin;
