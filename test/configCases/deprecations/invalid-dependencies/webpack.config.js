"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration, util } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{
				test: /index\.js$/,
				loader: "./loader.js"
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", (compilation) => {
				compilation.hooks.succeedModule.tap("Test", (module) => {
					/** @type {util.LazySet<string>} */
					const fileDeps = new webpack.util.LazySet();
					/** @type {util.LazySet<string>} */
					const contextDeps = new webpack.util.LazySet();
					/** @type {util.LazySet<string>} */
					const missingDeps = new webpack.util.LazySet();
					/** @type {util.LazySet<string>} */
					const buildDeps = new webpack.util.LazySet();
					module.addCacheDependencies(
						fileDeps,
						contextDeps,
						missingDeps,
						buildDeps
					);
					expect([...fileDeps].sort()).toEqual([
						path.join(__dirname, "index.js"),
						path.join(__dirname, "loader.js")
					]);
					expect([...contextDeps].sort()).toEqual([
						path.join(__dirname, ".."),
						__dirname
					]);
					expect([...missingDeps].sort()).toEqual([
						path.join(__dirname, "missing1.js"),
						path.join(__dirname, "missing2.js"),
						path.join(__dirname, "missing3.js"),
						path.join(__dirname, "missing4.js")
					]);
					expect([...fileDeps].sort()).toEqual([
						path.join(__dirname, "index.js"),
						path.join(__dirname, "loader.js")
					]);
				});
			});
		}
	]
};
