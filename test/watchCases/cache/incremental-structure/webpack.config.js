"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "webpack" */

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
		}
	]
};
