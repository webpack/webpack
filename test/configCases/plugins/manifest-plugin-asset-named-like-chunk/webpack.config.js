"use strict";

const path = require("path");
const { Compilation, ManifestPlugin, sources } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{
				resource: path.resolve(__dirname, "main.js"),
				type: "asset/resource",
				generator: { filename: "asset.js" }
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.processAssets.tap(
					{ name: "Test", stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
					() => {
						// both its name and its own file are named like the entry chunk's
						compilation.emitAsset("main.js", new sources.RawSource("other"));
						// keyed by its own name, which the one above must not take
						compilation.emitAsset("main.js~1", new sources.RawSource("tilde"));
					}
				);
			});
		},
		new ManifestPlugin({})
	]
};
