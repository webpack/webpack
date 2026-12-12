"use strict";

/** @import { Configuration } from "../../../../" */

const { SourceMapDevToolPlugin } = require("../../../../");

/**
 * @param {string} name which instance writes the map
 * @returns {SourceMapDevToolPlugin} an instance writing `<asset>.<name>.map`
 */
const instance = (name) =>
	new SourceMapDevToolPlugin({
		test: /\.css/,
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
		instance("first"),
		// After the first instance pinned the unmapped `?b`, hand it a map, as a
		// minimizer running between two source-map instances does.
		(compiler) => {
			const { Compilation, sources } = compiler.webpack;
			compiler.hooks.compilation.tap("MapLaterCss", (compilation) => {
				compilation.hooks.processAssets.tap(
					{
						name: "MapLaterCss",
						stage: Compilation.PROCESS_ASSETS_STAGE_DEV_TOOLING
					},
					(assets) => {
						for (const name of Object.keys(assets)) {
							if (!/\.css\?b$/.test(name)) continue;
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
		instance("second"),
		instance("third")
	]
};
