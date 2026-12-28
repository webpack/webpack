/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Haijie Xie @hai-x
*/

"use strict";

const { RawSource } = require("webpack-sources");
const Compilation = require("../Compilation");
const createHash = require("../util/createHash");
const { toFileUrl } = require("../util/identifier");

/** @import Compiler from "../Compiler.js" */
/** @import Chunk from "../graph/Chunk.js" */
/** @import { AssetInfo } from "../Compilation.js" */

/**
 * @inline
 * @minLength 1
 * @typedef {string} NonEmptyString
 */

/**
 * @inline
 * @minLength 1
 * @absolutePath false
 * @typedef {string} NonEmptyRelativePath
 */

/**
 * The name of file.
 * @inline
 * @typedef {NonEmptyString} ManifestImportName
 */

/**
 * The entrypoint name.
 * @inline
 * @typedef {NonEmptyString} ManifestParentName
 */

/**
 * Describes a manifest entrypoint.
 * @definition
 * @typedef {object} ManifestEntrypoint
 * @property {ManifestImportName[]} imports Contains the names of entrypoints.
 * @property {ManifestParentName[]=} parents Contains the names of parent entrypoints.
 */

/**
 * Describes a manifest asset that links the emitted path to the producing asset.
 * @definition
 * @typedef {object} ManifestItem
 * @property {string} file The path absolute URL (this indicates that the path is absolute from the server's root directory) to file.
 * @property {string=} src The source path relative to the context.
 */

// A plugin types the fields its `generate` adds by declaration merging:
// `declare module "webpack" { interface ManifestObjectKnown { myField?: MyType } }`.
/**
 * The manifest object.
 * @augmentable
 * @typedef {object} ManifestObjectKnown
 * @property {Record<string, ManifestItem>} assets Contains the names of assets.
 * @property {Record<string, ManifestEntrypoint>} entrypoints Contains the names of entrypoints.
 */

// TODO in the next major release: drop the `Record<string, EXPECTED_ANY>` fallback; fields go in `ManifestObjectKnown` or the plugin's `T`
// types-coverage-ignore any: a plugin that names no `T` may add any field until the next major release
/**
 * @additionalProperties
 * @typedef {Record<string, EXPECTED_ANY>} ManifestObjectUnknown
 */

/**
 * @definition
 * @typedef {ManifestObjectKnown & ManifestObjectUnknown} ManifestObject
 */

/**
 * @schema plugins/ManifestPlugin
 * @template {ManifestObjectKnown} [T=ManifestObject]
 * @typedef {object} ManifestPluginOptions
 * @property {boolean=} entrypoints Enables/disables generation of the entrypoints manifest section.
 * @property {NonEmptyRelativePath=} filename Specifies the filename of the output file on disk. By default the plugin will emit `manifest.json` inside the 'output.path' directory.
 * @property {Filter=} filter Allows filtering the files which make up the manifest.
 * @property {Generate<T>=} generate A function that receives the manifest object, modifies it, and returns the modified manifest.
 * @property {string=} prefix Specifies a path prefix for all keys in the manifest.
 * @property {Serialize<T>=} serialize A function that receives the manifest object and returns the manifest string.
 */

/**
 * @inline
 * @tsType import('./ManifestPlugin').Filter
 * @typedef {(item: ManifestItem) => boolean} Filter
 */

/**
 * @inline
 * @tsType import('./ManifestPlugin').Generate
 * @template {ManifestObjectKnown} [T=ManifestObject]
 * @typedef {(manifest: ManifestObjectKnown & Partial<T>) => T} Generate
 */

/**
 * @inline
 * @tsType import('./ManifestPlugin').Serialize
 * @template {ManifestObjectKnown} [T=ManifestObject]
 * @typedef {(manifest: T) => string} Serialize
 */

const PLUGIN_NAME = "ManifestPlugin";

/**
 * Returns extname.
 * @param {string} filename filename
 * @returns {string} extname
 */
const extname = (filename) => {
	const replaced = filename.replace(/\?.*/, "");
	const split = replaced.split(".");
	const last = split.pop();
	if (!last) return "";
	return last && /^(?:gz|br|map)$/i.test(last)
		? `${split.pop()}.${last}`
		: last;
};

const DEFAULT_PREFIX = "[publicpath]";
const DEFAULT_FILENAME = "manifest.json";

/**
 * @template {ManifestObjectKnown} [T=ManifestObject] the manifest with the fields `generate` adds
 */
