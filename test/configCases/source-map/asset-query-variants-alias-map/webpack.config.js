"use strict";

/** @import { Configuration } from "../../../../" */

const { SourceMapDevToolPlugin } = require("../../../../");

/**
 * @param {string} name which instance writes the map
 * @param {RegExp} test the assets it maps
 * @returns {SourceMapDevToolPlugin} an instance writing `<asset>.<name>.map`
 */
const instance = (name, test) =>
	new SourceMapDevToolPlugin({
		test,
		filename: `[file].${name}.map`,
		append: false
	});

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: false,
	output: { assetModuleFilename: "[hash][ext][query]" },
	module: { rules: [{ test: /\.css$/, type: "asset/resource" }] },
	plugins: [
		instance("first", /\.css/),
		// After the first instance pinned the unmapped `?b`, hand both copies a
		// map, so the second keeps `?a` and points `?b` at it.
		(compiler) => {
			const { Compilation, sources } = compiler.webpack;
			compiler.hooks.compilation.tap("MapBothCss", (compilation) => {
				compilation.hooks.processAssets.tap(
					{
						name: "MapBothCss",
						stage: Compilation.PROCESS_ASSETS_STAGE_DEV_TOOLING
					},
					(assets) => {
						for (const name of Object.keys(assets)) {
							if (!/\.css\?/.test(name)) continue;
							const code = /** @type {string} */ (assets[name].source());
							compilation.updateAsset(
								name,
								new sources.OriginalSource(code, "style.css")
							);
						}
					}
				);
			});
		},
		instance("second", /\.css/),
		instance("third", /\.css\?b$/)
	]
};
