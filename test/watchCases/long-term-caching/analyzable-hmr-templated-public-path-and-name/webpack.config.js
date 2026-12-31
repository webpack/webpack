"use strict";

/** @import { Configuration } from "../../../../" */

// The public path and the chunk's name both move with the compilation hash, so every
// part of a specifier is filled in after the code a rebuild compares.
/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: { bundle: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].[fullhash].mjs",
		publicPath: "/assets/[fullhash]/"
	},
	optimization: {
		chunkIds: "named",
		moduleIds: "named",
		splitChunks: false
	},
	plugins: [
		(compiler) => {
			new compiler.webpack.HotModuleReplacementPlugin().apply(compiler);
		}
	]
};
