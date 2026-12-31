"use strict";

const webpack = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [{ test: /\.txt$/, type: "asset/inline" }]
	},
	plugins: [
		new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 1 }),
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.afterOptimizeChunks.tap("Test", () => {
					expect(compilation.chunks.size).toBe(1);
					const sizes = [...compilation.modules]
						.filter((module) => module.type === "asset/inline")
						.map((module) => module.size("javascript"));
					// 1 and 2 bytes: a fraction would make sums of sizes depend on their order.
					expect(sizes.sort()).toEqual([37, 39]);
				});
			});
		}
	]
};
