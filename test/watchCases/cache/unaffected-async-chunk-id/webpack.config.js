"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../.." */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: { main: "./index.js", trigger: "./tick.js" },
	cache: { type: "memory" },
	experiments: { cacheUnaffected: true },
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("LazyChunkId", (compilation) => {
				compilation.hooks.optimizeChunkIds.tap("LazyChunkId", (chunks) => {
					for (const chunk of chunks) {
						if (chunk.name === "lazy") {
							chunk.id = `lazy-${currentWatchStep.step}`;
							chunk.ids = [chunk.id];
						}
					}
				});
			});
		}
	]
};
