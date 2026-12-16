"use strict";

/** @import { Configuration } from "../../../" */

const PLUGIN = "EmitQueryAssets";

/**
 * @param {string} name compiler name
 * @param {string[]} names asset names to emit
 * @returns {Configuration} webpack configuration
 */
const createConfig = (name, names) => ({
	name,
	mode: "none",
	entry: "./index.js",
	plugins: [
		(compiler) => {
			// Long query strings exceed on-disk filename limits.
			compiler.hooks.shouldEmit.tap(PLUGIN, () => false);
			compiler.hooks.thisCompilation.tap(PLUGIN, (compilation) => {
				compilation.hooks.processAssets.tap(PLUGIN, () => {
					for (const assetName of names) {
						compilation.emitAsset(
							assetName,
							new compiler.webpack.sources.RawSource("<svg/>")
						);
					}
				});
			});
		}
	],
	stats: {
		all: false,
		assets: true,
		cachedAssets: true,
		assetsSpace: name === "queries" ? 10 : 0,
		groupAssetsByPath: true,
		groupAssetsByExtension: true,
		groupAssetsByEmitStatus: false
	}
});

module.exports = [
	createConfig("queries", ["img/a.svg?v=1", "img/b.svg?x/y/z"]),
	createConfig("long-queries", [
		`pixel.svg?${"a".repeat(40000)}`,
		`img/pixel.svg?${"b/".repeat(20000)}`,
		"img/other.svg"
	])
];
