"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	name: "node",
	target: "node",
	mode: "development",
	devtool: false,
	cache: { type: "memory" },
	output: {
		clean: false,
		filename: "node.js",
		chunkFilename: "node.[name].js",
		library: { type: "commonjs2" }
	},
	optimization: { emitOnErrors: false, moduleIds: "named", chunkIds: "named" },
	plugins: [
		(compiler) => {
			new compiler.webpack.HotModuleReplacementPlugin().apply(compiler);
		}
	]
};
