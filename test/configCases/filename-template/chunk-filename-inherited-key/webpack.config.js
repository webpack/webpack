"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = [
	{
		target: "node",
		optimization: { chunkIds: "deterministic" },
		output: {
			chunkFilename: "[name].js"
		}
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
