/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const createHash = require("../util/createHash");
const { digestNonNumericOnly } = require("../util/nonNumericOnlyHash");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation from "../Compilation.js" */

/**
 * Returns the hash every hash placeholder takes in the alias `output.chunkImportMap` imports a chunk by.
 * It hashes the chunk id alone, so it stays put when the chunk's content changes.
 * @param {Compilation} compilation the compilation instance
 * @param {Chunk} chunk the chunk
 * @returns {string} the alias hash
 */
const getChunkAliasHash = (compilation, chunk) => {
	const { hashFunction, hashSalt, hashDigest, hashDigestLength } =
		compilation.outputOptions;
	const hash = createHash(hashFunction);
	if (hashSalt) hash.update(hashSalt);
	hash.update(`chunk alias ${chunk.id}`);
	return digestNonNumericOnly(hash, hashDigest, hashDigestLength);
};

module.exports = getChunkAliasHash;
