"use strict";

const fs = require("fs");
const path = require("path");
const { RawSource } = require("webpack-sources");
const readDir = require("../enabled/readdir");

/** @import { Configuration, Compiler } from "../../../../" */

const PLUGIN_NAME = "CleanDotFilesPlugin";

// no dot-file is removed, wherever it is, but a file the emit wrote aside
// and a stopped build left
const PLANTED = [
	".gitkeep",
	".webpack-0123456789abcdef.tmp",
	".webpack-0123.tmp",
	"js/.webpack-fedcba9876543210.tmp",
	"left/.webpack-00000000ffffffff.tmp",
	".cache/file.txt",
	"js/.hidden",
	"js/stale.txt",
	"stale/.keep",
	"stale/file.txt"
];

/** @type {Configuration} */
module.exports = {
	output: {
		clean: true
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			let planted = false;
			compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
				compilation.hooks.processAssets.tap(PLUGIN_NAME, () => {
					const outputPath = compilation.getPath(compiler.outputPath, {});
					if (!planted) {
						planted = true;
						for (const file of PLANTED) {
							const absolute = path.join(outputPath, file);
							fs.mkdirSync(path.dirname(absolute), { recursive: true });
							fs.writeFileSync(absolute, "");
						}
					}
					compilation.emitAsset("js/main.txt", new RawSource(""));
				});
			});
			compiler.hooks.afterEmit.tap(PLUGIN_NAME, (compilation) => {
				const outputPath = compilation.getPath(compiler.outputPath, {});
				expect(readDir(outputPath)).toMatchInlineSnapshot(`
			Object {
			  "directories": Array [
			    ".cache",
			    "js",
			    "stale",
			  ],
			  "files": Array [
			    ".cache/file.txt",
			    ".gitkeep",
			    ".webpack-0123.tmp",
			    "bundle0.js",
			    "js/.hidden",
			    "js/main.txt",
			    "stale/.keep",
			  ],
			}
		`);
			});
		}
	]
};
