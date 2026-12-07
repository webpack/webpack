"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	target: "web",
	output: {
		filename: "[name].js"
	},
	optimization: {
		minimize: false
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("Test", (requests) => [
					...requests,
					path.resolve(__dirname, "injected.js"),
					"side-effect-free-entry"
				]);
			});
		}
	]
};
