"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	module: {
		rules: [{ test: /child\.js$/, use: path.join(__dirname, "loader.js") }]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("LoaderIssuer", (stats) => {
				if (compiler.watchMode && currentWatchStep.step === "1") {
					expect(reusesModuleGraph(stats.compilation)).toBe(true);
				}
			});
		}
	]
};
