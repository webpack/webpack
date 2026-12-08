"use strict";

const {
	Compilation,
	DefinePlugin,
	ManifestPlugin,
	SourceMapDevToolPlugin
} = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

const EXTRA_HASH = "Xy_9-AbCdEfGhIjKlMn0";

/**
 * Emits a file related to two hashed assets, listed as an array on both,
 * next to another file related to one of them
 * @param {Compiler} compiler compiler
 */
const emitSharedAsset = (compiler) => {
	compiler.hooks.thisCompilation.tap("SharedAsset", (compilation) => {
		compilation.hooks.processAssets.tap(
			{
				name: "SharedAsset",
				stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_INLINE
			},
			() => {
				const main =
					/** @type {ReturnType<Compilation["getAssets"]>[number]} */
					(compilation.getAssets().find(({ name }) => name.endsWith(".js")));
				const hash = /** @type {string} */ (main.info.contenthash);
				const name = main.name.slice(0, main.name.indexOf("."));
				const shared = `${name}.${hash}.${EXTRA_HASH}.txt`;
				const { RawSource } = compiler.webpack.sources;
				const license = `extra.${EXTRA_HASH}.js.LICENSE.txt`;
				compilation.emitAsset(shared, new RawSource("shared"));
				compilation.emitAsset(license, new RawSource("license"));
				compilation.emitAsset(`extra.${EXTRA_HASH}.js`, new RawSource(""), {
					contenthash: EXTRA_HASH,
					related: { shared: [shared, license] }
				});
				compilation.updateAsset(main.name, (source) => source, {
					related: { shared: [shared] }
				});
			}
		);
	});
};

/** @type {{ hashDigest: "hex" | "base64url", filename?: string, sourceMapFilename?: string, shared?: boolean }[]} */
const cases = [
	{ hashDigest: "hex" },
	{ hashDigest: "base64url" },
	{ hashDigest: "base64url", sourceMapFilename: "[file].[contenthash].map" },
	{ hashDigest: "hex", sourceMapFilename: "[file].[fullhash].map" },
	{ hashDigest: "base64url", shared: true },
	{ hashDigest: "base64url", filename: "[name].[chunkhash].js" },
	{
		hashDigest: "base64url",
		filename: "[name].[fullhash].js",
		sourceMapFilename: "[file].[chunkhash].[chunkhash:8].map"
	}
];

/** @type {Configuration[]} */
module.exports = cases.map(
	(
		{
			hashDigest,
			filename = "[name].[contenthash].js",
			sourceMapFilename,
			shared
		},
		index
	) => ({
		entry: { [`main${index}`]: "./index.js" },
		devtool: sourceMapFilename ? false : "source-map",
		output: {
			filename,
			hashDigest
		},
		plugins: [
			...(sourceMapFilename
				? [new SourceMapDevToolPlugin({ filename: sourceMapFilename })]
				: []),
			...(shared ? [emitSharedAsset] : []),
			new ManifestPlugin({ filename: `manifest${index}.json` }),
			new DefinePlugin({
				MANIFEST: JSON.stringify(`manifest${index}.json`),
				NAME: JSON.stringify(`main${index}`),
				SHARED: JSON.stringify(Boolean(shared))
			})
		]
	})
);
