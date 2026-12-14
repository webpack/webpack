"use strict";

const { RawSource } = require("webpack-sources");

/** @import { Configuration, Compiler } from "../../../../" */

/**
 * @param {number} index config index
 * @param {{ filename?: string, outputPath?: string | ((pathData: { contentHash?: string }) => string), publicPath?: string }} generator asset generator options
 * @param {Configuration["output"]=} extraOutput extra output options
 * @returns {Configuration} webpack configuration
 */
const createConfig = (index, generator, extraOutput = {}) => ({
	mode: "production",
	node: {
		__dirname: false
	},
	output: {
		assetModuleFilename: "[name][ext]",
		...extraOutput
	},
	module: {
		rules: [
			{
				test: /\.png$/,
				type: "asset/resource",
				generator
			}
		]
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.thisCompilation.tap(
				"RecordAssetModuleHashPlugin",
				(compilation) => {
					compilation.hooks.processAssets.tap(
						{
							name: "RecordAssetModuleHashPlugin",
							stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_REPORT
						},
						() => {
							const assetModule = [...compilation.modules].find(
								(m) => m.type === "asset/resource"
							);
							const chunk = compilation.chunks.values().next().value;
							const moduleHash = compilation.chunkGraph.getModuleHash(
								/** @type {NonNullable<typeof assetModule>} */ (assetModule),
								/** @type {NonNullable<typeof chunk>} */ (chunk).runtime
							);
							compilation.emitAsset(
								`module-hash-${index}.json`,
								new RawSource(JSON.stringify(moduleHash))
							);
						}
					);
				}
			);
		}
	]
});

/** @type {Configuration[]} */
module.exports = [
	createConfig(0, { outputPath: "dir-a/" }),
	createConfig(1, { outputPath: "dir-b/" }),
	createConfig(2, { publicPath: "" }, { publicPath: "/cdn/" }),
	createConfig(3, {}, { publicPath: "/cdn/" }),
	createConfig(
		4,
		{ filename: "file.png", outputPath: "x" },
		{ publicPath: "/cdn/" }
	),
	createConfig(5, { filename: "x/file.png" }, { publicPath: "/cdn/" }),
	createConfig(
		6,
		{ outputPath: "[contenthash:hex]/" },
		{ hashFunction: "xxhash64", hashDigest: "base26" }
	),
	createConfig(
		7,
		{ filename: "a.png", outputPath: "x" },
		{ publicPath: "/cdn/" }
	),
	createConfig(8, { filename: "x/a.pnga.png" }, { publicPath: "/cdn/" }),
	createConfig(9, { outputPath: "[modulehash]/" }),
	createConfig(10, {
		outputPath: ({ contentHash }) =>
			Buffer.from(/** @type {string} */ (contentHash), "hex")
				.readUInt32BE(0)
				.toString(16)
	}),
	createConfig(11, {
		outputPath: ({ contentHash }) =>
			`${Buffer.from(/** @type {string} */ (contentHash), "hex")
				.readUInt32BE(0)
				.toString(16)}-alt`
	}),
	createConfig(12, { publicPath: "", filename: "xa.png" }),
	createConfig(13, { publicPath: "x", filename: "a.png" }),
	createConfig(
		14,
		{ filename: "[contenthash:hex][ext]" },
		{ hashFunction: "xxhash64", hashDigest: "base26" }
	),
	createConfig(
		15,
		{ filename: "[contenthash:hex][ext]" },
		{ hashFunction: "xxhash64", hashDigest: "base36" }
	)
];
