"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: {
		splitChunks: {
			chunks: "all",
			minSize: 1,
			cacheGroups: {
				react: {
					test: /react/,
					name: "react",
					chunks: "all",
					priority: 100
				}
			}
		},
		runtimeChunk: {
			/**
			 * @param {{ name: string }} entrypoint The entrypoint to generate runtime chunk name for
			 * @returns {string} The generated runtime chunk name
			 */
			name: (entrypoint) => `runtime-${entrypoint.name}`
		}
	},
	output: {
		module: true,
		filename: "[name].[contenthash].mjs",
		chunkFilename: "[name].[contenthash].mjs"
	}
};
