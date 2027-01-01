"use strict";

// How deep the entry is emitted follows from the content hashes its chunk carries,
// which is settled only after the import it holds is written.

/** @import { Chunk, Configuration } from "../../../../" */

/**
 * @param {string} name the case, which its chunk is named after
 * @param {(contentHash: Chunk["contentHash"]) => string} directory where its entry goes
 * @param {boolean=} css whether every chunk gets a content hash for CSS too
 * @returns {Configuration} the configuration
 */
const build = (name, directory, css = true) => ({
	name,
	target: "node",
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named", splitChunks: false },
	experiments: { css },
	output: {
		module: true,
		publicPath: "auto",
		filename: ({ chunk }) =>
			`${directory(/** @type {Chunk} */ (chunk).contentHash)}${name}.mjs`,
		chunkFilename: `lazy-${name}.mjs`
	}
});

/** @type {Configuration[]} */
module.exports = [
	build("deeper-with", (hashes) => (hashes.other ? "a/b/" : "")),
	build("deeper-without", (hashes) => (hashes.other ? "" : "a/b/")),
	build("listed", (hashes) => `${Object.keys(hashes).sort().join("/")}/`),
	build(
		"listed-alone",
		(hashes) => `${Object.keys(hashes).sort().join("/")}/`,
		false
	),
	build("looked-up", (hashes) =>
		Object.keys(hashes).includes("css") ? "a/b/" : ""
	),
	build("mixed", (hashes) => (hashes.css && !hashes.other ? "a/b/" : "")),
	// Carried by every chunk, though not the one the name is read for.
	build("named", (hashes) => `${hashes.css.slice(0, 4)}/`)
];
