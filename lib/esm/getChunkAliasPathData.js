/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { toFilenameSafeName } = require("../util/identifier");
const getChunkAliasHash = require("./getChunkAliasHash");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation, { PathDataChunk } from "../Compilation.js" */

/**
 * Returns the path data a chunk's file name template takes for the alias `output.chunkImportMap` imports it by.
 * Every hash in it is the chunk's alias hash, which stays put when the chunk's content changes.
 * @param {Compilation} compilation the compilation instance
 * @param {Chunk} chunk the chunk
 * @returns {PathDataChunk} the path data
 */
const getChunkAliasPathData = (compilation, chunk) => {
	const hash = getChunkAliasHash(compilation, chunk);
	return {
		hash,
		chunk: {
			id: /** @type {string | number} */ (chunk.id),
			name: chunk.name ? toFilenameSafeName(chunk.name) : undefined,
			hash,
			contentHash: { javascript: hash }
		},
		runtime: chunk.runtime,
		contentHashType: "javascript"
	};
};

module.exports = getChunkAliasPathData;
