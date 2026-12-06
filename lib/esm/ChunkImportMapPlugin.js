/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const path = require("path");
const { RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const {
	RESOLVABLE_SPECIFIER_REGEXP,
	escapeFilenameForUrl
} = require("../util/identifier");
const getChunkFilename = require("./getChunkFilename");

/** @import Compiler from "../Compiler.js" */
/** @import { HtmlTagDescriptor } from "../html/HtmlModulesPlugin.js" */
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
		const html = Boolean(compiler.options.experiments.html);
		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			const { baseUrl, fileName } =
				/** @type {Required<ChunkImportMapOptions>} */
				(compilation.outputOptions.chunkImportMap);
			/** @type {string} */
			let base = "";
			// before RealContentHashPlugin, which rewrites the hashes in the map with the files' names
			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					// the runtime expands placeholders in the public path the same way
					base = compilation.getPath(baseUrl, {
						hash: compilation.hash || "XXXX"
					});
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
						imports[escapeFilenameForUrl(alias)] = escapeFilenameForUrl(file);
					}
					compilation.emitAsset(
						fileName,
						new RawSource(
							JSON.stringify(
								{ imports: prefixImports(imports, base) },
								null,
								"\t"
							)
						)
					);
				}
			);
			if (!html) return;
			// runs after RealContentHashPlugin, so the emitted map holds the final names
			require("../html/HtmlModulesPlugin")
				.getCompilationHooks(compilation)
				.injectTags.tap(PLUGIN_NAME, (tags, { outputName }) => {
					const asset = compilation.getAsset(fileName);
					if (asset === undefined) return tags;
					const { imports } =
						/** @type {{ imports: Record<string, string> }} */
						(JSON.parse(asset.source.source().toString()));
					if (Object.keys(imports).length === 0) return tags;
					/** @type {string} */
					let pageBase = base;
					if (!RESOLVABLE_SPECIFIER_REGEXP.test(base)) {
						// the page knows where it lies, so a relative base is read from there
						const up = path.posix.relative(path.posix.dirname(outputName), ".");
						pageBase = up ? `${up}/${base}` : base;
					}
					const prefix = toPrefix(base);
					/** @type {Record<string, string>} */
					const unprefixed = {};
					for (const key of Object.keys(imports)) {
						unprefixed[key.slice(prefix.length)] = imports[key].slice(
							prefix.length
						);
					}
					/** @type {HtmlTagDescriptor} */
					const tag = {
						tag: "script",
						attrs: { type: "importmap" },
						children: JSON.stringify({
							imports: prefixImports(unprefixed, pageBase)
						}).replace(/</g, "\\u003c"),
						injectTo: "head-prepend"
					};
					tags.push(tag);
					return tags;
				});
		});
	}
}

/**
 * Returns the prefix of every address in the map for a base URL.
 * @param {string} base the expanded base URL
 * @returns {string} the base, or the base made URL-like when a map would read it as bare
 */
const toPrefix = (base) =>
	RESOLVABLE_SPECIFIER_REGEXP.test(base) ? base : `./${base}`;

/**
 * Prefixes the aliases and files of an import map with a base URL.
 * @param {Record<string, string>} imports the files by alias, relative to the output directory
 * @param {string} base the expanded base URL
 * @returns {Record<string, string>} the import map's `imports`
 */
const prefixImports = (imports, base) => {
	const prefix = toPrefix(base);
	/** @type {Record<string, string>} */
	const result = {};
	for (const key of Object.keys(imports)) {
		result[`${prefix}${key}`] = `${prefix}${imports[key]}`;
	}
	return result;
};

module.exports = ChunkImportMapPlugin;
