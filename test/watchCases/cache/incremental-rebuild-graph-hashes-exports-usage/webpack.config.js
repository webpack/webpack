"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { usedExports: true },
	plugins: [
		(compiler) => {
			const { UsageState } = compiler.webpack;
			compiler.hooks.thisCompilation.tap("MarkUsed", (compilation) => {
				// after export usage is flagged, and on a reused chunk graph too
				compilation.hooks.shouldRecord.tap("MarkUsed", () => {
					const step = String(currentWatchStep.step);
					if (step !== "1" && step !== "2") return;
					for (const module of compilation.modules) {
						if (/[\\/]a\.js$/.test(module.identifier())) {
							compilation.moduleGraph
								.getExportsInfo(module)
								.getExportInfo("y")
								.setUsed(UsageState.Used, undefined);
						}
					}
				});
			});
		}
	]
};
