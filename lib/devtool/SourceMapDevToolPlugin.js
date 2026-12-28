/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, RawSource, util } = require("webpack-sources");
const Compilation = require("../Compilation");
const { dirname, relative } = require("../fs/fs");
const ProgressPlugin = require("../logging/ProgressPlugin");
const { getPresentKinds } = require("../template/TemplatedPathPlugin");
const asyncLib = require("../util/async");
const createHash = require("../util/createHash");
const {
	QUERY_OR_FRAGMENT_DELIMITER_REGEXP,
	makePathsAbsolute,
	toFileUrl
} = require("../util/identifier");
const memoize = require("../util/memoize");
const nonNumericOnlyHash = require("../util/nonNumericOnlyHash");
const { isSourceEqual } = require("../util/source");
const ModuleFilenameHelpers = require("./ModuleFilenameHelpers");
const SourceMapDevToolModuleOptionsPlugin = require("./SourceMapDevToolModuleOptionsPlugin");
const generateDebugId = require("./generateDebugId");
const { stringifySourcesContent } = require("./stringifySourcesContent");

const getAsCloneable = memoize(() => require("../worker/protocol").asCloneable);

/** @import { MapOptions, Source, RawSourceMap } from "webpack-sources" */
/**
 * @import {
 * 	DevtoolNamespace,
 * 	DevtoolModuleFilenameTemplate,
 * 	DevtoolFallbackModuleFilenameTemplate
 * } from "../../declarations/WebpackOptions.js"
 */
/** @typedef {InstanceType<typeof import("../cache/CacheFacade.js").ItemCacheFacade>} ItemCacheFacade */
/** @import Chunk from "../graph/Chunk.js" */
/** @import { Asset, AssetInfo, PathData } from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Module from "../module/Module.js" */
/**
 * @import {
 * 	TemplatePath as SourceMappingURLComment, TemplatePathFn
 * } from "../template/TemplatedPathPlugin.js"
 */
/** @import { OutputFileSystem } from "../fs/fs.js" */

/**
 * @inline
 * @minLength 1
 * @absolutePath false
 * @typedef {string} NonEmptyRelativePath
 */

/**
 * @inline
 * @minLength 1
 * @typedef {string} NonEmptyString
 */

/**
 * A rule condition.
 * @inline
 * @typedef {Rule} RulesBranch1Item
 */

/**
 * Append no SourceMap comment to the bundle, but still generate SourceMaps.
 * @inline
 * @typedef {(false | null)} SourceMapDevToolPluginOptionsAppendBranch1
 */

/** @import { ModuleFilenameTemplateFunction, MatcherFn } from "./ModuleFilenameHelpers.js" */

/**
 * Custom function generating the identifier.
 * @inline
 * @instanceof Function
 * @typeOnly
 * @tsType import('./ModuleFilenameHelpers').ModuleFilenameTemplateFunction
 * @typedef {ModuleFilenameTemplateFunction} SourceMapDevToolPluginOptionsFallbackModuleFilenameTemplateBranch2
 */

/**
 * Disable separate SourceMap file and inline SourceMap as DataUrl.
 * @inline
 * @typedef {(false | null)} SourceMapDevToolPluginOptionsFilenameBranch1
 */

/**
 * Custom function generating the identifier.
 * @inline
 * @instanceof Function
 * @typeOnly
 * @tsType import('./ModuleFilenameHelpers').ModuleFilenameTemplateFunction
 * @typedef {ModuleFilenameTemplateFunction} SourceMapDevToolPluginOptionsModuleFilenameTemplateBranch2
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
 * Condition used to match resource (string, RegExp or Function).
 * @typedef {RegExp | NonEmptyString | RuleGlob | MatcherFn} Rule
 */

/**
 * One or multiple conditions used to match resource.
 * @typedef {RulesBranch1Item[] | Rule} Rules
 */

/**
 * Emit the 'scopes' field, which tells a debugger the generated expression each imported ESM binding reads, so it resolves under the name the source uses.
 * @since 5.112.0
 * @inline
 * @typedef {boolean} SourceMapDevToolPluginOptionsScopes
 */

/**
 * @schema plugins/SourceMapDevToolPlugin
 * @typedef {object} SourceMapDevToolPluginOptions
 * @property {SourceMapDevToolPluginOptionsAppendBranch1 | NonEmptyString | TemplatePathFn=} append Appends the given value to the original asset. Usually the #sourceMappingURL comment. [url] is replaced with a URL to the source map file. false disables the appending.
 * @property {boolean=} columns Indicates whether column mappings should be used (defaults to true).
 * @property {boolean=} debugIds Emit debug IDs into source and SourceMap.
 * @property {Rules=} exclude Exclude modules that match the given value from source map generation.
 * @property {NonEmptyString | SourceMapDevToolPluginOptionsFallbackModuleFilenameTemplateBranch2=} fallbackModuleFilenameTemplate Generator string or function to create identifiers of modules for the 'sources' array in the SourceMap used only if 'moduleFilenameTemplate' would result in a conflict.
 * @property {string=} fileContext Path prefix to which the [file] placeholder is relative to.
 * @property {SourceMapDevToolPluginOptionsFilenameBranch1 | NonEmptyRelativePath=} filename Defines the output filename of the SourceMap (will be inlined if no value is provided).
 * @property {Rules=} ignoreList Decide whether to ignore source files that match the specified value in the SourceMap.
 * @property {Rules=} include Include source maps for module paths that match the given value.
 * @property {boolean=} module Indicates whether SourceMaps from loaders should be used (defaults to true).
 * @property {NonEmptyString | SourceMapDevToolPluginOptionsModuleFilenameTemplateBranch2=} moduleFilenameTemplate Generator string or function to create identifiers of modules for the 'sources' array in the SourceMap.
 * @property {string=} namespace Namespace prefix to allow multiple webpack roots in the devtools.
 * @property {boolean=} noSources Omit the 'sourceContents' array from the SourceMap.
 * @property {string=} publicPath Provide a custom public path for the SourceMapping comment.
 * @property {SourceMapDevToolPluginOptionsScopes=} scopes
 * @property {string=} sourceRoot Provide a custom value for the 'sourceRoot' property in the SourceMap.
 * @property {Rules=} test Include source maps for modules based on their extension (defaults to .js and .css).
 */

