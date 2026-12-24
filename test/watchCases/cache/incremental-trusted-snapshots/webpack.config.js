"use strict";

const path = require("path");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Compilation, Configuration } from "webpack" */
/** @typedef {Compilation["fileSystemInfo"]} FileSystemInfo */
/** @typedef {FileSystemInfo["checkSnapshotValid"]} CheckSnapshotValid */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { concatenateModules: false },
	module: {
		rules: [{ test: /b\.js$/, use: path.join(__dirname, "loader.js") }]
	},
	plugins: [
		(compiler) => {
			/** @type {number} */
			let checked = 0;
			compiler.hooks.thisCompilation.tap("TrustedSnapshots", (compilation) => {
				checked = 0;
				// WHY: a snapshot the scan trusts is answered from the cache, so only
				// the ones tracking a changed file reach a check of their paths.
				const fileSystemInfo =
					/** @type {FileSystemInfo & { _checkSnapshotValidNoCache: CheckSnapshotValid }} */ (
						compilation.fileSystemInfo
					);
				const check = fileSystemInfo._checkSnapshotValidNoCache;
				fileSystemInfo._checkSnapshotValidNoCache = (snapshot, callback) => {
					checked++;
					check.call(fileSystemInfo, snapshot, callback);
				};
			});
			compiler.hooks.done.tap("TrustedSnapshots", ({ compilation }) => {
				if (compiler.watchMode && reusesModuleGraph(compilation)) {
					// `a.js`, and `b.js` that reads it
					expect(checked).toBe(2);
				}
			});
		}
	]
};
