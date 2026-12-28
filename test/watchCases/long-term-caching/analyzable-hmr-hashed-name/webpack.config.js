"use strict";

/** @import { Configuration } from "../../../../" */

// A chunk named out of the compilation hash moves on every rebuild, so the runtime
// module spelling that name has to reach the running runtime through the hot update
// that rebuild ships - the map is filled in after hashing, which the module's own
// code generation never sees.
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
		publicPath: "auto"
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
