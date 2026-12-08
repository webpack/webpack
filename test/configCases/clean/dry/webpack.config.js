"use strict";

const fs = require("fs");
const path = require("path");
const { RawSource } = require("webpack-sources");
const readDir = require("../enabled/readdir");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		clean: {
			dry: true
		}
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.processAssets.tap("Test", (assets) => {
					const outputPath = compilation.getPath(
						compilation.options.output.path,
						{}
					);
					const customDir = path.join(outputPath, "this/dir/should/be/removed");
					fs.mkdirSync(customDir, { recursive: true });
					fs.writeFileSync(path.join(customDir, "file.ext"), "");
					assets["this/dir/should/not/be/removed/file.ext"] = new RawSource("");
				});
			});
			compiler.hooks.afterEmit.tap("Test", (compilation) => {
				const outputPath = compilation.getPath(
					compilation.options.output.path,
					{}
				);
				expect(readDir(outputPath)).toMatchInlineSnapshot(`
			Object {
			  "directories": Array [
			    "this",
			    "this/dir",
			    "this/dir/should",
			    "this/dir/should/be",
			    "this/dir/should/be/removed",
			    "this/dir/should/not",
			    "this/dir/should/not/be",
			    "this/dir/should/not/be/removed",
			  ],
			  "files": Array [
			    "bundle0.js",
			    "this/dir/should/be/removed/file.ext",
			    "this/dir/should/not/be/removed/file.ext",
			  ],
			}
		`);
			});
		}
	]
};
