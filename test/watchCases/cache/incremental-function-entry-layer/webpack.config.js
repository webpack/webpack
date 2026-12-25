"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

/**
 * @param {ConfigurationEnv | undefined} env env
 * @param {{ srcPath: string }} argv argv
 * @returns {Configuration} configuration
 */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	output: { filename: "[name].js" },
	optimization: { concatenateModules: false },
	entry: () => {
		const layer = fs
			.readFileSync(path.join(srcPath, "layer.txt"), "utf8")
			.trim();
		return {
			main: "./index.js",
			other: {
				import: "./other.js",
				layer: layer === "none" ? undefined : layer
			}
		};
	},
	module: {
		rules: [
			{
				test: /other\.js$/,
				oneOf: [
					{
						issuerLayer: "undefined",
						loader: require.resolve("./loader"),
						options: { value: "undefined" }
					},
					{
						loader: require.resolve("./loader"),
						options: { value: "none" }
					}
				]
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.normalModuleFactory.tap("SkipLayer", (factory) => {
					factory.hooks.beforeResolve.tap("SkipLayer", (data) => {
						// an ignored request leaves the entry without a module
						if (data.contextInfo.issuerLayer === "skip") return false;
					});
				});
			}
		}
	]
});
