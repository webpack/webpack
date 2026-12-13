"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "node",
	mode: "development",
	devtool: "source-map",
	output: { assetModuleFilename: "[hash][ext][query]" },
	module: { rules: [{ test: /\.css$/, type: "asset/resource" }] },
	plugins: [
		// Hands each copy but `?a` a map of its own, as a minimizer does, so
		// the mapped copy stands for the unmapped one with the same bytes.
		(compiler) => {
			const { Compilation, sources } = compiler.webpack;
			compiler.hooks.compilation.tap("MapEveryCss", (compilation) => {
				compilation.hooks.processAssets.tap(
					{
						name: "MapEveryCss",
						stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE
					},
					(assets) => {
						for (const name of Object.keys(assets)) {
							if (!/\.css\?(?!a$)/.test(name)) continue;
							const code = /** @type {string} */ (assets[name].source());
							compilation.updateAsset(
								name,
								new sources.OriginalSource(code, name.replace(/\?.*/, ""))
							);
						}
					}
				);
			});
		}
	]
};
