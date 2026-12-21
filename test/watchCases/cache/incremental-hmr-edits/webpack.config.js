"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	name: "node",
	target: "node",
	mode: "development",
	devtool: false,
	cache: { type: "memory" },
	output: {
		clean: false,
		filename: "node.js",
		chunkFilename: "node.[name].js",
		library: { type: "commonjs2" }
	},
	optimization: { emitOnErrors: false, moduleIds: "named", chunkIds: "named" },
	plugins: [
		(compiler) => {
			new compiler.webpack.HotModuleReplacementPlugin().apply(compiler);
			compiler.hooks.done.tap("IncrementalHmr", (stats) => {
				if (!compiler.watchMode || currentWatchStep.step === "0") return;
				// every step edits one module, so each update comes from a reused graph
				expect(reusesModuleGraph(stats.compilation)).toBe(true);
			});
		}
	]
};
