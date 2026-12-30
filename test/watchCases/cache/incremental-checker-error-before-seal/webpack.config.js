"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			/** @returns {boolean} whether the checked file has a problem */
			const hasProblem = () =>
				fs
					.readFileSync(path.join(compiler.context, "checked.js"), "utf8")
					.includes("problem");
			compiler.hooks.compilation.tap("Checker", (compilation) => {
				compilation.hooks.finishModules.tap("Checker", () => {
					if (hasProblem()) {
						compilation.errors.push(
							new compiler.webpack.WebpackError("Checker error")
						);
					}
				});
			});
			// a plugin may replace what was reported, as one formatting errors does
			compiler.hooks.afterCompile.tap("Formatter", (compilation) => {
				compilation.errors = compilation.errors.map(
					(error) => new compiler.webpack.WebpackError(error.message)
				);
			});
		}
	]
};
