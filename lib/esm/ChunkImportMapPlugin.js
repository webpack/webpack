/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const {
	RESOLVABLE_SPECIFIER_REGEXP,
	escapeFilenameForUrl
} = require("../util/identifier");
const getChunkFilename = require("./getChunkFilename");

/** @import Compiler from "../Compiler.js" */
/** @import { ChunkImportMapOptions } from "../../declarations/WebpackOptions.js" */

const PLUGIN_NAME = "ChunkImportMapPlugin";

/**
 * Emits the import map `output.chunkImportMap` asks for: from the alias each chunk is imported by to its hashed file.
 */
class ChunkImportMapPlugin {
	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			// before RealContentHashPlugin, which rewrites the hashes in the map with the files' names
			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					const { baseUrl, fileName } =
						/** @type {Required<ChunkImportMapOptions>} */
						(compilation.outputOptions.chunkImportMap);
					// the runtime expands placeholders in the public path the same way
					const base = compilation.getPath(baseUrl, {
						hash: compilation.hash || "XXXX"
					});
					// a map ignores an address that is no URL, and reads such a key as bare
					const prefix = RESOLVABLE_SPECIFIER_REGEXP.test(base)
						? base
						: `./${base}`;
					/** @type {Record<string, string>} */
					const imports = {};
					const chunks = [...compilation.chunks].sort((a, b) =>
						`${a.id}` < `${b.id}` ? -1 : 1
					);
					for (const chunk of chunks) {
						const file = getChunkFilename(compilation, chunk, false);
						if (!chunk.files.has(file)) continue;
						const alias = getChunkFilename(compilation, chunk, true);
						if (alias === file) continue;
						imports[`${prefix}${escapeFilenameForUrl(alias)}`] =
							`${prefix}${escapeFilenameForUrl(file)}`;
					}
					compilation.emitAsset(
						fileName,
						new RawSource(JSON.stringify({ imports }, null, "\t"))
					);
				}
			);
		});
	}
}

module.exports = ChunkImportMapPlugin;
