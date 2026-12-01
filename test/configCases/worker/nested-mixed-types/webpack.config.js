"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration, RuleSetRule } from "../../../../" */

/**
 * @param {number} index config index, keeps each build's files apart
 * @param {boolean} outputModule value of `output.module`
 * @param {"classic" | "module" | "original"} workerTypes the type every worker starts as, or "original" for the type it was created with
 * @param {{ classicWorker?: "module" | "preserve", rules?: RuleSetRule[] }=} parser how the parser treats classic workers
 * @returns {Configuration} configuration
 */
const config = (index, outputModule, workerTypes, parser = {}) => ({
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
	module: {
		parser: { javascript: { classicWorker: parser.classicWorker } },
		rules: parser.rules
	},
	plugins: [new DefinePlugin({ WORKER_TYPES: JSON.stringify(workerTypes) })]
});

module.exports = [
	// a script output has only classic workers
	config(0, false, "classic"),
	// a module output turns classic workers into module workers by default
	config(1, true, "module"),
	config(2, true, "original", { classicWorker: "preserve" }),
	// only the modules creating a classic worker keep its type
	config(3, true, "original", {
		rules: [
			{
				test: /(index|module-outer|module-middle)\.js$/,
				parser: { classicWorker: "preserve" }
			}
		]
	})
];
