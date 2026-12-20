/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const CssModulesPlugin = require("../css/CssModulesPlugin");
const SSRManifestAutoPublicPathWarning = require("../errors/SSRManifestAutoPublicPathWarning");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { first } = require("../util/SetHelpers");
const {
	LEADING_SLASHES_REGEXP,
	SCHEME_LIKE_START_REGEXP,
	makePathsRelative
} = require("../util/identifier");

/** @import CompilationType from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import ChunkGroup from "../graph/ChunkGroup.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import Module from "../module/Module.js" */

/**
 * @inline
 * @minLength 1
 * @absolutePath false
 * @typedef {string} NonEmptyRelativePath
 */

/**
 * @inline
 * @absolutePath true
 * @typedef {string} AbsolutePath
 */

/**
 * The base directory used to compute the source-module keys (defaults to the compiler context).
 * @since 5.111.0
 * @inline
 * @typedef {AbsolutePath} SSRManifestContext
 */

/**
 * Specifies the filename of the emitted manifest on disk. By default the plugin will emit `ssr-manifest.json` inside the 'output.path' directory.
 * @since 5.111.0
 * @inline
 * @typedef {NonEmptyRelativePath} SSRManifestFilename
 */

/**
 * @schema plugins/SSRManifestPlugin
 * @typedef {object} SSRManifestPluginOptions
 * @property {SSRManifestContext=} context
 * @property {SSRManifestFilename=} filename
 */

const PLUGIN_NAME = "SSRManifestPlugin";
const DEFAULT_FILENAME = "ssr-manifest.json";

/**
 * Whether two chunks are fetched together, i.e. one is a split-out part of the
 * other rather than something it lazily loads later.
 * @param {Chunk} a a chunk
 * @param {Chunk} b another chunk
 * @returns {boolean} true when both belong to a common chunk group
 */
const areLoadedTogether = (a, b) => {
	for (const group of a.groupsIterable) {
		if (b.isInGroup(group)) return true;
	}
	return false;
};

/**
 * Reduces the module graph to edges between chunks fetched together, walking
 * each module's connections once rather than once per chunk containing it.
 * @param {Iterable<Module>} modules the compilation's modules
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {Map<Chunk, Set<Chunk>>} the chunks each chunk depends on
 */
const getChunkDependencies = (modules, chunkGraph, moduleGraph) => {
	/** @type {Map<Chunk, Set<Chunk>>} */
	const dependencies = new Map();
	/** @type {Set<Chunk>} */
	const targets = new Set();

	for (const module of modules) {
		targets.clear();
		for (const connection of moduleGraph.getOutgoingConnections(module)) {
			const dependency = connection.module;
			if (dependency === null) continue;
			for (const target of chunkGraph.getModuleChunksIterable(dependency)) {
				targets.add(target);
			}
		}
		if (targets.size === 0) continue;

		for (const chunk of chunkGraph.getModuleChunksIterable(module)) {
			/** @type {Set<Chunk> | undefined} */
			let edges;
			for (const target of targets) {
				if (target === chunk) continue;
				if (!areLoadedTogether(target, chunk)) continue;
				if (edges === undefined) {
					edges = dependencies.get(chunk);
					if (edges === undefined) dependencies.set(chunk, (edges = new Set()));
				}
				edges.add(target);
			}
		}
	}

	return dependencies;
};

/**
 * Collects the chunks the browser needs before a chunk's modules can run: the
 * split-out chunks it depends on, and any async ancestor it is reached through.
 * Without them a consumer preloading a rendered module would still waterfall.
 * Only follows dependencies, never importers, so a shared chunk does not drag
 * in the routes that happen to use it.
 * @param {Chunk} chunk the chunk a rendered module lives in
 * @param {Map<Chunk, Set<Chunk>>} dependencies the precomputed chunk edges
 * @returns {Set<Chunk>} the chunks to list for that module
 */
