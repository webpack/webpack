/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const { reEncodeDigest } = require("../template/TemplatedPathPlugin");
const { getDigestEncoding } = require("../util/hash/hash-digest");
const { getFileReference, toFileReference } = require("../util/identifier");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compilation from "../Compilation.js" */

// `[fullhash]` or `[fullhash:<length>]`; one placeholder at a time, so a digested
// one elsewhere in the name does not hide it.
const RUNTIME_FULL_HASH_REGEXP = /\[fullhash(?::\d+)?\]/;

/**
 * Whether the runtime needs `getFullHash` to build a binary's name. A `[hash]` next to
 * a module resolves to that module's hash, not the compilation's, so only the explicit
 * `[fullhash]` spelling asks for it - and a digest is inlined rather than read.
 * @param {string} filename `output.webassemblyModuleFilename`
 * @returns {boolean} true when the runtime reads the compilation hash
 */
const needsRuntimeFullHash = (filename) =>
	RUNTIME_FULL_HASH_REGEXP.test(filename);

/**
 * The compilation-hash half of the `getPath` data for interpolating
 * `output.webassemblyModuleFilename` into runtime code.
 * @param {Compilation} compilation the compilation
 * @returns {{ hash: string, hashWithLength: (length: number) => string, hashWithDigest: (digest: string, length?: number) => string }} the fields
 */
const fullHashPathData = (compilation) => ({
	hash: `" + ${RuntimeGlobals.getFullHash}() + "`,
	hashWithLength: (length) =>
		`" + ${RuntimeGlobals.getFullHash}().slice(0, ${length}) + "`,
	// A digest re-encodes the hash, which the runtime expression above cannot carry, so
	// the settled value is inlined instead - byte-identical to the emitted filename.
	hashWithDigest: (digest, length) => {
		const { fullHash } = compilation;
		const { hashFunction, hashDigest } = compilation.options.output;
		// Pre-hash pass: a stand-in, replaced on the post-hash re-render that
		// `needsInlinedFullHash` asks for. Matches `GetFullHashRuntimeModule`.
		if (!fullHash) return length ? "x".repeat(length) : "x";
		const hash = reEncodeDigest(
			fullHash,
			getDigestEncoding(hashFunction, hashDigest) || "hex",
			digest
		);
		return length ? hash.slice(0, length) : hash;
	}
});

/**
 * `output.webassemblyModuleFilename` as the chunk's wasm loader reaches the binary.
 * @param {Compilation} compilation the compilation
 * @param {Chunk} chunk the chunk whose runtime loads the binary
 * @returns {string} the filename template the runtime interpolates
 */
const getWasmModuleFilenameTemplate = (compilation, chunk) => {
	const entryOptions = chunk.getEntryOptions();
	const { webassemblyModuleFilename, wasmLoading } = compilation.options.output;
	return toFileReference(
		webassemblyModuleFilename,
		getFileReference(
			entryOptions && entryOptions.wasmLoading !== undefined
				? entryOptions.wasmLoading
				: wasmLoading
		)
	);
};

module.exports.fullHashPathData = fullHashPathData;
module.exports.getWasmModuleFilenameTemplate = getWasmModuleFilenameTemplate;
module.exports.needsRuntimeFullHash = needsRuntimeFullHash;
