/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { someInIterable } = require("../util/IterableHelpers");
const { intersectRuntime } = require("../util/runtime");

/** @import Chunk from "../graph/Chunk.js" */
/** @import ChunkGraph from "../graph/ChunkGraph.js" */
/** @import Entrypoint from "../graph/Entrypoint.js" */
/** @import Module from "../module/Module.js" */
/** @import ModuleGraph from "../graph/ModuleGraph.js" */
/** @import Hash from "../util/Hash.js" */
/** @import { ChunkHashContext } from "../Compilation.js" */

/**
 * Returns chunks.
 * @param {Entrypoint} entrypoint a chunk group
 * @param {(Chunk | null)=} excludedChunk1 current chunk which is excluded
 * @param {(Chunk | null)=} excludedChunk2 runtime chunk which is excluded
 * @returns {Set<Chunk>} chunks
 */
const getAllChunks = (entrypoint, excludedChunk1, excludedChunk2) => {
	/** @type {Set<Entrypoint>} */
	const queue = new Set([entrypoint]);
	/** @type {Mutable<Set<Entrypoint>>} */
	const groups = new Set();
	for (const group of queue) {
		if (group !== entrypoint) {
			groups.add(group);
		}
		for (const parent of group.parentsIterable) {
			if (parent.isEntrypoint()) queue.add(parent);
		}
	}
	groups.add(entrypoint);

	/** @type {Set<Chunk>} */
	const chunks = new Set();
	for (const group of groups) {
		for (const chunk of group.chunks) {
			if (chunk === excludedChunk1) continue;
			if (chunk === excludedChunk2) continue;
			chunks.add(chunk);
		}
	}
	return chunks;
};

/**
 * Returns } Object containing chunk entries and runtime chunk.
 * @param {Chunk} chunk The chunk to get information for
 * @param {ChunkGraph} chunkGraph The chunk graph containing the chunk
 * @returns {{ entries: [Module, Entrypoint | undefined][], runtimeChunk: Chunk | null }} Object containing chunk entries and runtime chunk
 */
function getChunkInfo(chunk, chunkGraph) {
	const entries = [
		...chunkGraph.getChunkEntryModulesWithChunkGroupIterable(chunk)
	];
	const runtimeChunk =
		entries.length > 0
			? /** @type {Entrypoint[][]} */
				(entries)[0][1].getRuntimeChunk()
			: null;

	return {
		entries,
		runtimeChunk
	};
}

/**
 * Whether anything but the chunk's own startup reads the entry module from the module
 * registry: another entry of the same runtime running it, or a module importing it.
 * @param {Module} entryModule the entry module
 * @param {Chunk} chunk the chunk which has the module as entry
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true, when the entry module has to stay in the registry
 */
const isEntryModuleShared = (entryModule, chunk, chunkGraph, moduleGraph) => {
	for (const other of chunkGraph.getModuleEntryChunksIterable(entryModule)) {
		if (
			other !== chunk &&
			intersectRuntime(other.runtime, chunk.runtime) !== undefined
		) {
			return true;
		}
	}
	return someInIterable(
		moduleGraph.getIncomingConnectionsByOriginModule(entryModule),
		([originModule, connections]) =>
			originModule &&
			connections.some((c) => c.isTargetActive(chunk.runtime)) &&
			someInIterable(
				chunkGraph.getModuleRuntimes(originModule),
				(runtime) => intersectRuntime(runtime, chunk.runtime) !== undefined
			)
	);
};

/**
 * Whether the startup of the chunk has to run the entry module through the module
 * registry, whatever its code looks like, rather than being able to inline it.
 * @param {Module} entryModule the entry module
 * @param {Entrypoint} entrypoint the entrypoint of the entry module
 * @param {Chunk} chunk the chunk which has the module as entry
 * @param {ChunkGraph} chunkGraph the chunk graph
 * @param {ModuleGraph} moduleGraph the module graph
 * @returns {boolean} true, when the entry module can't be inlined
 */
const isEntryModuleRegistered = (
	entryModule,
	entrypoint,
	chunk,
	chunkGraph,
	moduleGraph
) =>
	// `splitChunks` can move the entry to a chunk this one loads.
	!chunkGraph.isModuleInChunk(entryModule, chunk) ||
	// `dependOn` parents have to execute first.
	(!chunk.hasRuntime() &&
		(chunkGraph.getNumberOfEntryModules(chunk) !== 1 ||
			entrypoint.getParents().length > 0)) ||
	getAllChunks(entrypoint, chunk, entrypoint.getRuntimeChunk()).size > 0 ||
	isEntryModuleShared(entryModule, chunk, chunkGraph, moduleGraph);

/**
 * Creates a chunk hash handler
 * @param {string} name The name of the chunk
 * @returns {(chunk: Chunk, hash: Hash, { chunkGraph }: ChunkHashContext) => void} The chunk hash handler
 */
function createChunkHashHandler(name) {
	/**
	 * Processes the provided chunk.
	 * @param {Chunk} chunk The chunk to get information for
	 * @param {Hash} hash The hash to update
	 * @param {ChunkHashContext} chunkHashContext The chunk hash context
	 * @returns {void}
	 */
	return (chunk, hash, { chunkGraph }) => {
		if (chunk.hasRuntime()) return;
		const { entries } = getChunkInfo(chunk, chunkGraph);
		hash.update(name);
		hash.update("1");

		const { updateHashForEntryStartup } = require("./StartupHelpers");

		updateHashForEntryStartup(hash, chunkGraph, entries, chunk);
	};
}

module.exports.createChunkHashHandler = createChunkHashHandler;
module.exports.getAllChunks = getAllChunks;
module.exports.getChunkInfo = getChunkInfo;
module.exports.isEntryModuleRegistered = isEntryModuleRegistered;
module.exports.isEntryModuleShared = isEntryModuleShared;
