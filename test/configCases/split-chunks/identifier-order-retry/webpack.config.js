"use strict";

/** @import { Compiler, Module } from "../../../../" */

/** @type {import("../../../../").Configuration} */
module.exports = {
	optimization: {
		chunkIds: "named",
		splitChunks: {
			minSize: 0,
			maxAsyncRequests: 2,
			cacheGroups: {
				default: false,
				defaultVendors: false,
				shared: { chunks: "async", minChunks: 2 }
			}
		}
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.afterOptimizeChunks.tap("Test", (chunks) => {
					/** @type {string[][]} */
					const orders = [];
					for (const chunk of chunks) {
						if (chunk.chunkReason === undefined) continue;
						orders.push(
							Array.from(
								compilation.chunkGraph.getChunkModulesIterable(chunk),
								(module) =>
									/** @type {Module} */ (module).readableIdentifier(
										compilation.requestShortener
									)
							)
						);
					}
					// the split chunks get their modules in identifier order
					orders.sort((a, b) => (a.join(",") < b.join(",") ? -1 : 1));
					expect(orders).toEqual([
						["./a1.js", "./z1.js"],
						["./a2.js", "./z2.js"]
					]);
				});
			});
		}
	]
};