class ManifestPlugin {
	/**
	 * Creates an instance of ManifestPlugin.
	 * @param {ManifestPluginOptions<T>} options options
	 */
	constructor(options = {}) {
		/** @type {ManifestPluginOptions<T>} */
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
				() => require("../../schemas/plugins/ManifestPlugin.json"),
				this.options,
				{
					name: "ManifestPlugin",
					baseDataPath: "options"
				},
				(options) =>
					require("../../schemas/plugins/ManifestPlugin.check")(options)
			);
		});

		const entrypoints =
			this.options.entrypoints !== undefined ? this.options.entrypoints : true;
		const serialize =
			this.options.serialize ||
			((manifest) => JSON.stringify(manifest, null, 2));

		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: PLUGIN_NAME,
					stage: Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE
				},
				() => {
					const { hashDigestLength, hashFunction, hashDigest } =
						compilation.options.output;
					const publicPath = compilation.getPath(
						compilation.options.output.publicPath
					);

					/**
					 * Creates a hash reg exp.
					 * @param {string | string[]} value value
					 * @returns {RegExp} regexp to remove hash
					 */
					const createHashRegExp = (value) =>
						new RegExp(
							`(?:\\.${Array.isArray(value) ? `(${value.join("|")})` : value})(?=\\.)`,
							"gi"
						);

					/** @type {RegExp | undefined} */
					let hashRegExp;

					/**
					 * Lists every hash value an asset info records for its name.
					 * @param {AssetInfo | null} info asset info
					 * @returns {string[]} the hash values
					 */
					const getHashes = (info) => {
						/** @type {string[]} */
						const hashes = [];
						if (!info) return hashes;
						for (const hash of [
							info.contenthash,
							info.chunkhash,
							info.modulehash,
							info.fullhash
						]) {
							if (Array.isArray(hash)) hashes.push(...hash);
							else if (hash) hashes.push(hash);
						}
						return hashes;
					};

					// A related asset such as a source map carries the hash of the asset
					// it belongs to in its name, next to any hash of its own
					/** @type {Map<string, string[]>} */
					const relatedHashes = new Map();
					for (const { info } of compilation.getAssets()) {
						if (!info.related) continue;
						const hashes = getHashes(info);
						if (hashes.length === 0) continue;
						for (const related of Object.values(info.related)) {
							if (!related) continue;
							for (const file of Array.isArray(related) ? related : [related]) {
								if (typeof file !== "string") continue;
								const fileHashes = relatedHashes.get(file);
								if (fileHashes) {
									fileHashes.push(...hashes);
								} else {
									relatedHashes.set(file, [...hashes]);
								}
							}
						}
					}

					/**
					 * Removes the provided name from the manifest plugin.
					 * @param {string} name name
					 * @param {AssetInfo | null} info asset info
					 * @returns {string} hash removed name
					 */
					const removeHash = (name, info) => {
						// Handles hashes that match configured `hashDigestLength`
						// i.e. index.XXXX.html -> index.html (html-webpack-plugin)
						if (hashDigestLength <= 0) return name;
						const ownHashes = getHashes(info);
						// The recorded hash matches any length or digest encoding
						let result = name;
						for (const hash of [
							...ownHashes,
							...(relatedHashes.get(name) || [])
						]) {
							const marker = `.${hash}.`;
							// Adjacent markers share a dot, so one split leaves every second one
							while (result.includes(marker)) {
								result = result.split(marker).join(".");
							}
						}
						if (ownHashes.length > 0 && result !== name) return result;
						if (hashRegExp === undefined) {
							// A hash is never longer than the full digest of the configured function
							const maxLength = /** @type {string} */ (
								createHash(hashFunction).digest(hashDigest)
							).length;
							const minLength = Math.min(hashDigestLength, maxLength);
							hashRegExp = createHashRegExp(
								`[a-f0-9]{${minLength},${maxLength}}`
							);
						}
						// A hash no asset info records, such as one another plugin added
						return result.replace(hashRegExp, "");
					};

					/**
					 * Returns the preferred key for a chunk file.
					 * @param {Chunk} chunk chunk
					 * @param {string} file filename
					 * @returns {string} manifest key
					 */
					const preferredChunkKey = (chunk, file) => {
						const name = chunk.name || chunk.id;
						return name === null || name === undefined || name === ""
							? file
							: `${name}.${extname(file)}`;
					};

					// Reserve every preferred chunk key before resolving collisions.
					// Named chunks take precedence over unnamed numeric IDs.
					/** @type {Map<string, string>} */
					const chunkFileKeys = new Map();
					/** @type {Set<string>} */
					const chunkFiles = new Set();
					/** @type {Map<string, Map<string, string>>} */
					const alternateChunkKeys = new Map();
					for (const named of [true, false]) {
						for (const chunk of compilation.chunks) {
							if (chunk.isHotUpdate() || Boolean(chunk.name) !== named) {
								continue;
							}
							for (const file of chunk.files) {
								chunkFiles.add(file);
								const key = preferredChunkKey(chunk, file);
								const existing = chunkFileKeys.get(key);
								if (existing === undefined) {
									chunkFileKeys.set(key, file);
								} else if (existing !== file) {
									let alternates = alternateChunkKeys.get(key);
									if (alternates === undefined) {
										alternates = new Map();
										alternateChunkKeys.set(key, alternates);
									}
									alternates.set(file, file);
								}
							}
						}
					}
					for (const alternates of alternateChunkKeys.values()) {
						for (const file of alternates.keys()) {
							let key = file;
							for (
								let i = 1;
								chunkFileKeys.has(key) && chunkFileKeys.get(key) !== file;
								i++
							) {
								key = `${file}~${i}`;
							}
							alternates.set(file, key);
							chunkFileKeys.set(key, file);
						}
					}

					/**
					 * Returns the same resolved key for a chunk file in both manifest sections.
					 * @param {Chunk} chunk chunk
					 * @param {string} file filename
					 * @returns {string} manifest key
					 */
					const getChunkFileKey = (chunk, file) => {
						const key = preferredChunkKey(chunk, file);
						const alternates = alternateChunkKeys.get(key);
						return (alternates && alternates.get(file)) || key;
					};

					/** @type {Partial<ManifestObjectKnown>} */
					const parts = {};

					if (entrypoints) {
						/** @type {ManifestObjectKnown["entrypoints"]} */
						const entrypoints = {};

						for (const [name, entrypoint] of compilation.entrypoints) {
							/** @type {string[]} */
							const imports = [];

							for (const chunk of entrypoint.chunks) {
								for (const file of chunk.files) {
									imports.push(getChunkFileKey(chunk, file));
								}
							}

							/** @type {ManifestEntrypoint} */
							const item = { imports };
							const parents = entrypoint
								.getParents()
								.map((item) => /** @type {string} */ (item.name));

							if (parents.length > 0) {
								item.parents = parents;
							}

							entrypoints[name] = item;
						}

						parts.entrypoints = entrypoints;
					}

					/** @type {ManifestObjectKnown["assets"]} */
					const assets = {};

					/** @type {Map<string, ManifestItem | null>} */
					const itemsByFile = new Map();

					// Other assets must not take any key used by a chunk file.
					/** @type {Set<string>} */
					const takenKeys = new Set(chunkFileKeys.keys());
					// Assets sharing a key, such as maps of two `bundle.[contenthash].js`
					/** @type {Set<string>} */
					const sharedKeys = new Set();
					/** @type {Set<string>} */
					const assetKeys = new Set();
					for (const { name, info } of compilation.getAssets()) {
						const key = info.sourceFilename || removeHash(name, info);
						takenKeys.add(key);
						// a chunk file is keyed by its chunk instead
						if (info.hotModuleReplacement || chunkFiles.has(name)) continue;
						if (assetKeys.has(key)) sharedKeys.add(key);
						else assetKeys.add(key);
					}

					/**
					 * Processes the provided file.
					 * @param {string} file file
					 * @param {string=} usedName usedName
					 * @returns {void}
					 */
					const handleFile = (file, usedName) => {
						const cached = itemsByFile.get(file);
						if (cached !== undefined) {
							// Chunks can share a file but need separate keys in the manifest.
							if (cached && usedName !== undefined) {
								assets[usedName] = { ...cached };
							}
							return;
						}

						const asset = compilation.getAsset(file);
						if (!asset) return;
						const sourceFilename = asset.info.sourceFilename;
						let name =
							usedName ||
							sourceFilename ||
							// Fallback for unofficial plugins, just remove hash from filename
							removeHash(file, asset.info);
						if (
							usedName === undefined &&
							(chunkFileKeys.has(name) ||
								// one named by the shared key keeps it
								(sharedKeys.has(name) && name !== file))
						) {
							name = file;
							// its own file can be named like a chunk file as well
							for (let i = 1; takenKeys.has(name); i++) {
								name = `${file}~${i}`;
							}
							takenKeys.add(name);
						}

						const prefix = (
							this.options.prefix !== undefined
								? this.options.prefix
								: DEFAULT_PREFIX
						).replace(/\[publicpath\]/gi, () =>
							publicPath === "auto" ? "/" : publicPath
						);
						/** @type {ManifestItem} */
						const item = { file: toFileUrl(file, prefix) };

						if (sourceFilename) {
							item.src = sourceFilename;
						}

						if (this.options.filter) {
							const needKeep = this.options.filter(item);

							if (!needKeep) {
								itemsByFile.set(file, null);
								return;
							}
						}

						itemsByFile.set(file, item);
						assets[name] = item;
					};

					for (const chunk of compilation.chunks) {
						if (chunk.isHotUpdate()) continue;

						for (const auxiliaryFile of chunk.auxiliaryFiles) {
							handleFile(auxiliaryFile);
						}

						for (const file of chunk.files) {
							handleFile(file, getChunkFileKey(chunk, file));
						}
					}

					for (const asset of compilation.getAssets()) {
						if (asset.info.hotModuleReplacement) {
							continue;
						}

						handleFile(asset.name);
					}

					parts.assets = assets;
					// `entrypoints` stays unset when the `entrypoints` option is off
					let manifest = /** @type {T} */ (parts);

					if (this.options.generate) {
						manifest = this.options.generate(manifest);
					}

					compilation.emitAsset(
						this.options.filename || DEFAULT_FILENAME,
						new RawSource(serialize(manifest)),
						{ manifest: true }
					);
				}
			);
		});
	}
}

module.exports = ManifestPlugin;
