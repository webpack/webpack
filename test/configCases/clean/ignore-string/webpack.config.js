"use strict";

const fs = require("fs");
const path = require("path");
const readDir = require("../enabled/readdir");

/** @import { Configuration } from "../../../../" */

const IGNORED_DIR = "ignored/dir";
const CUSTOM_DIR = "this/dir/should/be/removed";

/** @type {Configuration} */
module.exports = {
	output: {
		clean: {
			keep: IGNORED_DIR
		}
	},
	plugins: [
		(compiler) => {
			let once = true;
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.processAssets.tap("Test", () => {
					if (once) {
						const outputPath = compilation.getPath(
							compilation.options.output.path,
							{}
						);
						const customDir = path.join(outputPath, CUSTOM_DIR);
						const ignoredDir = path.join(
							outputPath,
							IGNORED_DIR,
							"that/should/not/be/removed"
						);
						fs.mkdirSync(customDir, { recursive: true });
						fs.writeFileSync(path.join(customDir, "file.ext"), "");
						fs.mkdirSync(ignoredDir, { recursive: true });
						fs.writeFileSync(path.join(ignoredDir, "file.ext"), "");
						once = false;
					}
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
			    "ignored",
			    "ignored/dir",
			    "ignored/dir/that",
			    "ignored/dir/that/should",
			    "ignored/dir/that/should/not",
			    "ignored/dir/that/should/not/be",
			    "ignored/dir/that/should/not/be/removed",
			  ],
			  "files": Array [
			    "bundle0.js",
			    "ignored/dir/that/should/not/be/removed/file.ext",
			  ],
			}
		`);
			});
		}
	]
};
