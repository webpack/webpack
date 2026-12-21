"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Record<string, string>} */
const expectedLogs = {
	0: "",
	1: "Rebuilding the module graph: 2 files changed, not one",
	2: "Reusing the module graph"
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: false, concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.finishMake.tap("CheckFallbackReason", (compilation) => {
				if (!compiler.watchMode) return;
				const entries = compilation.logging.get("webpack.Incremental") || [];
				const messages = entries.map((entry) => (entry.args || []).join(" "));
				expect(messages.join("\n")).toBe(
					expectedLogs[`${currentWatchStep.step}`]
				);
			});
		}
	]
};
