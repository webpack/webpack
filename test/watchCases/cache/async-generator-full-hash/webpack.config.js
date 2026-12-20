"use strict";

/** @import { Compiler, Configuration, Generator } from "../../../../" */

const PLUGIN_NAME = "AsyncGeneratorPlugin";

/**
 * Makes JavaScript and asset generators await a timer before generating, so the
 * stand-ins they write land after their module's collection closed.
 */
class AsyncGeneratorPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		const { RawSource } = compiler.webpack.sources;
		compiler.hooks.normalModuleFactory.tap(PLUGIN_NAME, (factory) => {
			for (const type of ["javascript/auto", "asset/resource"]) {
				factory.hooks.generator
					.for(type)
					.tap(PLUGIN_NAME, (/** @type {Generator} */ generator) => {
						const generate = generator.generate.bind(generator);
						generator.generate = (module, context) => {
							/** @type {Promise<void>} */
							const delay = new Promise((resolve) => {
								setTimeout(resolve, 10);
							});
							return delay
								.then(() => generate(module, context))
								.then((source) =>
									// `deep` answers with bytes, as a generator of binary code may.
									source && /deep\.js$/.test(module.nameForCondition() || "")
										? new RawSource(Buffer.from(source.source()))
										: source
								);
						};
					});
			}
		});
	}
}

// `deep` bakes the compilation hash into its asset url, and step 1 changes only
// the entry, so the content of `deep` changes and its `[contenthash]` has to.
/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	devtool: false,
	cache: { type: "filesystem" },
	module: { rules: [{ test: /\.txt$/, type: "asset/resource" }] },
	output: {
		module: true,
		filename: "bundle.mjs",
		chunkFilename: "[name].[contenthash].mjs",
		assetModuleFilename: "[name][ext]",
		publicPath: "/cdn/[fullhash]/",
		clean: false
	},
	plugins: [new AsyncGeneratorPlugin()]
};