const getRequiredChunks = (chunk, dependencies) => {
	/** @type {Set<Chunk>} */
	const chunks = new Set([chunk]);

	for (const current of chunks) {
		const edges = dependencies.get(current);
		if (edges === undefined) continue;
		for (const target of edges) chunks.add(target);
	}

	/** @type {Set<ChunkGroup>} */
	const ancestors = new Set(chunk.groupsIterable);
	for (const group of ancestors) {
		const isEntrypoint = group.isEntrypoint();
		if (isEntrypoint) {
			// `entry.runtime` and `optimization.runtimeChunk` put the runtime that
			// loads this chunk in a chunk of its own, which is needed to run it
			const runtimeChunk = group.getRuntimeChunk();
			if (runtimeChunk) chunks.add(runtimeChunk);
		}
		for (const parent of group.parentsIterable) {
			// an initial parent is served with the document already, except under
			// `dependOn`, where it carries what this entry needs to run
			if (parent.isInitial() && !isEntrypoint) continue;
			for (const parentChunk of parent.chunks) chunks.add(parentChunk);
			ancestors.add(parent);
		}
	}

	return chunks;
};

/**
 * Whether a chunk file is a stylesheet, asked of what webpack recorded when it
 * emitted the asset rather than of the file's extension, which is configurable.
 * @param {CompilationType} compilation the compilation
 * @param {string} file a file of a chunk that carries css
 * @returns {boolean} true when the file is that chunk's stylesheet
 */
const isStylesheet = (compilation, file) => {
	const info = compilation.assetsInfo.get(file);
	// every javascript chunk asset carries `javascriptModule`, whichever way it
	// is set; the stylesheet of a css-carrying chunk is the one that does not
	return info !== undefined && info.javascriptModule === undefined;
};

/**
 * The required chunks with the stylesheet-carrying ones first, in the order
 * their rules cascade - the rest keep theirs, because a preload does not care.
 * The cascade is read from the group the rendered module is reached through,
 * the same rule the extracted HTML writes its `<link>` tags with.
 * @param {Set<Chunk>} required the chunks a rendered module needs
 * @param {Chunk} chunk the chunk the module lives in
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @returns {Iterable<Chunk>} the chunks, stylesheet-carrying ones first
 */
const orderByCascade = (required, chunk, chunkGraph) => {
	const group = first(chunk.groupsIterable);
	if (group === undefined) return required;
	const stylesheets = CssModulesPlugin.getCssChunksInCascadeOrder(
		required,
		group,
		chunkGraph
	);
	if (stylesheets.length < 2) return required;
	const ordered = new Set(stylesheets);
	for (const other of required) ordered.add(other);
	return ordered;
};

