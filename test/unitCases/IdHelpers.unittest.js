"use strict";

const Chunk = require("../../lib/graph/Chunk");
const ChunkGraph = require("../../lib/graph/ChunkGraph");
const ModuleGraph = require("../../lib/graph/ModuleGraph");
const { getShortChunkName } = require("../../lib/ids/IdHelpers");
const RawModule = require("../../lib/module/RawModule");

/**
 * @param {RawModule} module the module, named by its resource
 * @param {string} resource the resource path
 * @returns {RawModule} the module
 */
const withResource = (module, resource) => {
	module.nameForCondition = () => resource;
	return module;
};

describe("IdHelpers", () => {
	describe("getShortChunkName", () => {
		const createChunk = () => {
			const chunkGraph = new ChunkGraph(new ModuleGraph(), "md4");
			const chunk = new Chunk("chunk", false);
			chunkGraph.connectChunkAndModule(
				chunk,
				withResource(new RawModule("a", "a"), "/context/src/a.js")
			);
			chunkGraph.connectChunkAndModule(
				chunk,
				withResource(new RawModule("b", "b"), "/context/src/b-c.js")
			);
			return { chunk, chunkGraph };
		};

		it("names a chunk the same with and without an object to cache on", () => {
			const root = {};
			const names = [undefined, root, root].map((associatedObjectForCache) => {
				const { chunk, chunkGraph } = createChunk();
				return getShortChunkName(
					chunk,
					chunkGraph,
					"/context",
					"-",
					"md4",
					associatedObjectForCache
				);
			});
			expect(names).toEqual([
				"src_a_js-src_b-c_js",
				"src_a_js-src_b-c_js",
				"src_a_js-src_b-c_js"
			]);
		});
	});
});
