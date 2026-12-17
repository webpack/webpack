"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

// Both builds share one output directory, so each keeps the other's bundle and
// the second waits for the first.
/** @type {Configuration[]} */
module.exports = ["g", "y"].map((flags, index) => ({
	name: flags,
	dependencies: index === 0 ? [] : ["g"],
	output: {
		filename: `bundle-${flags}.js`,
		clean: {
			keep: new RegExp(".*(?:keep-|bundle-)", flags)
		}
	},
	plugins: [
		(compiler) => {
			// A rebuild cleans only earlier assets, so the files are written once.
			let once = true;
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.processAssets.tap("Test", () => {
					if (!once) return;
					once = false;
					const outputPath = compilation.getPath(
						compilation.options.output.path,
						{}
					);
					for (const file of ["keep-a.txt", "keep-b.txt", "remove.txt"]) {
						fs.writeFileSync(path.join(outputPath, file), "");
					}
				});
			});
			compiler.hooks.afterEmit.tap("Test", (compilation) => {
				const outputPath = compilation.getPath(
					compilation.options.output.path,
					{}
				);
				expect(
					["keep-a.txt", "keep-b.txt", "remove.txt"].filter((file) =>
						fs.existsSync(path.join(outputPath, file))
					)
				).toEqual(["keep-a.txt", "keep-b.txt"]);
			});
		}
	]
}));
