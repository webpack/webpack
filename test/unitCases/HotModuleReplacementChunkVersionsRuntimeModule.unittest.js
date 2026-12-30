"use strict";

const { AsyncSeriesHook } = require("tapable");
const Chunk = require("../../lib/graph/Chunk");
const ChunkGraph = require("../../lib/graph/ChunkGraph");
const ModuleGraph = require("../../lib/graph/ModuleGraph");
const HotModuleReplacementChunkVersionsRuntimeModule = require("../../lib/hmr/HotModuleReplacementChunkVersionsRuntimeModule");
const RawModule = require("../../lib/module/RawModule");

/** @typedef {import("../../lib/Compilation")} Compilation */
/** @typedef {import("../../lib/Compiler")} Compiler */
/** @typedef {import("../../declarations/WebpackOptions").OutputNormalized} OutputNormalized */
/** @typedef {import("../../declarations/WebpackOptions").WebpackOptionsNormalized} WebpackOptionsNormalized */

/**
 * @typedef {object} Builds
 * @property {(output: OutputNormalized, hashes: string[]) => string} version the chunk's version in the next build, with these module hashes
 */

/**
 * Successive builds of one compiler with one chunk holding the same modules.
 * @param {string[]} identifiers identifiers of the chunk's modules
 * @returns {Builds} the builds
 */
const createBuilds = (identifiers) => {
	const modules = identifiers.map(
		(identifier) => new RawModule("", identifier)
	);
	const compiler = /** @type {Compiler} */ ({});
	const chunk = new Chunk("main", false);
	chunk.id = "main";
	return {
		version: (output, hashes) => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "xxhash64");
			for (let i = 0; i < modules.length; i++) {
				chunkGraph.connectChunkAndModule(chunk, modules[i]);
				chunkGraph.setModuleId(modules[i], identifiers[i]);
				chunkGraph.setModuleHashes(
					modules[i],
					chunk.runtime,
					hashes[i],
					hashes[i]
				);
			}
			const compilation = /** @type {Compilation} */ ({
				compiler,
				chunkGraph,
				options: /** @type {WebpackOptionsNormalized} */ ({ output }),
				hooks: { afterSeal: new AsyncSeriesHook([]) }
			});
			return HotModuleReplacementChunkVersionsRuntimeModule.getVersion(
				compilation,
				chunk
			);
		}
	};
};

/**
 * @returns {OutputNormalized} the output options a version reads
 */
const createOutput = () =>
	/** @type {OutputNormalized} */ ({
		hashFunction: "md4",
		hashDigest: "hex",
		hashDigestLength: 8
	});

describe("HotModuleReplacementChunkVersionsRuntimeModule.getVersion", () => {
	it("keeps the version while module ids and hashes stay the same", () => {
		const { version } = createBuilds(["./a.js", "./b.js"]);
		const output = createOutput();
		const first = version(output, ["a1", "b1"]);
		expect(version(output, ["a1", "b1"])).toBe(first);
		expect(version(output, ["a1", "b2"])).not.toBe(first);
	});

	it("versions again when a plugin changes the output options in place", () => {
		const { version } = createBuilds(["./a.js"]);
		const output = createOutput();
		const first = version(output, ["a1"]);
		expect(first).toHaveLength(8);
		output.hashDigestLength = 12;
		const second = version(output, ["a1"]);
		expect(second).toHaveLength(12);
		expect(second.startsWith(first)).toBe(true);
	});
});
