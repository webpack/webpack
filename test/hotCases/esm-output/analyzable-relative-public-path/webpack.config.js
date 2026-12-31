"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compiler, Configuration } from "../../../../" */

// The host serves the bundle at the root and everything else under `assets/`, so an
// update runs from inside the public path its bundle sits outside of.

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	optimization: { chunkIds: "named" },
	module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
	output: {
		module: true,
		chunkFormat: "module",
		chunkFilename: "[name].[fullhash].mjs",
		assetModuleFilename: "[name][ext]",
		publicPath: "assets/"
	},
	node: { __dirname: false },
	plugins: [
		/**
		 * @param {Compiler} compiler the compiler
		 * @returns {void}
		 */
		(compiler) => {
			compiler.hooks.afterEmit.tap("ServeUnderPublicPath", (compilation) => {
				const { outputPath } = compiler;
				const served = path.join(outputPath, "assets");
				fs.mkdirSync(served, { recursive: true });
				for (const name of Object.keys(compilation.assets)) {
					fs.copyFileSync(path.join(outputPath, name), path.join(served, name));
				}
			});
		}
	]
};
