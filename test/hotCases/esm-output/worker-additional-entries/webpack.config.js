"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	output: {
		module: true,
		chunkFormat: "module",
		filename: "[name].mjs",
		chunkFilename: "[name].chunk.mjs",
		publicPath: "auto",
		environment: {
			nodePrefixForCoreModules: false
		}
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("Test", (dependencies) => [
					...dependencies,
					new webpack.dependencies.EntryDependency(
						path.resolve(__dirname, "client.js")
					)
				]);
			});
		}
	]
};
