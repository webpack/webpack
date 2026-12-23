"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [{ test: /[\\/]a\.js$/, use: require.resolve("./loader") }]
	},
	optimization: { concatenateModules: false },
	plugins: [
		(compiler) => {
			compiler.hooks.done.tap("LoaderDroppedReads", ({ compilation }) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1") return;
				// A watcher may split the step: a build before `index.js` is reported
				// still imports `./a`, and the one after it is checked.
				const importsA = [...compilation.modules].some(
					(module) => path.basename(module.nameForCondition() || "") === "a.js"
				);
				if (importsA) return;
				// `index.js` dropped `./a`, whose loader dropped `./b`: neither is watched
				const watched = [
					...compilation.fileDependencies,
					...compilation.missingDependencies
				].filter(
					(file) =>
						// not a parent directory: CI runs under `D:\a` on Windows
						path.dirname(file) === compiler.context &&
						/^[ab](\.\w+)?$/.test(path.basename(file))
				);
				expect(watched).toEqual([]);
			});
		}
	]
};
