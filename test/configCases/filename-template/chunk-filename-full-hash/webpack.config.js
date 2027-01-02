"use strict";

/** @import { Configuration } from "../../../../" */

/** @typedef {NonNullable<NonNullable<Configuration["output"]>["chunkFilename"]>} ChunkFilename */

/**
 * @param {string} name the case, which its files are emitted under
 * @param {Configuration} options what names the lazy chunk
 * @returns {Configuration} the configuration
 */
const build = (name, options) => ({
	name,
	target: "node",
	mode: "development",
	devtool: false,
	entry: "./index.js",
	...options,
	output: {
		filename: `${name}/main.js`,
		cssChunkFilename: `${name}/[name].css`,
		...options.output
	}
});

/**
 * @param {string} name the case
 * @param {ChunkFilename} chunkFilename names every lazy chunk
 * @returns {Configuration} the configuration
 */
const byChunkFilename = (name, chunkFilename) =>
	build(name, { output: { chunkFilename } });

/**
 * @param {string} name the case
 * @param {ChunkFilename} filename names the one chunk of a cache group
 * @returns {Configuration} the configuration
 */
const byCacheGroup = (name, filename) =>
	build(name, {
		output: { chunkFilename: `${name}/[id].js` },
		optimization: {
			splitChunks: {
				chunks: "all",
				cacheGroups: {
					default: false,
					defaultVendors: false,
					lazy: { test: /lazy\.js$/, name: "lazy", enforce: true, filename }
				}
			}
		}
	});

/** @type {Configuration[]} */
module.exports = [
	byChunkFilename("fn-hash", ({ hash }) => `fn-hash/lazy.${hash}.js`),
	byChunkFilename(
		"fn-slice",
		({ hash }) => `fn-slice/lazy.${/** @type {string} */ (hash).slice(0, 6)}.js`
	),
	byChunkFilename("fn-template", () => "fn-template/[name].[fullhash].js"),
	byChunkFilename("fn-length", () => "fn-length/[name].[fullhash:6].js"),
	byChunkFilename("fn-digest", () => "fn-digest/[name].[fullhash:base62].js"),
	byChunkFilename(
		"fn-runtime",
		({ runtime }) => `fn-runtime/lazy.${runtime}.js`
	),
	// Reads no compilation hash, and the hash it reads is not known before hashing.
	byChunkFilename(
		"fn-content-hash",
		({ chunk }) =>
			`fn-content-hash/lazy.${
				/** @type {import("../../../../").Chunk} */ (
					chunk
				).contentHash.javascript.slice(0, 8)
			}.js`
	),
	// Throws for a chunk without that content hash, which must not fail the build.
	byChunkFilename(
		"fn-throws-early",
		({ chunk }) =>
			`fn-throws-early/lazy.${
				/** @type {import("../../../../").Chunk} */ (
					chunk
				).contentHash.css.slice(0, 8)
			}.js`
	),
	// Reads an untruncated content hash, which is not known before hashing either.
	byChunkFilename(
		"fn-content-hash-full",
		({ chunk }) =>
			`fn-content-hash-full/lazy.${
				/** @type {import("../../../../").Chunk} */ (
					chunk
				).contentHashFull.javascript.slice(0, 8)
			}.[fullhash].js`
	),
	// Read the compilation hash only for a chunk another plugin put no content hash on.
	byChunkFilename("fn-lacks-other-hash", ({ chunk }) =>
		/** @type {import("../../../../").Chunk} */ (chunk).contentHash.other
			? "fn-lacks-other-hash/[name].js"
			: "fn-lacks-other-hash/[name].[fullhash].js"
	),
	byChunkFilename("fn-not-in-hashes", ({ chunk }) =>
		"other" in /** @type {import("../../../../").Chunk} */ (chunk).contentHash
			? "fn-not-in-hashes/[name].js"
			: "fn-not-in-hashes/[name].[fullhash].js"
	),
	// Reads the compilation hash only for a chunk carrying one of them but not the other.
	byChunkFilename("fn-mixes-hashes", ({ chunk }) => {
		const { contentHash } = /** @type {import("../../../../").Chunk} */ (chunk);
		return "css" in contentHash && !("other" in contentHash)
			? "fn-mixes-hashes/[name].[fullhash].js"
			: "fn-mixes-hashes/[name].js";
	}),
	// Looks for more content hashes than it is asked about one by one.
	byChunkFilename("fn-asks-many-hashes", ({ chunk }) => {
		const { contentHash } = /** @type {import("../../../../").Chunk} */ (chunk);
		return ["a", "b", "c", "d", "e", "f"].filter((type) => type in contentHash)
			.length === 0
			? "fn-asks-many-hashes/[name].[fullhash].js"
			: "fn-asks-many-hashes/[name].js";
	}),
	// Looks for a content hash by listing the ones the chunk carries.
	byChunkFilename("fn-lists-hashes", ({ chunk }) =>
		Object.keys(
			/** @type {import("../../../../").Chunk} */ (chunk).contentHash
		).includes("css")
			? "fn-lists-hashes/[name].[fullhash].js"
			: "fn-lists-hashes/[name].js"
	),
	byCacheGroup("group-template", "group-template/[name].[fullhash].js"),
	byCacheGroup("group-digest", "group-digest/[name].[fullhash:base62].js"),
	byCacheGroup("group-fn", ({ hash }) => `group-fn/lazy.${hash}.js`)
];
