"use strict";

const { RuntimeGlobals } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "webworker",
	entry: {
		shared: "./shared.js",
		main: { import: "./index.js", dependOn: "shared" }
	},
	output: { filename: "[name]-entry.js" },
	optimization: { runtimeChunk: "single", chunkIds: "named" },
	plugins: [
		// as a plugin's own chunk format does, whose entries load what they depend on
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.additionalChunkRuntimeRequirements.tap(
					"Test",
					(chunk, set, { chunkGraph }) => {
						if (chunkGraph.getNumberOfEntryModules(chunk) > 0) {
							set.add(RuntimeGlobals.startupEntrypoint);
						}
					}
				);
			});
		}
	]
};
