"use strict";

const path = require("path");
const webpack = require("../../../../");
const readDir = require("./readdir");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	output: {
		clean: true
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				const outputPath = compilation.getPath(
					compilation.options.output.path,
					{}
				);
				new webpack.DllPlugin({
					name: "[name]_dll",
					path: path.resolve(outputPath, "manifest.json")
				}).apply(compiler);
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
			    "manifest.json",
			  ],
			}
		`);
			});
		}
	]
};
