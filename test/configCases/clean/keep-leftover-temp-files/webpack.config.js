"use strict";

const fs = require("fs");
const path = require("path");
const readDir = require("../enabled/readdir");

/** @import { Configuration, Compiler } from "../../../../" */

const PLUGIN_NAME = "CleanKeepLeftoverPlugin";

/** @type {Configuration} */
module.exports = {
	output: {
		clean: {
			keep: /kept/
		}
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			let planted = false;
			compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
				compilation.hooks.processAssets.tap(PLUGIN_NAME, () => {
					if (planted) return;
					planted = true;
					const outputPath = compilation.getPath(compiler.outputPath, {});
					// a leftover is kept like any file `keep` matches
					for (const file of [
						"kept/.webpack-0123456789abcdef.tmp",
						"gone/.webpack-0123456789abcdef.tmp"
					]) {
						const absolute = path.join(outputPath, file);
						fs.mkdirSync(path.dirname(absolute), { recursive: true });
						fs.writeFileSync(absolute, "");
					}
				});
			});
			compiler.hooks.afterEmit.tap(PLUGIN_NAME, (compilation) => {
				const outputPath = compilation.getPath(compiler.outputPath, {});
				expect(readDir(outputPath)).toMatchInlineSnapshot(`
			Object {
			  "directories": Array [
			    "kept",
			  ],
			  "files": Array [
			    "bundle0.js",
			    "kept/.webpack-0123456789abcdef.tmp",
			  ],
			}
		`);
			});
		}
	]
};
