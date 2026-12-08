"use strict";

const { Compilation, DefinePlugin, ManifestPlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = /** @type {("hex" | "base64url")[]} */ ([
	"hex",
	"base64url"
]).map((hashDigest, index) => ({
	entry: { main: "./index.js", other: "./other.js" },
	devtool: "source-map",
	output: {
		filename: `bundle${index}.[contenthash].js`,
		hashDigest
	},
	plugins: [
		(compiler) => {
			compiler.hooks.thisCompilation.tap("Test", (compilation) => {
				compilation.hooks.processAssets.tap(
					{ name: "Test", stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL },
					() => {
						// keyed like the chunk files once their hash is removed
						compilation.emitAsset(
							`bundle${index}.js`,
							new compiler.webpack.sources.RawSource("plain")
						);
						// shares its key with the maps, but is already named by it
						compilation.emitAsset(
							`bundle${index}.js.map`,
							new compiler.webpack.sources.RawSource("{}")
						);
					}
				);
			});
		},
		new ManifestPlugin({ filename: `manifest${index}.json`, prefix: "" }),
		new DefinePlugin({
			MANIFEST: JSON.stringify(`manifest${index}.json`),
			NAME: JSON.stringify(`bundle${index}.js`)
		})
	]
}));
