"use strict";

/** @type {import("../../../../types").Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	stats: { optimizationBailout: true },
	output: {
		module: true,
		chunkFormat: "module",
		publicPath: "auto",
		filename: "bundle0.mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports: "always" }
	}
};
