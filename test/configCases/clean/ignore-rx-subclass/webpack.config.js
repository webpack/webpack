"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/** A pattern that matches nothing, with a `test` that keeps one file. */
class KeepOneFile extends RegExp {
	/**
	 * @param {string} file the path relative to the output directory
	 * @returns {boolean} true for the file to keep
	 */
	test(file) {
		return file === "keep.txt";
	}
}

/** @type {Configuration} */
module.exports = {
	output: {
		clean: {
			keep: new KeepOneFile("^$", "g")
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
					for (const file of ["keep.txt", "remove.txt"]) {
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
					["keep.txt", "remove.txt"].filter((file) =>
						fs.existsSync(path.join(outputPath, file))
					)
				).toEqual(["keep.txt"]);
			});
		}
	]
};
