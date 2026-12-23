"use strict";

const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {(env: Env, options: TestOptions) => Configuration} */
module.exports = (env, { srcPath }) => ({
	mode: "development",
	cache: {
		type: "filesystem",
		maxMemoryGenerations: 0,
		idleTimeout: 1
	},
	plugins: [
		(compiler) => {
			const dep = path.join(srcPath, "dep.js");
			let reads = 0;
			compiler.cache.hooks.get.tap(
				{ name: "CountCodeGenerationReads", stage: -1000 },
				(identifier) => {
					if (
						identifier.includes("codeGeneration") &&
						identifier.includes(dep)
					) {
						reads++;
					}
				}
			);
			compiler.hooks.done.tap("CountCodeGenerationReads", () => {
				// with no memory cache, an unchanged module still asks the cache
				if (currentWatchStep.step === "1") expect(reads).toBeGreaterThan(0);
				reads = 0;
			});
		}
	]
});
