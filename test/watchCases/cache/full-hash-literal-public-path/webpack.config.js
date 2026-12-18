"use strict";

/** @import { Configuration } from "../../../../" */

// `shared` sits in `a` at the output root and in `b` under `sub/`, so its url is
// reserved with a path back to the root and the public path's compilation hash.
// Step 1 changes only the test bundle, so `a` has to be renamed for that hash.
/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	devtool: false,
	entry: {
		bundle: { import: "./index.js", filename: "bundle.mjs" },
		a: { import: "./a.js", filename: "a.[contenthash].mjs" },
		b: { import: "./b.js", filename: "sub/b.[contenthash].mjs" }
	},
	module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
	output: {
		module: true,
		assetModuleFilename: "[name][ext]",
		publicPath: "cdn/[fullhash]/",
		clean: false
	},
	optimization: { splitChunks: false }
};
