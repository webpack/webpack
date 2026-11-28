"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	devtool: false,
	output: {
		module: true,
		// a classic worker is a script, which the harness loads with `require`
		workerChunkFilename: "[name].js"
	},
	optimization: {
		chunkIds: "named"
	},
	plugins: [
		// a script outside the module graph, as `importScripts` loads one
		(compiler) => {
			compiler.hooks.thisCompilation.tap("EmitLegacyScript", (compilation) => {
				compilation.hooks.processAssets.tap("EmitLegacyScript", () => {
					compilation.emitAsset(
						"legacy.js",
						new compiler.webpack.sources.RawSource(
							fs.readFileSync(path.join(__dirname, "legacy.js"), "utf8")
						)
					);
				});
			});
		}
	]
};
