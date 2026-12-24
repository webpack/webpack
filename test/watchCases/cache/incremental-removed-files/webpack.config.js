"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("RemovedFiles", ({ compilation }) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				// `b.js` was removed and only it imported `d.js`: neither is watched
				const watched = [
					...compilation.fileDependencies,
					...compilation.missingDependencies
				].filter((file) => /^[bd](\.\w+)?$/.test(path.basename(file)));
				expect(watched).toEqual([]);
			});
		}
	]
};
