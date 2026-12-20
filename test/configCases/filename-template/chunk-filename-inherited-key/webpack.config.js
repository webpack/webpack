"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "node",
		// String ids: an index key on any prototype slows array code for the
		// rest of the process, as V8 never restores its no-elements fast paths.
		optimization: { chunkIds: false },
		output: {
			chunkFilename: "[name].js"
		},
		plugins: [
			(compiler) => {
				compiler.hooks.compilation.tap("Test", (compilation) => {
					compilation.hooks.chunkIds.tap("Test", (chunks) => {
						for (const chunk of chunks) {
							chunk.id = chunk.name ? `id-${chunk.name}` : "unnamed";
							chunk.ids = [chunk.id];
						}
					});
				});
			}
		]
	},
	{
		target: "node",
		entry: "./static.js",
		optimization: { chunkIds: "named" },
		output: {
			// both static chunks share the url `chunkId + ".static.js"`
			chunkFilename: (pathData) =>
				pathData.chunk.name && pathData.chunk.name.startsWith("static-")
					? "[id].static.js"
					: "[id].js"
		}
	}
];
