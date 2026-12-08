"use strict";

const fs = require("fs");
const path = require("path");
const { RawSource } = require("webpack-sources");
const webpack = require("../../../../");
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
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				webpack.CleanPlugin.getCompilationHooks(compilation).keep.tap(
					"Test",
					(asset) => {
						if (/[/\\]ignored[/\\]dir[/\\]/.test(asset)) return true;
						if (asset.includes("ignored/too")) return true;
					}
				);
				compilation.hooks.processAssets.tap("Test", (assets) => {
					if (once) {
						const outputPath = compilation.getPath(
							compilation.options.output.path,
							{}
						);
						const customDir = path.join(
							outputPath,
							"this/dir/should/be/removed"
						);
						const ignoredDir = path.join(
							outputPath,
							"this/is/ignored/dir/that/should/not/be/removed"
						);
						const ignoredTooDir = path.join(
							outputPath,
							"this/is/ignored/too/dir/that/should/not/be/removed"
						);
						fs.mkdirSync(customDir, { recursive: true });
						fs.writeFileSync(path.join(customDir, "file.ext"), "");
						fs.mkdirSync(ignoredDir, { recursive: true });
						fs.writeFileSync(path.join(ignoredDir, "file.ext"), "");
						fs.mkdirSync(ignoredTooDir, { recursive: true });
						fs.writeFileSync(path.join(ignoredTooDir, "file.ext"), "");
						once = false;
					}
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
			    "this/dir/should/not",
			    "this/dir/should/not/be",
			    "this/dir/should/not/be/removed",
			    "this/is",
			    "this/is/ignored",
			    "this/is/ignored/dir",
			    "this/is/ignored/dir/that",
			    "this/is/ignored/dir/that/should",
			    "this/is/ignored/dir/that/should/not",
			    "this/is/ignored/dir/that/should/not/be",
			    "this/is/ignored/dir/that/should/not/be/removed",
			    "this/is/ignored/too",
			    "this/is/ignored/too/dir",
			    "this/is/ignored/too/dir/that",
			    "this/is/ignored/too/dir/that/should",
			    "this/is/ignored/too/dir/that/should/not",
			    "this/is/ignored/too/dir/that/should/not/be",
			    "this/is/ignored/too/dir/that/should/not/be/removed",
			  ],
			  "files": Array [
			    "bundle0.js",
			    "this/dir/should/not/be/removed/file.ext",
			    "this/is/ignored/dir/that/should/not/be/removed/file.ext",
			    "this/is/ignored/too/dir/that/should/not/be/removed/file.ext",
			  ],
			}
		`);
			});
		}
	]
};
