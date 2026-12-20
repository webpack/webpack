/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const { compareModulesByIdentifier } = require("../util/comparators");
const createHash = require("../util/createHash");
const { toJsStringLiteral } = require("../util/identifier");

/** @import Compilation from "../Compilation.js" */
/** @import Chunk, { ChunkId } from "../graph/Chunk.js" */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

/** @type {WeakMap<Compilation, Map<Chunk, string>>} */
const versionsByCompilation = new WeakMap();

/**
 * Tells the HMR runtime which build each async chunk belongs to, so a chunk file a newer
 * build overwrote is held until the updates leading to it are applied.
 */
class HotModuleReplacementChunkVersionsRuntimeModule extends RuntimeModule {
	constructor() {
		super("hot module replacement chunk versions");
	}

	/**
	 * Whether a chunk's file states its version: a chunk some runtime loads through `import()`,
	 * even one that is initial for another entry.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @returns {boolean} true when the chunk is versioned
	 */
	static isVersioned(compilation, chunk) {
		if (
			chunk.hasRuntime() ||
			chunk.id === null ||
			compilation.chunkGraph.getChunkModulesIterableBySourceType(
				chunk,
				"javascript"
			) === undefined
		) {
			return false;
		}
		for (const chunkGroup of chunk.groupsIterable) {
			if (!chunkGroup.isInitial()) return true;
		}
		return false;
	}

	/**
	 * The version of a chunk: what its JavaScript modules are in this build.
	 * @param {Compilation} compilation the compilation
	 * @param {Chunk} chunk the chunk
	 * @returns {string} the version
	 */
	static getVersion(compilation, chunk) {
		// Every runtime that can load the chunk and the chunk itself ask for it.
		let versions = versionsByCompilation.get(compilation);
		if (versions === undefined) {
			versions = new Map();
			versionsByCompilation.set(compilation, versions);
		}
		const cached = versions.get(chunk);
		if (cached !== undefined) return cached;
		const { chunkGraph } = compilation;
		const outputOptions = compilation.options.output;
		const hash = createHash(outputOptions.hashFunction);
		if (outputOptions.hashSalt) hash.update(outputOptions.hashSalt);
		for (const module of chunkGraph.getOrderedChunkModulesIterableBySourceType(
			chunk,
			"javascript",
			compareModulesByIdentifier
		) || []) {
			hash.update(`${chunkGraph.getModuleId(module)}|`);
			hash.update(`${chunkGraph.getModuleHash(module, chunk.runtime)}|`);
		}
		const version = /** @type {string} */ (
			hash.digest(outputOptions.hashDigest)
		).slice(0, outputOptions.hashDigestLength);
		versions.set(chunk, version);
		return version;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return RuntimeModule.NO_CHUNK_HANDLERS;
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<HotModuleReplacementChunkVersionsRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const compilation = this.compilation;
		/** @type {Record<ChunkId, string>} */
		const versions = Object.create(null);
		for (const chunk of this.chunk.getAllAsyncChunks()) {
			if (
				!HotModuleReplacementChunkVersionsRuntimeModule.isVersioned(
					compilation,
					chunk
				)
			) {
				continue;
			}
			versions[/** @type {ChunkId} */ (chunk.id)] =
				HotModuleReplacementChunkVersionsRuntimeModule.getVersion(
					compilation,
					chunk
				);
		}
		// A hot update re-runs this module, so the runtime then expects the new versions.
		// No prototype, so a chunk id like `toString` reads no inherited member; a
		// literal can't also hold a `__proto__` key, which then sets the prototype.
		const entries = toJsStringLiteral(versions).slice(1, -1);
		return `${RuntimeGlobals.hmrChunkVersions} = { ${"__proto__" in versions ? entries : `__proto__: null${entries && `, ${entries}`}`} };`;
	}
}

module.exports = HotModuleReplacementChunkVersionsRuntimeModule;
