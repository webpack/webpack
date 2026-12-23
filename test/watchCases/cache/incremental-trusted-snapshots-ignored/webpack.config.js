"use strict";

const path = require("path");
const reusesModuleGraph = require("../../../helpers/reusesModuleGraph");

/** @import { Configuration } from "webpack" */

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
			compiler.hooks.watchRun.tap("TrustedSnapshotsIgnored", () => {
				// changes of ignored paths go unreported, so every snapshot is checked
				/** @type {import("webpack").Watching} */ (
					compiler.watching
				).watchOptions.ignored = /ignored\.js$/;
			});
			compiler.hooks.thisCompilation.tap(
				"TrustedSnapshotsIgnored",
				(compilation) => {
					checked = 0;
					// WHY: a snapshot the scan trusts is answered from the cache, so only
					// the ones tracking a changed file reach a check of their paths.
					const fileSystemInfo =
						/** @type {{ _checkSnapshotValidNoCache: (...args: EXPECTED_ANY[]) => void }} */ (
							/** @type {unknown} */ (compilation.fileSystemInfo)
						);
					const check = fileSystemInfo._checkSnapshotValidNoCache;
					fileSystemInfo._checkSnapshotValidNoCache =
						function _checkSnapshotValidNoCache(...args) {
							checked++;
							return check.apply(this, args);
						};
				}
			);
			compiler.hooks.done.tap("TrustedSnapshotsIgnored", ({ compilation }) => {
				if (compiler.watchMode && reusesModuleGraph(compilation)) {
					// `index.js`, `a.js`, `b.js` and `c.js`
					expect(checked).toBe(4);
				}
			});
		}
	]
};
