"use strict";

const fs = require("fs");
const path = require("path");
const readDir = require("../enabled/readdir");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		clean: {
			keep: { glob: ["**/*.ext", "{file].js,[[:digit:]].js}", "!removed/**"] }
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
						fs.mkdirSync(outputPath, { recursive: true });
						for (const name of ["file].js", "1.js", "foo.js"]) {
							fs.writeFileSync(path.join(outputPath, name), name);
						}
						const keptDir = path.join(outputPath, "kept/dir");
						const removedDir = path.join(outputPath, "removed/dir");
						fs.mkdirSync(keptDir, { recursive: true });
						fs.writeFileSync(path.join(keptDir, "file.ext"), "");
						fs.writeFileSync(path.join(keptDir, "file.removed"), "");
						fs.mkdirSync(removedDir, { recursive: true });
						fs.writeFileSync(path.join(removedDir, "file.ext"), "");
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
			    "kept",
			    "kept/dir",
			  ],
			  "files": Array [
			    "1.js",
			    "bundle0.js",
			    "file].js",
			    "kept/dir/file.ext",
			  ],
			}
		`);
			});
		}
	]
};
