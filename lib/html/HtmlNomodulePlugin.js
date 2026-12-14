/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const Compilation = require("../Compilation");
const { getRawWebpackOptions } = require("../config/normalization");
const WebpackError = require("../errors/WebpackError");
const isDependencyKind = require("../graph/isDependencyKind");
const JavascriptModulesPlugin = require("../javascript/JavascriptModulesPlugin");
const { HTML_TYPE } = require("../module/ModuleSourceTypeConstants");
const HtmlGenerator = require("./HtmlGenerator");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Entrypoint from "../graph/Entrypoint.js" */
/** @import Dependency from "../graph/Dependency.js" */
/** @import NormalModule from "../module/NormalModule.js" */
/** @import Compiler from "../Compiler.js" */
/** @import { EntryDescription, Environment, WebpackOptions } from "../../declarations/WebpackOptions.js" */
/** @import { TemplatePath } from "../template/TemplatedPathPlugin.js" */

const PLUGIN_NAME = "HtmlNomodulePlugin";

// The extension a script's filename template ends in, `.legacy.js` in a fallback's.
const SCRIPT_EXTENSION_REGEXP = /\.m?js$/i;
const SCRIPT_FILE_REGEXP = /\.m?js(?:[?#]|$)/i;

// The flags a request starts with to skip configured loaders.
const LOADER_FLAGS_REGEXP = /^-?!+/;

// How many of the browsers without ES modules the warning names.
const LISTED_BROWSERS = 5;

// The browsers that run module scripts and `nomodule` ones alike.
const SAFARI_RUNS_BOTH_REGEXP = /^(?:safari 10\.1|ios_saf 10\.3)$/;

/**
 * The edition of JavaScript the fallback's browsers read, as its environment
 * says, or undefined when they read ES2020, past which it tells no more.
 * @param {Environment} environment `output.environment` of the fallback build
 * @returns {5 | 2015 | 2017 | undefined} the edition
 */
const getEcmaVersion = (environment) => {
	if (!environment.arrowFunction || !environment.const) return 5;
	if (!environment.asyncFunction) return 2015;
	if (!environment.optionalChaining || !environment.bigIntLiteral) return 2017;
	return undefined;
};

/**
 * The first syntax in a fallback file its browsers can't parse.
 * @param {string} code the file's code
 * @param {5 | 2015 | 2017} ecmaVersion the edition its browsers read
 * @returns {string | undefined} the parse error, or undefined when it parses
 */
const findUnsupportedSyntax = (code, ecmaVersion) => {
	const { parseProgram, takeParsedTree } =
		require("../javascript/syntax").parser;

	try {
		parseProgram(code, 0, { ecmaVersion, sourceType: "script" });
	} catch (err) {
		return /** @type {Error} */ (err).message;
	}
	/** @type {import("../javascript/syntax-parser").SyntaxTree} */ (
		takeParsedTree()
	).release();
	return undefined;
};

/**
 * The filename template of a fallback file: the module build's own, ending
 * in `.legacy.js`, so the two builds never write the same file.
 * @param {TemplatePath} template the module build's template
 * @returns {TemplatePath} the fallback's
 */
const toFallbackFilename = (template) => {
	if (typeof template === "function") {
		return (pathData, assetInfo) =>
			/** @type {string} */ (toFallbackFilename(template(pathData, assetInfo)));
	}
	const queryStart = template.indexOf("?");
	const path = queryStart < 0 ? template : template.slice(0, queryStart);
	const query = queryStart < 0 ? "" : template.slice(queryStart);
	return `${path.replace(SCRIPT_EXTENSION_REGEXP, "")}.legacy.js${query}`;
};

/**
 * The chunks of an entrypoint in the order their classic scripts go: the
 * runtime first and the entry chunk last.
 * @param {Entrypoint} entrypoint the entrypoint
 * @returns {Chunk[]} its chunks
 */
const getChunksInScriptOrder = (entrypoint) => {
	const runtimeChunk = entrypoint.getRuntimeChunk();
	const entryChunk = entrypoint.getEntrypointChunk();
	/** @type {Set<Chunk>} */
	const chunks = new Set();
	if (runtimeChunk) chunks.add(runtimeChunk);
	for (const chunk of entrypoint.chunks) {
		if (chunk !== entryChunk) chunks.add(chunk);
	}
	chunks.add(entryChunk);
	return [...chunks];
};

/**
 * The entry a page's module script loads, for a dependency of the page.
 * @param {Dependency} dep a dependency of the page
 * @param {Compilation} compilation the compilation
 * @returns {string | undefined} the entry, or undefined when it is no module script
 */
const getModuleScriptEntry = (dep, compilation) => {
	if (isDependencyKind(dep, "html-entry")) {
		return (dep.elementKind === "script-module" || dep.tagIsNative) &&
			HtmlGenerator.isModuleScript(dep.elementKind, compilation)
			? dep.entryName
			: undefined;
	}
	if (isDependencyKind(dep, "html-inline-script")) {
		return !dep.removeRange &&
			!dep.foreignContent &&
			HtmlGenerator.isModuleScript(dep.category, compilation)
			? dep.entryName
			: undefined;
	}
	return undefined;
};

/**
 * The request the fallback build bundles for an entry's module: its resolved
 * file with the loaders its request names inline, which the build's rules add to.
 * @param {NormalModule} module the entry's module
 * @param {Dependency} dep the entry dependency
 * @returns {string} the request
 */
const getFallbackRequest = (module, dep) => {
	const flags = LOADER_FLAGS_REGEXP.exec(
		/** @type {{ request?: string }} */ (dep).request || ""
	);
	return `${flags ? flags[0] : ""}${module.userRequest}`;
};

/**
 * Builds a classic script for each module script of a page, in a second build
 * made from the same configuration, and adds it as `<script nomodule>`.
 */
class HtmlNomodulePlugin {
	/**
	 * @param {object} options options
	 * @param {string[]} options.legacyBrowsers the browsers without ES modules
	 * @param {string[]} options.modernBrowsers the browsers with them
	 * @param {boolean} options.implicit `output.html.nomodule` is unset, so the build warns
	 */
	constructor({ legacyBrowsers, modernBrowsers, implicit }) {
		this.legacyBrowsers = legacyBrowsers;
		// Safari 10.1 and iOS 10.3 run both builds unless the page stops them.
		this.safariFix = modernBrowsers.some((browser) =>
			SAFARI_RUNS_BOTH_REGEXP.test(browser)
		);
		this.implicit = implicit;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		/** @type {Compiler | undefined} */
		let fallbackCompiler;
		// What the fallback build bundles, read by its entry option each time it runs.
		/** @type {Record<string, EntryDescription>} */
		let fallbackEntries = {};

		/**
		 * The fallback build's compiler, made once and kept for its cache.
		 * @returns {Compiler | undefined} the compiler, or undefined when the options are unknown
		 */
		const getFallbackCompiler = () => {
			if (fallbackCompiler !== undefined) return fallbackCompiler;
			const options = getRawWebpackOptions(compiler);
			if (options === undefined) return undefined;
			const outputOptions = compiler.options.output;
			const { cache } = options;

			const webpack = require("../webpack");

			fallbackCompiler = /** @type {Compiler} */ (
				webpack(
					/** @type {WebpackOptions} */ ({
						...options,
						name: options.name ? `${options.name}-nomodule` : "nomodule",
						entry: () => fallbackEntries,
						dependencies: undefined,
						watch: false,
						cache:
							typeof cache === "object" && cache.type === "filesystem"
								? { ...cache, name: `${cache.name || "default"}-nomodule` }
								: cache,
						output: {
							...options.output,
							module: false,
							chunkFormat: "array-push",
							chunkLoading: "jsonp",
							filename: toFallbackFilename(
								/** @type {TemplatePath} */ (outputOptions.filename)
							),
							chunkFilename: toFallbackFilename(
								/** @type {TemplatePath} */ (outputOptions.chunkFilename)
							),
							library: undefined,
							clean: false,
							// it builds scripts only, so no page and no fallback of its own
							html: false
						}
					})
				)
			);
			fallbackCompiler.inputFileSystem = compiler.inputFileSystem;
			fallbackCompiler.intermediateFileSystem = compiler.intermediateFileSystem;
			return fallbackCompiler;
		};

		compiler.hooks.shutdown.tapAsync(PLUGIN_NAME, (callback) => {
			if (fallbackCompiler === undefined) return callback();
			fallbackCompiler.close(callback);
		});

		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const { files, chunks: fileChunks } = HtmlGenerator.enableNomodule(
				compilation,
				this.safariFix
			);
			/** @type {Compilation | undefined} */
			let fallbackCompilation;

			// Chunks and their filename templates exist by now, and pages are
			// rendered only after it, once the fallback files are known.
			compilation.hooks.optimizeTree.tapAsync(
				PLUGIN_NAME,
				(chunks, modules, callback) => {
					const { chunkGraph, moduleGraph } = compilation;
					/** @type {Record<string, EntryDescription>} */
					const entries = {};
					for (const module of compilation.modules) {
						if (
							!module.is("html") ||
							chunkGraph.getNumberOfModuleChunks(module) === 0 ||
							!chunkGraph.getModuleSourceTypes(module).has(HTML_TYPE)
						) {
							continue;
						}
						for (const dep of module.presentationalDependencies || []) {
							const entryName = getModuleScriptEntry(dep, compilation);
							if (entryName === undefined || entries[entryName]) continue;
							const entrypoint = compilation.entrypoints.get(entryName);
							const entryData = compilation.entries.get(entryName);
							if (!entrypoint || !entryData) continue;
							// a run of inline scripts shares one entry, each body a dependency
							/** @type {string[]} */
							const imports = [];
							for (const entryDep of entryData.dependencies) {
								const entryModule = moduleGraph.getModule(entryDep);
								if (!entryModule || !entryModule.is("normal")) continue;
								imports.push(getFallbackRequest(entryModule, entryDep));
							}
							if (imports.length === 0) continue;
							entries[entryName] = {
								import: imports,
								filename: toFallbackFilename(
									/** @type {TemplatePath} */ (
										JavascriptModulesPlugin.getChunkFilenameTemplate(
											entrypoint.getEntrypointChunk(),
											compilation.outputOptions
										)
									)
								),
								layer: entryData.options.layer,
								dependOn: entryData.options.dependOn
							};
						}
					}
					// A page's scripts share the runtime of their run's first one, as in the
					// module build, unless that one has no fallback.
					for (const entry of Object.values(entries)) {
						if (entry.dependOn === undefined) continue;
						const dependOn = /** @type {string[]} */ (entry.dependOn).filter(
							(name) => entries[name] !== undefined
						);
						entry.dependOn = dependOn.length > 0 ? dependOn : undefined;
					}
					if (Object.keys(entries).length === 0) return callback();

					if (this.implicit) {
						const listed = this.legacyBrowsers.slice(0, LISTED_BROWSERS);
						const more = this.legacyBrowsers.length - listed.length;
						compilation.warnings.push(
							new WebpackError(
								`The browserslist targets include browsers without ES modules (${listed.join(
									", "
								)}${more > 0 ? ` and ${more} more` : ""}), so webpack also builds a classic script for each \`<script type="module">\`, loaded with \`<script nomodule>\`. Set \`output.html.nomodule: true\` to keep it, or \`false\` to output ES modules only.`
							)
						);
					}

					const fallback = getFallbackCompiler();
					if (fallback === undefined) return callback();
					fallbackEntries = entries;
					// It reads what changed in a watch run the way this build does.
					fallback.fsStartTime = compiler.fsStartTime;
					fallback.fileTimestamps = compiler.fileTimestamps;
					fallback.contextTimestamps = compiler.contextTimestamps;
					fallback.modifiedFiles = compiler.modifiedFiles;
					fallback.removedFiles = compiler.removedFiles;
					fallback.cache.endIdle((err) => {
						if (err) return callback(err);
						fallback.compile((err, built) => {
							fallback.cache.beginIdle();
							if (err) return callback(err);
							const result = /** @type {Compilation} */ (built);
							fallbackCompilation = result;
							compilation.children.push(result);
							compilation.fileDependencies.addAll(result.fileDependencies);
							compilation.contextDependencies.addAll(
								result.contextDependencies
							);
							compilation.missingDependencies.addAll(
								result.missingDependencies
							);
							compilation.buildDependencies.addAll(result.buildDependencies);
							for (const name of Object.keys(entries)) {
								const entrypoint = result.entrypoints.get(name);
								if (!entrypoint) continue;
								/** @type {string[]} */
								const scripts = [];
								for (const chunk of getChunksInScriptOrder(entrypoint)) {
									for (const file of chunk.files) {
										if (!SCRIPT_FILE_REGEXP.test(file)) continue;
										scripts.push(file);
										fileChunks.set(file, chunk);
									}
								}
								files.set(name, scripts);
							}
							// webpack writes its runtime for these browsers, but leaves
							// the code it bundles as written: a loader transpiles that
							const ecmaVersion = getEcmaVersion(
								result.outputOptions.environment
							);
							// every script, those loaded later too
							for (const chunk of ecmaVersion === undefined
								? []
								: result.chunks) {
								for (const file of chunk.files) {
									if (!SCRIPT_FILE_REGEXP.test(file)) continue;
									const asset = result.getAsset(file);
									if (asset === undefined) continue;
									const code = asset.source.source();
									if (typeof code !== "string") continue;
									const error = findUnsupportedSyntax(
										code,
										/** @type {5 | 2015 | 2017} */ (ecmaVersion)
									);
									if (error === undefined) continue;
									compilation.warnings.push(
										new WebpackError(
											`The \`nomodule\` fallback ${file} uses syntax the browsers without ES modules can't parse: ${error}. Have a loader such as babel-loader or swc-loader transpile the code for them.`
										)
									);
								}
							}
							callback();
						});
					});
				}
			);

			// Added once this build wrote its own, which win over the same file
			// written by both - an asset or a stylesheet.
			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					if (fallbackCompilation === undefined) return;
					// The page links the stylesheets its scripts start with already;
					// those the fallback loads later it loads under its own names.
					/** @type {Set<string>} */
					const linked = new Set();
					for (const chunk of fallbackCompilation.chunks) {
						if (!chunk.canBeInitial()) continue;
						for (const file of chunk.files) {
							if (!SCRIPT_FILE_REGEXP.test(file)) linked.add(file);
						}
					}
					for (const {
						name,
						source,
						info
					} of fallbackCompilation.getAssets()) {
						if (linked.has(name)) continue;
						const existing = compilation.getAsset(name);
						if (existing === undefined) {
							compilation.emitAsset(name, source, info);
						} else if (
							SCRIPT_FILE_REGEXP.test(name) &&
							existing.source.buffer().compare(source.buffer()) !== 0
						) {
							// a page would load the module build's file as its fallback
							compilation.errors.push(
								new WebpackError(
									`The \`nomodule\` fallback ${name} has the name of a file the module build writes. Rename the entry or change \`output.filename\` so the two differ.`
								)
							);
						}
					}
				}
			);
		});
	}
}

module.exports = HtmlNomodulePlugin;
