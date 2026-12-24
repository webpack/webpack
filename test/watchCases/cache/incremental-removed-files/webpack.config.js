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
				// WHY: the watcher may report the step's files in two builds; one that
				// hasn't seen `index.js` still imports `./b` and resolves it again.
				const sawIndex = [...(compiler.modifiedFiles || [])].some(
					(file) => path.basename(file) === "index.js"
				);
				if (!sawIndex) return;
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