class SSRManifestPlugin {
	/**
	 * Creates an instance of SSRManifestPlugin.
	 * @param {SSRManifestPluginOptions=} options options
	 */
	constructor(options = {}) {
		/** @type {SSRManifestPluginOptions} */
		this.options = options;
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.validate.tap(PLUGIN_NAME, () => {
			compiler.validate(
				() => require("../../schemas/plugins/SSRManifestPlugin.json"),
				this.options,
				{ name: PLUGIN_NAME, baseDataPath: "options" },
				(options) =>
					require("../../schemas/plugins/SSRManifestPlugin.check")(options)
			);
		});

		const context = this.options.context || compiler.context;
		const filename = this.options.filename || DEFAULT_FILENAME;

		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			// The manifest is what a server renders its `<link>` tags from, so this
			// is the build whose css runtime meets stylesheets it did not create.
			compilation.hooks.additionalTreeRuntimeRequirements.tap(
				PLUGIN_NAME,
				(chunk, set) => {
					set.add(RuntimeGlobals.hasServerRenderedStylesheets);
				}
			);

			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					// After RealContentHashPlugin so filenames are final and the emitted
					// manifest is not rewritten (which would invalidate the cache pack).
					stage: Compilation.PROCESS_ASSETS_STAGE_REPORT
				},
				() => {
					const { chunkGraph, moduleGraph } = compilation;
					const publicPath = compilation.getPath(
						compilation.options.output.publicPath || ""
					);
					// "auto" is resolved from the script url, which a manifest cannot
					// do; root-absolute paths inject from any route instead.
					let base = publicPath;
					if (publicPath === "auto") {
						base = "/";
						compilation.warnings.push(new SSRManifestAutoPublicPathWarning());
					}
					// A file name may hold a space or `%`; encodeURI keeps `/`, and
					// `base` is used as given. The query a filename template adds is
					// kept as written, as the runtime requests it.
					/**
					 * @param {string} rooted an asset of a chunk
					 * @returns {string} its url
					 */
					const toUrl = (rooted) => {
						// Written under the output path all the same; after `base` a
						// leading slash would name another host.
						let file = rooted.replace(LEADING_SLASHES_REGEXP, "");
						// with no base, a first segment holding `:` would read as a scheme
						if (base === "" && SCHEME_LIKE_START_REGEXP.test(file)) {
							file = `./${file}`;
						}
						const queryStart = file.indexOf("?");
						return queryStart === -1
							? base + encodeURI(file)
							: base +
									encodeURI(file.slice(0, queryStart)) +
									file.slice(queryStart);
					};
					const dependencies = getChunkDependencies(
						compilation.modules,
						chunkGraph,
						moduleGraph
					);
					// A source map is named by the asset it belongs to, so it needs no
					// guess at the extension either.
					/** @type {Set<string>} */
					const sourceMaps = new Set();
					for (const [, info] of compilation.assetsInfo) {
						const related = info.related && info.related.sourceMap;
						if (typeof related === "string") {
							sourceMaps.add(related);
						} else if (Array.isArray(related)) {
							for (const map of related) sourceMaps.add(map);
						}
					}

					/** @type {Map<string, { files: Set<string>, stylesheets: Set<string> }>} */
					const manifest = new Map();

					for (const chunk of compilation.chunks) {
						if (chunk.isHotUpdate()) continue;

						/** @type {string[]} */
						const files = [];
						/** @type {string[]} */
						const stylesheets = [];
						const requiredChunks = getRequiredChunks(chunk, dependencies);
						for (const required of orderByCascade(
							requiredChunks,
							chunk,
							chunkGraph
						)) {
							const hasCss = CssModulesPlugin.chunkHasCss(required, chunkGraph);
							for (const file of required.files) {
								// A stylesheet is kept apart: its place is in the cascade,
								// which the sort below would undo.
								if (hasCss && isStylesheet(compilation, file)) {
									stylesheets.push(toUrl(file));
								} else {
									files.push(toUrl(file));
								}
							}
							// Source maps are debug-only; keep them out of the preload manifest.
							for (const file of required.auxiliaryFiles) {
								if (!sourceMaps.has(file)) files.push(toUrl(file));
							}
						}
						if (files.length === 0 && stylesheets.length === 0) continue;

						for (const module of chunkGraph.getChunkModulesIterable(chunk)) {
							for (const source of module.getSourceModules()) {
								if (!source.is("normal")) continue;
								const path = makePathsRelative(context, source.resource);
								// the same file in two layers is two modules emitting into
								// different chunks, so the layer belongs in the key
								const key = source.layer ? `(${source.layer})${path}` : path;
								let entry = manifest.get(key);
								if (entry === undefined) {
									manifest.set(
										key,
										(entry = { files: new Set(), stylesheets: new Set() })
									);
								}
								for (const file of files) entry.files.add(file);
								for (const file of stylesheets) entry.stylesheets.add(file);
							}
						}
					}

					/** @type {Record<string, string[]>} */
					const result = {};
					for (const key of [...manifest.keys()].sort()) {
						const entry =
							/** @type {{ files: Set<string>, stylesheets: Set<string> }} */
							(manifest.get(key));
						// Order-insensitive files sort for a stable manifest; the
						// stylesheets keep the cascade they were collected in.
						result[key] = [...[...entry.files].sort(), ...entry.stylesheets];
					}

					compilation.emitAsset(
						filename,
						new RawSource(JSON.stringify(result, null, 2)),
						{ manifest: true }
					);
				}
			);
		});
	}
}

module.exports = SSRManifestPlugin;
