"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Compilation, Configuration } from "webpack" */

// per watch step: whether the rebuild left every module, import and async block in place
const EXPECTED = [false, true, false, true, false, false, false, false];

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: { sideEffects: true },
	plugins: [
		(compiler) => {
			// `./pick` resolves by what `switch.js` says, so editing it retargets the import
			compiler.hooks.normalModuleFactory.tap(
				"IncrementalStructure",
				(factory) => {
					factory.hooks.beforeResolve.tap("IncrementalStructure", (data) => {
						if (data.request !== "./pick") return;
						const switchFile = path.join(data.context, "switch.js");
						const content = fs.readFileSync(switchFile, "utf8");
						data.request = content.includes("other") ? "./other" : "./switch";
					});
				}
			);
			let step = 0;
			compiler.hooks.done.tap("IncrementalStructure", ({ compilation }) => {
				const incremental =
					/** @type {Compilation & { _incremental?: { noStructuralChange: boolean } }} */
					(compilation)._incremental;
				if (incremental === undefined) return;
				expect(incremental.noStructuralChange).toBe(EXPECTED[step++]);
			});
		}
	]
};
