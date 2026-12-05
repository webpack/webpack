"use strict";

/** @type {import("../../../../types").Configuration} */
module.exports = {
	mode: "production",
	target: "node14",
	entry: {
		main: "./index.js",
		library: { import: "./library.js", library: { type: "module" } }
	},
	stats: { optimizationBailout: true },
	output: {
		module: true,
		chunkFormat: "module",
		publicPath: "auto",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs"
	},
	externalsType: "module",
	externals: { "./library.mjs": "./library.mjs" },
	optimization: {
		minimize: false,
		concatenateModules: { crossChunkImports: "always" },
		runtimeChunk: { name: "runtime" }
	}
};
