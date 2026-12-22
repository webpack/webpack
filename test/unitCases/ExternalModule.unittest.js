"use strict";

const webpack = require("../../");

const {
	ChunkGraph,
	ExternalModule,
	ModuleGraph,
	util: { createHash }
} = webpack;

/** @import { ChunkGraph as ChunkGraphType, Compilation, ExternalModule as ExternalModuleType } from "../../" */

/**
 * @param {ExternalModuleType} module the external
 * @param {ChunkGraphType} chunkGraph the chunk graph
 * @param {Compilation["runtimeTemplate"]=} runtimeTemplate the runtime template
 * @returns {string} the module's hash
 */
const hashOf = (module, chunkGraph, runtimeTemplate) => {
	const hash = createHash("md4");
	module.updateHash(hash, { chunkGraph, runtime: undefined, runtimeTemplate });
	return /** @type {string} */ (hash.digest("hex"));
};

describe("ExternalModule", () => {
	it("should hash a module external outside the chunk graph", () => {
		const module = new ExternalModule("node:os", "module", "node:os");
		const chunkGraph = new ChunkGraph(new ModuleGraph(), "md4");
		const compiler = webpack({ context: __dirname });
		const compilation = compiler.newCompilation(
			compiler.newCompilationParams()
		);
		// A compilation that never placed the external, and none at all, as a
		// plugin hashing a module by hand may pass.
		compilation.modules.add(module);
		expect(hashOf(module, chunkGraph, compilation.runtimeTemplate)).toMatch(
			/^[0-9a-f]+$/
		);
		expect(hashOf(module, chunkGraph)).toMatch(/^[0-9a-f]+$/);
	});
});
