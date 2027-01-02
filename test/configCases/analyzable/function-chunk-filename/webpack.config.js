"use strict";

// A function `chunkFilename` bakes right away when its answer holds no hash, and is
// asked again by the deferred pass when it does. `realContentHash` is beside the point
// here: the entry the stand-in lands in is not named by its own content either way.

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {number} index position in this array, and so the entry's emitted name
 * @param {NonNullable<Configuration["output"]>["chunkFilename"]} chunkFilename filename
 * @param {boolean} analyzable whether the import is expected to bake
 * @param {boolean=} realContentHash whether a stale name gets corrected
 * @returns {Configuration} configuration
 */
const base = (index, chunkFilename, analyzable, realContentHash = false) => ({
	target: "node",
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named", splitChunks: false, realContentHash },
	output: { module: true, chunkFilename, publicPath: "auto" },
	plugins: [
		new webpack.DefinePlugin({
			__ANALYZABLE__: JSON.stringify(analyzable),
			__INDEX__: JSON.stringify(index)
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	// Returns a plain template — the same answer whatever the hashes are.
	base(0, (pathData) => `a-${pathData.chunk.name}/[name].mjs`, true),
	// Returns a template carrying a hash placeholder.
	base(1, () => "b-[name].[contenthash].mjs", true),
	// The same template, deferred: the pass asks again once the hash is settled.
	base(2, () => "d-[name].[contenthash].mjs", true, true),
	// Builds the name from a hash itself, and is asked again the same way.
	base(
		3,
		(pathData) =>
			`e-[name].${
				/** @type {Record<string, string>} */ (pathData.chunk.contentHash)
					.javascript
			}.mjs`,
		true,
		true
	),
	// Builds the name from a hash itself, and is asked again the same way.
	base(
		4,
		(pathData) =>
			`c-[name].${
				/** @type {Record<string, string>} */ (pathData.chunk.contentHash)
					.javascript
			}.mjs`,
		true
	),
	// Reads what names the asset but is not a hash — the same answer both times.
	base(5, (pathData) => `f-[name].${pathData.runtime}.mjs`, true),
	// The placeholder form of the same, resolved rather than asked for.
	base(6, "g-[name].[runtime].mjs", true),
	// Asks which hashes the chunk carries, which is settled no earlier than their
	// values are — so the answer is deferred just the same.
	base(
		7,
		(pathData) =>
			`h-[name].${Object.keys(
				/** @type {Record<string, string>} */ (pathData.chunk.contentHash)
			).join("-")}.mjs`,
		true,
		true
	),
	// Asks for a content hash another plugin gives only some chunks, and not this one.
	base(
		8,
		(pathData) =>
			/** @type {Record<string, string>} */ (pathData.chunk.contentHash).other
				? "i-[name].other.mjs"
				: "i-[name].mjs",
		true
	),
	// Builds the name from a content hash every chunk carries, but not its own one.
	base(
		9,
		(pathData) =>
			`j-[name].${
				/** @type {Record<string, string>} */ (
					pathData.chunk.contentHash
				).css.slice(0, 8)
			}.mjs`,
		true
	),
	// Looks for a content hash by listing the ones the chunk carries.
	base(
		10,
		(pathData) =>
			Object.keys(
				/** @type {Record<string, string>} */ (pathData.chunk.contentHash)
			).includes("css")
				? "k-[name].css.mjs"
				: "k-[name].mjs",
		true
	),
	// Asks for one content hash the chunk carries and one it does not.
	base(
		11,
		(pathData) => {
			const { css, other } = /** @type {Record<string, string>} */ (
				pathData.chunk.contentHash
			);
			return css && !other ? "l-[name].css.mjs" : "l-[name].mjs";
		},
		true
	),
	// Names nothing for a chunk without a content hash every chunk carries.
	base(
		12,
		(pathData) =>
			/** @type {Record<string, string>} */ (pathData.chunk.contentHash).css &&
			"m-[name].mjs",
		true
	),
	// Lists the content hashes for some compilation hashes only.
	base(
		13,
		(pathData) =>
			/** @type {string} */ (pathData.hash).startsWith("012") ||
			Object.keys(
				/** @type {Record<string, string>} */ (pathData.chunk.contentHash)
			).length === 1
				? "n-[name].mjs"
				: "n-[name].many.mjs",
		true
	)
];
