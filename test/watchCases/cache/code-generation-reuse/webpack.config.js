"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			const unchanged = path.join(srcPath, "unchanged.js");
			let reads = 0;
			let builds = 0;
			compiler.cache.hooks.get.tap(
				{ name: "CountCodeGenerationReads", stage: -1000 },
				(identifier) => {
					if (
						identifier.includes("codeGeneration") &&
						identifier.includes(unchanged)
					) {
						reads++;
					}
				}
			);
			compiler.hooks.done.tap("CountCodeGenerationReads", () => {
				// a rebuild reuses what the last build generated for it
				if (builds++ > 0) expect(reads).toBe(0);
				reads = 0;
			});
		}
	]
});
