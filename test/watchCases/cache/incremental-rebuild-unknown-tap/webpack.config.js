"use strict";

const chunkGraphReuse = require("../../../helpers/chunkGraphReuse");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let optimized = 0;
			compiler.hooks.compilation.tap("UnknownTap", (compilation) => {
				// a reused seal would skip this tap
				compilation.hooks.optimizeChunks.tap("UnknownTap", () => {
					optimized++;
				});
			});
			let builds = 0;
			compiler.hooks.done.tap("UnknownTap", ({ compilation }) => {
				builds++;
				expect(chunkGraphReuse(compilation)).toBe(false);
				expect(optimized).toBe(builds);
			});
		}
	]
};
