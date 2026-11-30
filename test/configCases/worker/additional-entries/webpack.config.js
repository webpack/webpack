"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "web",
	output: {
		filename: "[name].js"
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("Test", (dependencies) => [
					...dependencies,
					new webpack.dependencies.EntryDependency(
						path.resolve(__dirname, "injected.js")
					)
				]);
			});
		}
	]
};
