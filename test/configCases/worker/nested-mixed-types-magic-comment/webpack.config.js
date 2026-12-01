"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {number} index config index, keeps each build's files apart
 * @param {boolean} outputModule value of `output.module`
 * @param {"classic" | "module" | "original"} workerTypes the type every worker starts as, or "original" for the type it was created with
 * @returns {Configuration} configuration
 */
const config = (index, outputModule, workerTypes) => ({
	target: "web",
	devtool: false,
	output: {
		module: outputModule,
		chunkFilename: `[name].${index}.${outputModule ? "mjs" : "js"}`,
		// a preserved classic worker is a script, which the harness loads with `require`
		workerChunkFilename: ({ chunk }) => {
			const id = chunk && chunk.id;
			const script =
				!outputModule ||
				(workerTypes === "original" &&
					typeof id === "string" &&
					id.startsWith("classic"));
			return `[name].${index}.${script ? "js" : "mjs"}`;
		}
	},
	optimization: {
		chunkIds: "named"
	},
	plugins: [new DefinePlugin({ WORKER_TYPES: JSON.stringify(workerTypes) })]
});

module.exports = [
	// a script output has only classic workers, whatever the comment says
	config(0, false, "classic"),
	// each `webpackClassicWorker: "preserve"` comment keeps its worker classic
	config(1, true, "original")
];
