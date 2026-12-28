"use strict";

/** @import { Configuration } from "../../../../" */

// A public path built from the compilation hash is written into the runtime as a
// stand-in filled in from the asset, so it moves on every rebuild without the code
// that carries it moving - the chunk's own name is spelled here and never moves.
/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	entry: { bundle: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: "[name].[contenthash].mjs",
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
