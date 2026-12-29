"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	target: "node14",
	entry: {
		base: "./shared.js",
		main: { import: "./index.js", dependOn: "base" }
	},
	output: {
		module: true,
		filename: "[name].mjs"
	},
	optimization: {
		runtimeChunk: "single"
	}
};
