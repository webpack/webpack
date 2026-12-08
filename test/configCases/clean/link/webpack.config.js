"use strict";

const fs = require("fs");
const path = require("path");
const readDir = require("../enabled/readdir");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		clean: true
	},
	plugins: [
		(compiler) => {
			let once = true;
			compiler.hooks.environment.tap("Test", () => {
				if (once) {
					const outputPath =
						/** @type {string} */
						(compiler.options.output.path);
					const originalPath = path.join(outputPath, "file.ext");
					fs.writeFileSync(originalPath, "");
					const customDir = path.join(outputPath, "this/dir/should/be/removed");
					fs.mkdirSync(customDir, { recursive: true });
					fs.symlinkSync(
						originalPath,
						path.join(customDir, "file-link.ext"),
						"file"
					);
					once = false;
				}
			});
			compiler.hooks.afterEmit.tap("Test", (compilation) => {
				const outputPath = compilation.getPath(
					compilation.options.output.path,
					{}
				);
				expect(readDir(outputPath)).toMatchInlineSnapshot(`
			Object {
			  "directories": Array [],
			  "files": Array [
			    "bundle0.js",
			  ],
			}
		`);
			});
		}
	]
};
