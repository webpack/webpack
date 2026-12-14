"use strict";

/** @import { BuildInfo, Configuration, NormalModule } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	devtool: false,
	cache: { type: "memory" },
	entry: { bundle: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		assetModuleFilename: "[name][ext]"
	},
	optimization: { concatenateModules: false },
	module: {
		parser: { javascript: { url: "relative" } },
		rules: [
			{
				test: /\.txt$/,
				type: "asset/resource",
				use: require.resolve("./prefix-loader"),
				generator: {
					publicPath: (pathData) =>
						/** @type {BuildInfo} */ (
							/** @type {NormalModule} */ (pathData.module).buildInfo
						).assetPrefix
				}
			}
		]
	}
};