/**
 * Defines the source map task type used by this module.
 * @typedef {object} SourceMapTask
 * @property {AssetInfo} assetInfo
 * @property {(string | Module)[]} modules
 * @property {string} namespace the filled in `namespace` of the file
 * @property {string} source
 * @property {string} file
 * @property {RawSourceMap} sourceMap
 * @property {Source} mapSource the Source instance whose `sourceAndMap` we called (the current asset or, when its map was already stripped, the pinned original from `originalSources`) - what `clearCache` should target
 * @property {ItemCacheFacade} cacheItem cache item
 */

/**
 * The assets a cached source map run emitted, keyed by filename.
 * @typedef {object} SourceMapCacheEntry
 * @property {Record<string, Source>} assets
 * @property {Record<string, AssetInfo | undefined>} assetsInfo
 */

const METACHARACTERS_REGEXP = /[-[\]\\/{}()*+?.^$|]/g;
const CSS_AND_JS_MODULE_EXTENSIONS_REGEXP = /\.((c|m)?js|css)($|\?)/i;
// The written file ends at the first `?` or `#`, so its extension decides; a
// file without a JS or CSS one is CSS when the whole name ends in `.css`.
const PATH_EXTENSION_DETECT_REGEXP = /^[^?#]*\.((?:c|m)?js|css)(?:[?#]|$)/i;
const CSS_EXTENSION_DETECT_REGEXP = /\.css(?:$|\?)/i;
const MAP_URL_COMMENT_REGEXP = /\[map\]/g;
const URL_COMMENT_REGEXP = /\[url\]/g;
const URL_FORMATTING_REGEXP = /^\n\/\/(.*)$/;
const URL_COMMENT_END_REGEXP = /\*\/|[\n\r\u2028\u2029]/g;

/**
 * Percent-encodes line terminators and comment ends that would close the comment around a source map url.
 * @param {string} url source map url
 * @returns {string} url that stays inside the comment
 */
const encodeSourceMappingUrl = (url) =>
	url.replace(URL_COMMENT_END_REGEXP, (match) =>
		match === "*/" ? "%2A/" : encodeURIComponent(match)
	);

const APPEND_PLACEHOLDER_REGEXP = /\[\\*[\w:]+\\*\]/g;

/**
 * Fills the placeholders of an `append` template one at a time, so a
 * substituted value (e.g. a chunk name) cannot end the comment it is in.
 * @param {Compilation} compilation compilation
 * @param {SourceMappingURLComment} template append template
 * @param {PathData} data path data
 * @returns {string} the comment to append
 */
const renderSourceMappingURLComment = (compilation, template, data) => {
	const pathData = { hash: compilation.hash, ...data };
	const str = typeof template === "function" ? template(pathData) : template;
	return str.replace(APPEND_PLACEHOLDER_REGEXP, (placeholder) =>
		encodeSourceMappingUrl(compilation.getPath(placeholder, pathData))
	);
};

/**
 * Escapes regular expression metacharacters
 * @param {string} str String to quote
 * @returns {string} Escaped string
 */
const quoteMeta = (str) => str.replace(METACHARACTERS_REGEXP, "\\$&");

/**
 * Compilation-scoped registry of original asset sources for multi-plugin
 * cooperation. The first SourceMapDevToolPlugin instance to see a file pins a
 * reference to the asset's still-unwrapped {@link Source} object; later
 * instances whose `asset.source.sourceAndMap()` would now return `null` (the
 * earlier instance replaced the asset with a `RawSource`) can re-extract the
 * map from this pinned reference. We keep the registry on a module-scoped
 * `WeakMap` so the entries are reclaimed automatically when the compilation
 * itself becomes unreachable; we never store anything on the compilation
 * object directly.
 *
 * Stashing the `Source` object itself rather than an extracted map keeps the
 * fast path free of cloning and source-map serialization work - the
 * extraction only happens if a subsequent plugin actually needs the map.
 * @type {WeakMap<Compilation, Map<string, Source>>}
 */
const originalSourceRegistry = new WeakMap();

/**
 * Returns (creating if necessary) the per-compilation registry of original
 * asset {@link Source} objects.
 * @param {Compilation} compilation compilation
 * @returns {Map<string, Source>} registry
 */
const getOriginalSourceRegistry = (compilation) => {
	let registry = originalSourceRegistry.get(compilation);
	if (registry === undefined) {
		registry = new Map();
		originalSourceRegistry.set(compilation, registry);
	}
	return registry;
};

/**
 * Pins a source as the original of its asset, for later instances to recover
 * its map from, unless a source that has a map is pinned already.
 * @param {Map<string, Source>} registry compilation-scoped original-source registry
 * @param {string} file file name
 * @param {Source} source the source to pin
 * @returns {void}
 */
const pinOriginal = (registry, file, source) => {
	const pinned = registry.get(file);
	if (pinned === undefined || (pinned !== source && pinned.map({}) === null)) {
		registry.set(file, source);
	}
};

/**
 * Extracts source and source map from a Source object, falling back to a
 * registered original source for assets that another SourceMapDevToolPlugin
 * instance has already wrapped (whose internal map is now `null`).
 *
 * The returned source is read from the asset as it currently stands - that way
 * any `sourceMappingURL` comments appended by earlier plugin instances survive
 * - while the map is taken from the pinned original Source when the current
 * one no longer carries it. `mapSource` identifies which Source instance was
 * actually queried for the map (the current asset, or the pinned original);
 * that's the one whose internal caches the caller should release.
 * @param {string} file file name
 * @param {Source} asset source object as currently held by the compilation
 * @param {MapOptions} options map extraction options
 * @param {Map<string, Source>} registry compilation-scoped original-source registry
 * @returns {{ source: string, sourceMap: RawSourceMap, mapSource: Source } | undefined} extracted pair or `undefined` when no map is recoverable
 */
const extractSourceAndMap = (file, asset, options, registry) => {
	/** @type {string | Buffer} */
	let source;
	/** @type {null | RawSourceMap} */
	let sourceMap;
	if (asset.sourceAndMap) {
		const sourceAndMap = asset.sourceAndMap(options);
		source = sourceAndMap.source;
		sourceMap = sourceAndMap.map;
	} else {
		source = asset.source();
		sourceMap = asset.map(options);
	}
	// Bail before touching the registry if we can't return a usable string
	// source - pinning a non-string-producing asset would only waste the slot.
	if (typeof source !== "string") return;
	if (sourceMap) {
		// The current asset still owns the original map - pin a reference so
		// that a later plugin instance (which will see a rewrapped asset
		// without a map) can recover it on demand.
		pinOriginal(registry, file, asset);
		return { source, sourceMap, mapSource: asset };
	}
	// The current asset, typically a `RawSource` an earlier instance left, has no
	// internal map, so re-extract one from the pinned original. `source` still
	// comes from the current asset, preserving any wrappers it gained.
	const original = registry.get(file);
	if (!original) return;
	sourceMap = original.sourceAndMap
		? original.sourceAndMap(options).map
		: original.map(options);
	if (!sourceMap) return;
	return { source, sourceMap, mapSource: original };
};

/**
 * Creating {@link SourceMapTask} for given file
 * @param {string} file current compiled file
 * @param {Source} asset the asset
 * @param {AssetInfo} assetInfo the asset info
 * @param {MapOptions} options source map options
 * @param {Compilation} compilation compilation instance
 * @param {ItemCacheFacade} cacheItem cache item
 * @param {Map<string, Source>} registry compilation-scoped original-source registry
 * @param {string} namespace the filled in `namespace` of the file
 * @returns {SourceMapTask | undefined} created task instance or `undefined`
 */
const getTaskForFile = (
	file,
	asset,
	assetInfo,
	options,
	compilation,
	cacheItem,
	registry,
	namespace
) => {
	const extracted = extractSourceAndMap(file, asset, options, registry);
	if (!extracted) return;
	const { source, sourceMap, mapSource } = extracted;
	const context = compilation.options.context;
	const root = compilation.compiler.root;
	const cachedAbsolutify = makePathsAbsolute.bindContextCache(context, root);
	const modules = sourceMap.sources.map((source) => {
		if (!source.startsWith("webpack://")) return source;
		source = cachedAbsolutify(source.slice(10));
		const module = compilation.findModule(source);
		return module || source;
	});

	return {
		file,
		source,
		assetInfo,
		sourceMap,
		mapSource,
		modules,
		namespace,
		cacheItem
	};
};

const PLUGIN_NAME = "SourceMapDevToolPlugin";

/** @typedef {SourceMapDevToolPluginOptions["filename"] | SourceMapDevToolPluginOptions["append"] | Rules | DevtoolModuleFilenameTemplate | DevtoolFallbackModuleFilenameTemplate | DevtoolNamespace} CacheKeyOption */
/** @typedef {CacheKeyValue[]} CacheKeyValues */
/** @typedef {string | false | null | undefined | RuleGlob | CacheKeyValues} CacheKeyValue */

/**
 * Maps a configuration value (string, RegExp, function, nullish, or array of
 * such) into a JSON-serializable form. Functions and RegExps are turned into
 * their `.toString()` representation so that changes to inline callbacks
 * invalidate caches; everything else is returned as-is so that the surrounding
 * `JSON.stringify` does the escaping.
 *
 * The result is used through `JSON.stringify` to build cache identifiers, so
 * we deliberately avoid any homemade `|` / `,` separators that could collide
 * with characters appearing inside user-provided values such as `publicPath`,
 * template strings, or `sourceRoot`.
 * @param {CacheKeyOption} value option value
 * @returns {CacheKeyValue} JSON-serializable representation
 */
const toCacheKeyValue = (value) => {
	if (value === undefined || value === null) return value;
	if (Array.isArray(value)) return value.map(toCacheKeyValue);
	if (value instanceof RegExp || typeof value === "function") {
		return value.toString();
	}
	return value;
};

// Below this many characters of `sourcesContent`, sending a map to a thread
// costs more than turning it into JSON here
const THREAD_SOURCES_CONTENT_SIZE = 256 * 1024;
const STRINGIFY_SOURCES_CONTENT_PATH =
	require.resolve("./stringifySourcesContent");
const SOURCES_CONTENT_PLACEHOLDER = "\0sourcesContent";
const SOURCES_CONTENT_PLACEHOLDER_JSON = `"sourcesContent":${JSON.stringify(
	SOURCES_CONTENT_PLACEHOLDER
)}`;

/**
 * Stringifies a source map, using the JSON of its `sourcesContent` when a thread made it.
 * @param {RawSourceMap} sourceMap the source map
 * @param {string=} sourcesContentJson `JSON.stringify(sourceMap.sourcesContent)`, when already made
 * @returns {string} the source map as JSON
 */
const stringifySourceMap = (sourceMap, sourcesContentJson) => {
	if (
		sourcesContentJson === undefined ||
		!sourceMap.sourcesContent ||
		// `toJSON` decides the output itself
		"toJSON" in sourceMap
	) {
		return JSON.stringify(sourceMap);
	}
	const json = JSON.stringify({
		...sourceMap,
		sourcesContent: SOURCES_CONTENT_PLACEHOLDER
	});
	// Quotes inside JSON strings are escaped, so this matches a key; without
	// exactly one, the map is stringified as before
	const index = json.indexOf(SOURCES_CONTENT_PLACEHOLDER_JSON);
	if (
		index === -1 ||
		index !== json.lastIndexOf(SOURCES_CONTENT_PLACEHOLDER_JSON)
	) {
		return JSON.stringify(sourceMap);
	}
	return `${json.slice(
		0,
		index
	)}"sourcesContent":${sourcesContentJson}${json.slice(
		index + SOURCES_CONTENT_PLACEHOLDER_JSON.length
	)}`;
};

class SourceMapDevToolPlugin {
	/**
	 * Creates an instance of SourceMapDevToolPlugin.
	 * @param {SourceMapDevToolPluginOptions=} options options object
	 * @throws {Error} throws error, if got more than 1 arguments
	 */
	constructor(options = {}) {
		/** @type {undefined | null | false | string} */
		this.sourceMapFilename = options.filename;
		/** @type {false | SourceMappingURLComment} */
		this.sourceMappingURLComment =
			options.append === false
				? false
				: options.append || "\n//# sourceMappingURL=[url]";
		/** @type {DevtoolModuleFilenameTemplate} */
		this.moduleFilenameTemplate =
			options.moduleFilenameTemplate ||
			ModuleFilenameHelpers.DEFAULT_MODULE_FILENAME_TEMPLATE;
		/** @type {DevtoolFallbackModuleFilenameTemplate} */
		this.fallbackModuleFilenameTemplate =
			options.fallbackModuleFilenameTemplate ||
			ModuleFilenameHelpers.DEFAULT_FALLBACK_MODULE_FILENAME_TEMPLATE;
		/** @type {DevtoolNamespace} */
		this.namespace = options.namespace || "";
		/** @type {SourceMapDevToolPluginOptions} */
		this.options = options;
		// Salt from the output-affecting options, so two instances on the same asset
		// never share a cache entry. Serialized with `JSON.stringify` rather than a
		// separator, which a `|` in a publicPath could collide through.
		/** @type {string} */
		this._cacheSalt = JSON.stringify([
			toCacheKeyValue(options.filename),
			toCacheKeyValue(options.append),
			toCacheKeyValue(this.moduleFilenameTemplate),
			toCacheKeyValue(this.fallbackModuleFilenameTemplate),
			toCacheKeyValue(this.namespace),
			options.module !== false,
			options.columns !== false,
			Boolean(options.noSources),
			Boolean(options.debugIds),
			Boolean(options.scopes),
			options.sourceRoot || "",
			toCacheKeyValue(options.ignoreList),
			options.publicPath || "",
			options.fileContext || ""
		]);
	}

	// TODO in the next major release: remove, `stringifySourcesContent.js` holds it
	/**
	 * Stringifies the `sourcesContent` of a source map.
	 * @param {(string | null)[]} sourcesContent the `sourcesContent` of a source map
	 * @returns {string} it as JSON
	 */
	static stringifySourcesContent(sourcesContent) {
		return stringifySourcesContent(sourcesContent);
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/SourceMapDevToolPlugin.json"),
				this.options,
				{
					name: "SourceMap DevTool Plugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/SourceMapDevToolPlugin.check")(options)
			);
		});

		const outputFs =
			/** @type {OutputFileSystem} */
			(compiler.outputFileSystem);
		const sourceMapFilename = this.sourceMapFilename;
		const sourceMappingURLComment = this.sourceMappingURLComment;
		const moduleFilenameTemplate = this.moduleFilenameTemplate;
		const namespace = this.namespace;
		const fallbackModuleFilenameTemplate = this.fallbackModuleFilenameTemplate;
		const requestShortener = compiler.requestShortener;
		const options = this.options;
		options.test = options.test || CSS_AND_JS_MODULE_EXTENSIONS_REGEXP;

		/** @type {(filename: string) => boolean} */
		const matchObject = ModuleFilenameHelpers.matchObject.bind(
			undefined,
			options
		);

		compiler.hooks.compilation.tap(PLUGIN_NAME, (compilation) => {
			new SourceMapDevToolModuleOptionsPlugin(options).apply(compilation);

			// Every instance on a compilation shares this registry of pristine
			// sources, so a later one still recovers the original map after the first
			// replaced the asset. Keyed by compilation, so it releases on its own.
			const originalSources = getOriginalSourceRegistry(compilation);

			compilation.hooks.processAssets.tapAsync(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_DEV_TOOLING,
					additionalAssets: true
				},
				(assets, callback) => {
					const chunkGraph = compilation.chunkGraph;
					const cache = compilation.getCache(PLUGIN_NAME);
					// A namespace may name the chunk, so each has its own source names
					/** @type {Map<string, Map<string | Module, string>>} */
					const sourceNamesByNamespace = new Map();
					const reportProgress =
						ProgressPlugin.getReporter(compilation.compiler) || (() => {});

					/** @type {Map<string, Chunk>} */
					const fileToChunk = new Map();
					for (const chunk of compilation.chunks) {
						for (const file of chunk.files) {
							fileToChunk.set(file, chunk);
						}
						for (const file of chunk.auxiliaryFiles) {
							fileToChunk.set(file, chunk);
						}
					}

					/** @type {string[]} */
					const files = [];
					// Names differing only by query or hash are one file on disk: mapped
					// one by one, each copy would get its own map URL and bytes.
					/** @type {Map<string, string> | undefined} */
					let sameFileAs;
					/** @type {Map<string, string[]>} */
					const filesByTarget = new Map();
					/**
					 * @param {string} file an asset's name
					 * @returns {boolean} whether it, or the original an earlier instance pinned, has a map
					 */
					const hasMap = (file) => {
						if (assets[file].map({}) !== null) return true;
						const pinned = originalSources.get(file);
						return pinned !== undefined && pinned.map({}) !== null;
					};
					for (const file of Object.keys(assets)) {
						if (!matchObject(file)) continue;
						const delimiter = file.search(QUERY_OR_FRAGMENT_DELIMITER_REGEXP);
						const target = delimiter >= 0 ? file.slice(0, delimiter) : file;
						const sameTarget = filesByTarget.get(target);
						if (sameTarget === undefined) {
							filesByTarget.set(target, [file]);
							files.push(file);
							continue;
						}
						const primary = sameTarget.find((other) =>
							isSourceEqual(assets[other], assets[file])
						);
						if (primary === undefined) {
							sameTarget.push(file);
							files.push(file);
							continue;
						}
						if (sameFileAs === undefined) sameFileAs = new Map();
						if (hasMap(primary) || !hasMap(file)) {
							sameFileAs.set(file, primary);
							continue;
						}
						// The copy with a map stands for the same bytes without one.
						files[files.indexOf(primary)] = file;
						sameTarget[sameTarget.indexOf(primary)] = file;
						for (const [other, standsFor] of sameFileAs) {
							if (standsFor === primary) sameFileAs.set(other, file);
						}
						sameFileAs.set(primary, file);
					}

					reportProgress(0);
					/** @type {SourceMapTask[]} */
					const tasks = [];
					let fileIndex = 0;
					// With webpack's threads, large `sourcesContent` is stringified there
					// while the next maps are made; the last large one stays here, so
					// this thread works instead of waiting, and a failed call stays too
					/** @type {Map<SourceMapTask, string>} */
					const sourcesContentJson = new Map();
					/** @type {Promise<void>[]} */
					const pending = [];
					/**
					 * Returns the JSON of a task's `sourcesContent` when a thread made it, and forgets it.
					 * @param {SourceMapTask} task the task
					 * @returns {string | undefined} the JSON
					 */
					const takeSourcesContentJson = (task) => {
						const json = sourcesContentJson.get(task);
						sourcesContentJson.delete(task);
						return json;
					};
					/** @type {SourceMapTask | undefined} */
					let heldTask;
					/**
					 * Holds a task with large `sourcesContent` and sends the one held before to a thread.
					 * @param {SourceMapTask} task the task
					 */
					const stringifyOnThread = (task) => {
						const { sourcesContent } = task.sourceMap;
						// An array with its own `toJSON` is stringified with the map
						if (
							options.noSources ||
							!sourcesContent ||
							"toJSON" in sourcesContent
						) {
							return;
						}
						let size = 0;
						for (const content of sourcesContent) {
							if (content) size += content.length;
						}
						if (size < THREAD_SOURCES_CONTENT_SIZE) return;
						const sent = heldTask;
						heldTask = task;
						if (sent === undefined) return;
						// The pool is taken only here, so small maps never load it
						pending.push(
							compiler
								.getWorkerPool()
								.run(
									STRINGIFY_SOURCES_CONTENT_PATH,
									"stringifySourcesContent",
									[getAsCloneable()(sent.sourceMap.sourcesContent)]
								)
								.then(
									(json) => {
										sourcesContentJson.set(sent, /** @type {string} */ (json));
									},
									() => {}
								)
						);
					};

					// WHY: chunks share module-level `CachedSource` instances, so a
					// per-call set re-walks each shared subtree once per chunk and every
					// `sourceAndMap` then recomputes the cleared caches - measured at
					// +700 MB peak RSS and +6 s on a 50×1000 build. One shared set walks
					// each subtree once, at the cost of leaving at most one populated
					// cache entry per shared module, a few MB even at #20961's scale.
					const clearCacheVisited = new WeakSet();

					asyncLib.each(
						files,
						(file, callback) => {
							const asset =
								/** @type {Readonly<Asset>} */
								(compilation.getAsset(file));

							const chunk = fileToChunk.get(file);
							const sourceMapNamespace = compilation.getPath(namespace, {
								chunk
							});

							// WHY: the cache item identifier carries the per-instance salt, or
							// two SourceMapDevToolPlugin instances targeting the same `file`
							// would write different content to one key and invalidate every pack
							// on each build. `JSON.stringify` encodes it, so a special character
							// such as `|` in an asset filename cannot be spoofed to collide with
							// the salt portion.
							const cacheItem = cache.getItemCache(
								JSON.stringify([
									file,
									this._cacheSalt,
									// the map's `[contenthash]` follows them
									String(compilation.options.output.hashFunction),
									compilation.options.output.hashDigest,
									compilation.options.output.hashDigestLength,
									compilation.options.output.hashSalt
								]),
								cache.mergeEtags(
									cache.getLazyHashedEtag(asset.source),
									sourceMapNamespace
								)
							);

							cacheItem.get(
								/**
								 * @param {(Error | null)=} err error
								 * @param {(SourceMapCacheEntry | null)=} cacheEntry cached assets
								 * @returns {void}
								 */
								(err, cacheEntry) => {
									if (err) {
										return callback(err);
									}
									/**
									 * If presented in cache, reassigns assets. Cache assets already have source maps.
									 */
									if (cacheEntry) {
										// Pin the still-unwrapped source before `updateAsset` replaces
										// it, so a later instance can still reach the original map past
										// this cache hit.
										pinOriginal(originalSources, file, asset.source);

										const { assets, assetsInfo } = cacheEntry;
										for (const cachedFile of Object.keys(assets)) {
											if (cachedFile === file) {
												compilation.updateAsset(
													cachedFile,
													assets[cachedFile],
													assetsInfo[cachedFile]
												);
											} else {
												compilation.emitAsset(
													cachedFile,
													assets[cachedFile],
													assetsInfo[cachedFile]
												);
											}
											/**
											 * Add file to chunk, if not presented there
											 */
											if (cachedFile !== file && chunk !== undefined) {
												chunk.auxiliaryFiles.add(cachedFile);
											}
										}

										reportProgress(
											(0.5 * ++fileIndex) / files.length,
											file,
											"restored cached SourceMap"
										);

										return callback();
									}

									reportProgress(
										(0.5 * fileIndex) / files.length,
										file,
										"generate SourceMap"
									);

									/** @type {SourceMapTask | undefined} */
									const task = getTaskForFile(
										file,
										asset.source,
										asset.info,
										{
											module: options.module,
											columns: options.columns
										},
										compilation,
										cacheItem,
										originalSources,
										sourceMapNamespace
									);

									// WHY: the map `sourceAndMap` just composed otherwise sits on
									// the CachedSource and every shared child until phase 2
									// replaces the asset, which is the OOM spike of webpack#20961
									// on builds with thousands of chunks. `source` is kept for
									// downstream consumers, `hash` and `size` because they are
									// cheap to hold and expensive to rebuild.
									//
									// `task.mapSource`, not `asset.source`: where the fallback to
									// the pinned original ran - the current asset being a
									// `RawSource` an earlier instance left - the original's caches
									// are the ones `extractSourceAndMap` populated.

									// Feature-detected, since `clearCache` landed in
									// `webpack-sources` 3.5 and a third-party plugin may hand us a
									// `Source` built against an older copy.
									if (task && typeof task.mapSource.clearCache === "function") {
										task.mapSource.clearCache(
											{
												maps: true,
												source: false,
												parsedMap: true
											},
											clearCacheVisited
										);
									}

									if (task) {
										const modules = task.modules;
										let sourceNames =
											sourceNamesByNamespace.get(sourceMapNamespace);
										if (sourceNames === undefined) {
											sourceNames = new Map();
											sourceNamesByNamespace.set(
												sourceMapNamespace,
												sourceNames
											);
										}

										for (let idx = 0; idx < modules.length; idx++) {
											const module = modules[idx];

											if (
												typeof module === "string" &&
												/^(?:data|https?):/.test(module)
											) {
												sourceNames.set(module, module);
												continue;
											}

											if (!sourceNames.get(module)) {
												sourceNames.set(
													module,
													ModuleFilenameHelpers.createFilename(
														module,
														{
															moduleFilenameTemplate,
															namespace: sourceMapNamespace
														},
														{
															requestShortener,
															chunkGraph,
															hashFunction:
																compilation.options.output.hashFunction,
															hashDigest: compilation.options.output.hashDigest,
															hashSalt: compilation.options.output.hashSalt
														}
													)
												);
											}
										}

										tasks.push(task);
										stringifyOnThread(task);
									}

									reportProgress(
										(0.5 * ++fileIndex) / files.length,
										file,
										"generated SourceMap"
									);

									callback();
								}
							);
						},
						/**
						 * @param {(Error | null)=} err error of the first failed file
						 * @returns {void}
						 */
						(err) => {
							if (err) {
								return callback(err);
							}

							reportProgress(0.5, "resolve sources");
							/** @type {Set<string>} */
							const usedNamesSet = new Set();
							// A template without the namespace gives a module the same name in
							// every namespace, which is no conflict
							/** @type {Map<string, string | Module>} */
							const nameToModule = new Map();
							/** @type {{ module: string | Module, namespace: string, sourceNames: Map<string | Module, string> }[]} */
							const allModules = [];
							for (const [namespace, sourceNames] of sourceNamesByNamespace) {
								for (const [module, sourceName] of sourceNames) {
									usedNamesSet.add(sourceName);
									allModules.push({ module, namespace, sourceNames });
								}
							}
							// all modules in defined order (shortest identifier first)
							allModules.sort(({ module: a }, { module: b }) => {
								const ai = typeof a === "string" ? a : a.identifier();
								const bi = typeof b === "string" ? b : b.identifier();
								return ai.length - bi.length;
							});

							// find modules with conflicting source names
							for (const { module, namespace, sourceNames } of allModules) {
								let sourceName =
									/** @type {string} */
									(sourceNames.get(module));
								const owner = nameToModule.get(sourceName);
								if (owner === undefined || owner === module) {
									nameToModule.set(sourceName, module);
									continue;
								}

								// try the fallback name first
								sourceName = ModuleFilenameHelpers.createFilename(
									module,
									{
										moduleFilenameTemplate: fallbackModuleFilenameTemplate,
										namespace
									},
									{
										requestShortener,
										chunkGraph,
										hashFunction: compilation.options.output.hashFunction,
										hashDigest: compilation.options.output.hashDigest,
										hashSalt: compilation.options.output.hashSalt
									}
								);
								// otherwise just append stars until we have a valid name
								while (
									usedNamesSet.has(sourceName) &&
									nameToModule.get(sourceName) !== module
								) {
									sourceName += "*";
								}
								sourceNames.set(module, sourceName);
								usedNamesSet.add(sourceName);
								nameToModule.set(sourceName, module);
							}

							let taskIndex = 0;

							const attachSourceMaps = () =>
								asyncLib.each(
									tasks,
									(task, callback) => {
										/** @type {Record<string, Source>} */
										const assets = Object.create(null);
										/** @type {Record<string, AssetInfo | undefined>} */
										const assetsInfo = Object.create(null);
										const file = task.file;
										const chunk = fileToChunk.get(file);
										const sourceMap = task.sourceMap;
										const source = task.source;
										const modules = task.modules;

										reportProgress(
											0.5 + (0.5 * taskIndex) / tasks.length,
											file,
											"attach SourceMap"
										);

										const sourceNames =
											/** @type {Map<string | Module, string>} */
											(sourceNamesByNamespace.get(task.namespace));
										const moduleFilenames =
											/** @type {string[]} */
											(modules.map((m) => sourceNames.get(m)));
										// `sourceMap` is never mutated in place: the reference may be
										// the same object a `SourceMapSource` has cached, so a second
										// instance reading through the registry would see the rewrites.
										/** @type {number[] | undefined} */
										let ignoreList;
										if (options.ignoreList) {
											const list = moduleFilenames.reduce(
												/** @type {(acc: number[], sourceName: string, idx: number) => number[]} */ (
													(acc, sourceName, idx) => {
														const rule = /** @type {Rules} */ (
															options.ignoreList
														);
														if (
															ModuleFilenameHelpers.matchPart(sourceName, rule)
														) {
															acc.push(idx);
														}
														return acc;
													}
												),
												[]
											);
											if (list.length > 0) ignoreList = list;
										}

										const usesContentHash =
											typeof sourceMapFilename === "string" &&
											getPresentKinds(sourceMapFilename).has("contenthash");

										let outputFile = file;
										// If SourceMap and asset uses contenthash, avoid a circular dependency by hiding hash in `file`
										if (usesContentHash && task.assetInfo.contenthash) {
											const contenthash = task.assetInfo.contenthash;
											const pattern = Array.isArray(contenthash)
												? contenthash.map(quoteMeta).join("|")
												: quoteMeta(contenthash);
											outputFile = outputFile.replace(
												new RegExp(pattern, "g"),
												(m) => "x".repeat(m.length)
											);
										}

										/** @type {false | SourceMappingURLComment} */
										let currentSourceMappingURLComment =
											sourceMappingURLComment;
										const pathExtension =
											PATH_EXTENSION_DETECT_REGEXP.exec(file);
										const cssExtensionDetected = pathExtension
											? pathExtension[1].toLowerCase() === "css"
											: CSS_EXTENSION_DETECT_REGEXP.test(file);
										if (
											typeof currentSourceMappingURLComment === "function" &&
											cssExtensionDetected
										) {
											// CSS has no line comments, so the result is rewritten per call
											const appendFn = currentSourceMappingURLComment;
											currentSourceMappingURLComment = (pathData, assetInfo) =>
												appendFn(pathData, assetInfo).replace(
													URL_FORMATTING_REGEXP,
													"\n/*$1*/"
												);
										} else if (
											currentSourceMappingURLComment !== false &&
											typeof currentSourceMappingURLComment !== "function" &&
											cssExtensionDetected
										) {
											currentSourceMappingURLComment =
												currentSourceMappingURLComment.replace(
													URL_FORMATTING_REGEXP,
													"\n/*$1*/"
												);
										}

										/** @type {string | undefined} */
										let debugIdValue;
										if (options.debugIds) {
											const debugId = generateDebugId(source, outputFile);
											debugIdValue = debugId;

											const debugIdComment = cssExtensionDetected
												? `\n/*# debugId=${debugId}*/`
												: `\n//# debugId=${debugId}`;
											if (currentSourceMappingURLComment === false) {
												currentSourceMappingURLComment = debugIdComment;
											} else if (
												typeof currentSourceMappingURLComment === "function"
											) {
												// Wrap the user's append function so the debug-id comment is
												// prepended at call time; concatenating would coerce the
												// function to a string and lose its behavior.
												const wrappedFn = currentSourceMappingURLComment;
												currentSourceMappingURLComment = (
													pathData,
													assetInfo
												) =>
													`${debugIdComment}${wrappedFn(pathData, assetInfo)}`;
											} else {
												currentSourceMappingURLComment = `${debugIdComment}${currentSourceMappingURLComment}`;
											}
										}

										/** @type {RawSourceMap} */
										const outputSourceMap = {
											...sourceMap,
											sources: moduleFilenames,
											sourceRoot: options.sourceRoot || "",
											file: outputFile
										};
										if (ignoreList !== undefined) {
											outputSourceMap.ignoreList = ignoreList;
										}
										if (options.noSources) {
											outputSourceMap.sourcesContent = undefined;
										}
										if (debugIdValue !== undefined) {
											outputSourceMap.debugId = debugIdValue;
										}
										const { codeGenerationResults } = compilation;
										if (options.scopes && codeGenerationResults) {
											// The spread above shares `names` with a map a
											// `SourceMapSource` may hold, and encoding appends to it.
											outputSourceMap.names = sourceMap.names
												? [...sourceMap.names]
												: [];
											const runtime = chunk && chunk.runtime;
											util.scopes.addScopesToSourceMap(
												outputSourceMap,
												(sourceIndex) => {
													const module = modules[sourceIndex];
													if (
														typeof module === "string" ||
														!codeGenerationResults.has(module, runtime)
													) {
														return;
													}
													return codeGenerationResults.getData(
														module,
														runtime,
														"importBindings"
													);
												}
											);
										}

										if (sourceMapFilename) {
											// Keep the map a string: `RealContentHashPlugin` skips `Buffer`
											// assets, which would leave a stale hash in `file`.
											const sourceMapString = stringifySourceMap(
												outputSourceMap,
												takeSourcesContentJson(task)
											);
											const filename = file;
											const {
												hashFunction,
												hashDigest,
												hashDigestLength,
												hashSalt
											} = compilation.options.output;
											/** @type {string | undefined} */
											let sourceMapContentHash;
											if (usesContentHash) {
												// as a chunk's `[contenthash]`, by the output hash options
												const hash = createHash(hashFunction);
												if (hashSalt) hash.update(hashSalt);
												hash.update(sourceMapString);
												sourceMapContentHash = nonNumericOnlyHash(
													/** @type {string} */ (hash.digest(hashDigest)),
													hashDigestLength
												);
											}

											const pathParams = {
												chunk,
												filename: options.fileContext
													? relative(
															outputFs,
															`/${options.fileContext}`,
															`/${filename}`
														)
													: filename,
												contentHash: sourceMapContentHash
											};
											const { path: sourceMapFile, info: sourceMapInfo } =
												compilation.getPathWithInfo(
													sourceMapFilename,
													pathParams
												);
											const sourceMapUrl = options.publicPath
												? toFileUrl(sourceMapFile, options.publicPath)
												: toFileUrl(
														relative(
															outputFs,
															dirname(outputFs, `/${file}`),
															`/${sourceMapFile}`
														)
													);
											/** @type {Source} */
											let asset = new RawSource(source);
											if (currentSourceMappingURLComment !== false) {
												// Add source map url to compilation asset, if currentSourceMappingURLComment is set
												asset = new ConcatSource(
													asset,
													renderSourceMappingURLComment(
														compilation,
														currentSourceMappingURLComment,
														{
															url: encodeSourceMappingUrl(sourceMapUrl),
															...pathParams
														}
													)
												);
											}
											// Preserve the `related.sourceMap` entries earlier runs left on
											// this asset, so every generated map stays discoverable; the
											// schema allows a string or an array.
											const existingSourceMap =
												task.assetInfo.related &&
												task.assetInfo.related.sourceMap;
											/** @type {string | string[]} */
											let relatedSourceMap;
											if (
												existingSourceMap === undefined ||
												existingSourceMap === null
											) {
												relatedSourceMap = sourceMapFile;
											} else if (Array.isArray(existingSourceMap)) {
												relatedSourceMap = existingSourceMap.includes(
													sourceMapFile
												)
													? existingSourceMap
													: [...existingSourceMap, sourceMapFile];
											} else {
												relatedSourceMap =
													existingSourceMap === sourceMapFile
														? existingSourceMap
														: [existingSourceMap, sourceMapFile];
											}
											const assetInfo = {
												related: { sourceMap: relatedSourceMap }
											};
											assets[file] = asset;
											assetsInfo[file] = assetInfo;
											compilation.updateAsset(file, asset, assetInfo);
											// Add source map file to compilation assets and chunk files
											const sourceMapAsset = new RawSource(sourceMapString);
											const sourceMapAssetInfo = {
												...sourceMapInfo,
												development: true
											};
											assets[sourceMapFile] = sourceMapAsset;
											assetsInfo[sourceMapFile] = sourceMapAssetInfo;
											compilation.emitAsset(
												sourceMapFile,
												sourceMapAsset,
												sourceMapAssetInfo
											);
											if (chunk !== undefined) {
												chunk.auxiliaryFiles.add(sourceMapFile);
											}
										} else {
											if (currentSourceMappingURLComment === false) {
												throw new Error(
													`${PLUGIN_NAME}: append can't be false when no filename is provided`
												);
											}
											if (
												typeof currentSourceMappingURLComment === "function"
											) {
												throw new Error(
													`${PLUGIN_NAME}: append can't be a function when no filename is provided`
												);
											}
											// Inline data-URL form: `[map]` takes the raw JSON and `[url]`
											// the same base64-encoded. Both are precomputed, or a template
											// with two `[url]`s would re-encode per match.
											const sourceMapString = stringifySourceMap(
												outputSourceMap,
												takeSourcesContentJson(task)
											);
											const sourceMapBase64 = Buffer.from(
												sourceMapString,
												"utf8"
											).toString("base64");
											/**
											 * Add source map as data url to asset
											 */
											const asset = new ConcatSource(
												new RawSource(source),
												currentSourceMappingURLComment
													.replace(
														MAP_URL_COMMENT_REGEXP,
														() => sourceMapString
													)
													.replace(
														URL_COMMENT_REGEXP,
														() =>
															`data:application/json;charset=utf-8;base64,${sourceMapBase64}`
													)
											);
											assets[file] = asset;
											assetsInfo[file] = undefined;
											compilation.updateAsset(file, asset);
										}

										task.cacheItem.store({ assets, assetsInfo }, (err) => {
											reportProgress(
												0.5 + (0.5 * ++taskIndex) / tasks.length,
												task.file,
												"attached SourceMap"
											);

											if (err) {
												return callback(err);
											}
											callback();
										});
									},
									/**
									 * @param {(Error | null)=} err error of the first failed task
									 */
									(err) => {
										if (!err && sameFileAs !== undefined) {
											for (const [file, primary] of sameFileAs) {
												// Pinned as a cache hit pins it, for a later instance.
												pinOriginal(
													originalSources,
													file,
													/** @type {Readonly<Asset>} */
													(compilation.getAsset(file)).source
												);
												const { source, info } =
													/** @type {Readonly<Asset>} */
													(compilation.getAsset(primary));
												compilation.updateAsset(file, source, {
													related: info.related
												});
												const chunk = fileToChunk.get(file);
												const maps = info.related && info.related.sourceMap;
												if (chunk !== undefined && maps) {
													for (const map of Array.isArray(maps)
														? maps
														: [maps]) {
														chunk.auxiliaryFiles.add(map);
													}
												}
											}
										}
										reportProgress(1);
										callback(err);
									}
								);

							if (heldTask !== undefined && pending.length > 0) {
								sourcesContentJson.set(
									heldTask,
									JSON.stringify(heldTask.sourceMap.sourcesContent)
								);
							}
							if (pending.length === 0) {
								attachSourceMaps();
							} else {
								Promise.all(pending).then(() => {
									try {
										attachSourceMaps();
									} catch (err) {
										callback(/** @type {Error} */ (err));
									}
								});
							}
						}
					);
				}
			);
		});
	}
}

module.exports = SourceMapDevToolPlugin;
