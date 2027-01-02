"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
const base = {
	mode: "production",
	optimization: {
		minimize: false
	},
	performance: {
		hints: "warning",
		asyncChunkWaterfalls: true
	}
};

/** @type {Configuration[]} */
module.exports = [
	{
		...base,
		name: "shared",
		optimization: {
			...base.optimization,
			splitChunks: {
				cacheGroups: {
					shared: {
						test: /shared\.js$/,
						name: "shared",
						chunks: "async",
						enforce: true
					}
				}
			}
		}
	},
	{
		...base,
		// Every import() shares one chunk, so one request loads the whole chain.
		name: "merged",
		plugins: [new webpack.optimize.LimitChunkCountPlugin({ maxChunks: 2 })]
	}
];
