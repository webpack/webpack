/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { ConcatSource, RawSource } = require("webpack-sources");
const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const Template = require("../template/Template");
const {
	LEADING_SLASHES_REGEXP,
	getTargetFile,
	getUndoPath,
	toJsStringLiteral
} = require("../util/identifier");
const {
	path: { posix }
} = require("../util/path");
const { createChunkHashHandler, getChunkInfo } = require("./ChunkHelpers");
const {
	chunkHasJs,
	getChunkFilenameTemplate,
	getCompilationHooks
} = require("./JavascriptModulesPlugin");
const { getLibraryOptions, hasLibrary } = require("./MergedEntryExports");
const {
	entryStartupAwaitsChunks,
	generateEntryStartup
} = require("./StartupHelpers");

/** @import Compilation from "../Compilation.js" */
/** @import Compiler from "../Compiler.js" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import Entrypoint from "../graph/Entrypoint.js" */

const PLUGIN_NAME = "CommonJsChunkFormatPlugin";

// Their startup assigns to `module.exports` and never reads `exports`.
const MODULE_EXPORTS_LIBRARY_TYPES = new Set(["commonjs2", "commonjs-module"]);

/**
 * Collects the chunks of the entries an entry chunk depends on (`dependOn`), whose
 * files its own file requires. A parent without a JavaScript file passes on its parents.
 * @param {Chunk} chunk the entry chunk
 * @param {Compilation} compilation the compilation
 * @returns {Set<Chunk>} the chunks to require, in order
 */
const getParentEntryChunks = (chunk, { chunkGraph }) => {
	/** @type {Set<Chunk>} */
	const chunks = new Set();
	/** @type {Mutable<Set<Entrypoint>>} */
	const entrypoints = new Set();
	for (const [
		,
		entrypoint
	] of chunkGraph.getChunkEntryModulesWithChunkGroupIterable(chunk)) {
		entrypoints.add(/** @type {Entrypoint} */ (entrypoint));
	}
	for (const entrypoint of entrypoints) {
		for (const parent of entrypoint.parentsIterable) {
			if (!parent.isEntrypoint()) continue;
			const parentChunk = parent.getEntrypointChunk();
			// The runtime chunk is required before any other chunk.
			if (parentChunk === chunk || parentChunk.hasRuntime()) continue;
			if (chunkHasJs(parentChunk, chunkGraph)) {
				chunks.add(parentChunk);
			} else {
				entrypoints.add(parent);
			}
		}
	}
	return chunks;
};

/**
 * Returns the path one chunk's file requires another chunk's file by.
 * @param {Chunk} from the chunk whose file holds the `require`
 * @param {Chunk} to the chunk whose file it requires
 * @param {Compilation} compilation the compilation
 * @returns {string} the relative path
 */
const getChunkRequest = (from, to, compilation) => {
	const { output } = compilation.options;
	const [fromParts, toParts] = [from, to].map((chunk) =>
		// The file is emitted without the query or fragment of its name, and a
		// redundant separator is no directory level.
		posix
			.normalize(
				getTargetFile(
					compilation.getPath(getChunkFilenameTemplate(chunk, output), {
						chunk,
						runtime: chunk.runtime,
						contentHashType: "javascript"
					})
				).replace(LEADING_SLASHES_REGEXP, "")
			)
			.split("/")
	);

	// remove common parts
	while (
		fromParts.length > 1 &&
		toParts.length > 1 &&
		fromParts[0] === toParts[0]
	) {
		fromParts.shift();
		toParts.shift();
	}
	const last = toParts.join("/");
	return getUndoPath(fromParts.join("/"), last, true) + last;
};

class CommonJsChunkFormatPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.additionalChunkRuntimeRequirements.tap(
				PLUGIN_NAME,
				(chunk, set, { chunkGraph }) => {
					if (chunk.hasRuntime()) return;
					if (chunkGraph.getNumberOfEntryModules(chunk) > 0) {
						set.add(RuntimeGlobals.require);
						// An entry with nothing to wait for is called straight, so the
						// helper that waits would have no call site.
						if (entryStartupAwaitsChunks(chunkGraph, chunk)) {
							set.add(RuntimeGlobals.startupEntrypoint);
						}
						set.add(RuntimeGlobals.externalInstallChunk);
					}
				}
			);
			const hooks = getCompilationHooks(compilation);
			hooks.renderChunk.tap(PLUGIN_NAME, (modules, renderContext) => {
				const { chunk, chunkGraph, runtimeTemplate } = renderContext;
				const source = new ConcatSource();
				source.add(`exports.ids = ${toJsStringLiteral(chunk.ids)};\n`);
				source.add("exports.modules = ");
				source.add(modules);
				source.add(";\n");
				const runtimeModules = chunkGraph.getChunkRuntimeModulesInOrder(chunk);
				if (runtimeModules.length > 0) {
					source.add("exports.runtime =\n");
					source.add(
						Template.renderChunkRuntimeModules(runtimeModules, renderContext)
					);
				}
				const { entries, runtimeChunk } = getChunkInfo(chunk, chunkGraph);
				if (runtimeChunk) {
					const entrySource = new ConcatSource();
					entrySource.add(
						`(${
							runtimeTemplate.supportsArrowFunction() ? "() => " : "function() "
						}{\n`
					);
					entrySource.add("var exports = {};\n");
					entrySource.add(source);
					entrySource.add(";\n\n// load runtime\n");
					const runtimeRequest = JSON.stringify(
						getChunkRequest(chunk, runtimeChunk, compilation)
					);
					const { outputOptions } = compilation;
					entrySource.add(
						hasLibrary(runtimeChunk, chunkGraph, outputOptions)
							? `require(${runtimeRequest});\nvar ${RuntimeGlobals.require} = require.cache[require.resolve(${runtimeRequest})].${RuntimeGlobals.require};\n`
							: `var ${RuntimeGlobals.require} = require(${runtimeRequest});\n`
					);
					entrySource.add(`${RuntimeGlobals.externalInstallChunk}(exports);\n`);
					const library = getLibraryOptions(chunk, outputOptions);
					if (
						library !== undefined &&
						!MODULE_EXPORTS_LIBRARY_TYPES.has(library.type)
					) {
						// The library assigns to the exports of the file, not of the chunk.
						entrySource.add("exports = module.exports;\n");
					}
					// The runtime can't name these files: they name the runtime's, so it is
					// hashed first and would keep a former name of theirs.
					for (const parentChunk of getParentEntryChunks(chunk, compilation)) {
						entrySource.add(
							`require(${toJsStringLiteral(
								getChunkRequest(chunk, parentChunk, compilation)
							)});\n`
						);
					}
					const startupSource = new RawSource(
						generateEntryStartup(
							chunkGraph,
							runtimeTemplate,
							entries,
							chunk,
							false
						)
					);
					entrySource.add(
						hooks.renderStartup.call(
							startupSource,
							entries[entries.length - 1][0],
							renderContext
						)
					);
					if (
						chunkGraph
							.getChunkRuntimeRequirements(chunk)
							.has(RuntimeGlobals.returnExportsFromRuntime)
					) {
						entrySource.add(`return ${RuntimeGlobals.exports};\n`);
					}
					entrySource.add("\n})()");
					return entrySource;
				}
				return source;
			});

			hooks.chunkHash.tap(PLUGIN_NAME, createChunkHashHandler(PLUGIN_NAME));
			// The startup requires these chunks by their hashed filenames.
			compilation.hooks.chunkHashDependencies.tap(
				PLUGIN_NAME,
				(chunk, dependencies) => {
					if (chunk.hasRuntime()) return;
					const { runtimeChunk } = getChunkInfo(chunk, compilation.chunkGraph);
					if (!runtimeChunk) return;
					dependencies.add(runtimeChunk);
					for (const parentChunk of getParentEntryChunks(chunk, compilation)) {
						dependencies.add(parentChunk);
					}
				}
			);
		});
	}
}

module.exports = CommonJsChunkFormatPlugin;
