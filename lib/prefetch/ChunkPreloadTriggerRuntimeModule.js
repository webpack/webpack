/*
	MIT License https://www.opensource.org/licenses/mit-license.php
*/

"use strict";

const RuntimeGlobals = require("../runtime/RuntimeGlobals");
const RuntimeModule = require("../runtime/RuntimeModule");
const Template = require("../template/Template");
const { toJsStringLiteral } = require("../util/identifier");

/** @import { ChunkChildIdsByOrdersMap } from "../graph/Chunk.js" */
/** @import { Attached } from "../runtime/RuntimeModule.js" */

class ChunkPreloadTriggerRuntimeModule extends RuntimeModule {
	/**
	 * @param {ChunkChildIdsByOrdersMap} chunkMap map from chunk to chunks
	 * @param {string=} handlerKey the `ensureChunkHandlers` key to install under (default `"preload"`); `"cssPreload"` preloads only the CSS handler so it stays CSS-only even when the build also registers a JS preload handler
	 */
	constructor(chunkMap, handlerKey = "preload") {
		super(`chunk ${handlerKey} trigger`, RuntimeModule.STAGE_TRIGGER);
		/** @type {ChunkChildIdsByOrdersMap} */
		this.chunkMap = chunkMap;
		/** @type {string} */
		this.handlerKey = handlerKey;
	}

	/**
	 * The `[handlerMap, key]` pairs this module installs onto a chunk handler map
	 * such as `__webpack_require__.f`, or `null` where it cannot name them.
	 * @returns {[string, string][] | null} installed chunk handlers (do not mutate)
	 */
	getInstalledChunkHandlers() {
		return [[RuntimeGlobals.ensureChunkHandlers, this.handlerKey]];
	}

	/**
	 * Generates runtime code for this runtime module.
	 * @this {Attached<ChunkPreloadTriggerRuntimeModule>}
	 * @returns {string | null} runtime code
	 */
	generate() {
		const { chunkMap, handlerKey } = this;
		const compilation = this.compilation;
		const { runtimeTemplate } = compilation;
		// `cssPreload` calls only the CSS preload handler (`preloadChunkHandlers.s`)
		// so it stays CSS-only regardless of a JS preload handler registered
		// elsewhere; plain `preload` fans out to every handler via `preloadChunk`.
		const body =
			handlerKey === "cssPreload"
				? [
						`var handler = ${RuntimeGlobals.preloadChunkHandlers}.s;`,
						"var chunks = chunkToChildrenMap[chunkId];",
						"if (handler && Array.isArray(chunks)) chunks.forEach(handler);"
					]
				: [
						"var chunks = chunkToChildrenMap[chunkId];",
						`Array.isArray(chunks) && chunks.map(${RuntimeGlobals.preloadChunk});`
					];
		return Template.asString([
			`var chunkToChildrenMap = ${toJsStringLiteral(chunkMap, "\t")};`,
			`${
				RuntimeGlobals.ensureChunkHandlers
			}.${handlerKey} = ${runtimeTemplate.basicFunction("chunkId", body)};`
		]);
	}
}

module.exports = ChunkPreloadTriggerRuntimeModule;
