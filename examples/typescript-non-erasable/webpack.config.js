"use strict";

const ForkTsCheckerWebpackPlugin = require("fork-ts-checker-webpack-plugin");

/** @import { Configuration } from "webpack" */

/** @type {(env: "development" | "production") => Configuration} */
const config = (env = "development") => ({
	mode: env,
	module: {
		rules: [
			{
				test: /\.tsx?$/,
				loader: "ts-loader",
				options: {
					transpileOnly: true
				}
			}
		]
	},
	resolve: {
		extensions: [".ts", ".js", ".json"]
	},
	plugins: [
		new ForkTsCheckerWebpackPlugin({
			async: env === "production",
			// TODO when `fork-ts-checker-webpack-plugin` supports TypeScript 7: drop it.
			typescript: { typescriptPath: require.resolve("typescript6") }
		})
	]
});

module.exports = config;
