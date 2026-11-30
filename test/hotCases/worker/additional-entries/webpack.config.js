"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	output: {
		environment: {
			nodePrefixForCoreModules: false
		}
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("Test", (requests) => [
					...requests,
					path.resolve(__dirname, "client.js")
				]);
			});
		}
	]
};
