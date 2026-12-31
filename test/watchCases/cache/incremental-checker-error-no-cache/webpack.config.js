"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: false,
	plugins: [
		(compiler) => {
			/** @returns {boolean} whether the checked file has a problem */
			const hasProblem = () =>
				fs
					.readFileSync(path.join(compiler.context, "checked.js"), "utf8")
					.includes("problem");
			compiler.hooks.compilation.tap("Checker", (compilation) => {
				compilation.hooks.processAssets.tap("Checker", () => {
					if (hasProblem()) {
						compilation.errors.push(
							new compiler.webpack.WebpackError("Linter error")
						);
					}
				});
			});
			compiler.hooks.afterCompile.tap("Checker", (compilation) => {
				if (hasProblem()) {
					compilation.errors.push(
						new compiler.webpack.WebpackError("Type checker error")
					);
				}
			});
		}
	]
};
