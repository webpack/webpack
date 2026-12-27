"use strict";

const fs = require("fs");
const path = require("path");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {string[]} */
const dependOn = ["a"];

/** @type {Configuration} */
module.exports = {
	mode: "development",
	// hands back the same `dependOn` array each build, edited in place
	entry: () => {
		dependOn[0] = currentWatchStep.step === "0" ? "a" : "b";
		return {
			a: "./a.js",
			b: "./b.js",
			main: { import: "./main.js", dependOn }
		};
	},
	output: { filename: "[name].js" },
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("EntryOptions", (compilation) => {
				compilation.hooks.processAssets.tap("EntryOptions", () => {
					compilation.emitAsset(
						"test.js",
						new compiler.webpack.sources.RawSource(
							fs.readFileSync(path.resolve(__dirname, "test.js"))
						)
					);
				});
			});
		}
	]
};
