"use strict";

module.exports = {
	mode: "development",
	devtool: false,
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		cssChunkFilename: "[name]%50.[contenthash].css"
	},
	experiments: {
		css: true
	}
};
