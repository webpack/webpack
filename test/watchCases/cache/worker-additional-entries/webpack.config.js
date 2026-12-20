"use strict";

const path = require("path");
const webpack = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

// Only the middle step injects an entry, so the unchanged `spawn.js` has to
// rebuild twice to add and then drop it.
const entriesByStep = [[], ["./injected.js"], []];

/** @type {Configuration} */
module.exports = {
	cache: {
		type: "memory",
		cacheUnaffected: false
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("webpack.config", (compilation) => {
				webpack.dependencies.WorkerAndWorkletPlugin.getCompilationHooks(
					compilation
				).additionalEntries.tap("webpack.config", (requests) => [
					...requests,
					...entriesByStep[Number(currentWatchStep.step || 0)].map((request) =>
						path.join(compiler.context, request)
					)
				]);
			});
		}
	]
};
