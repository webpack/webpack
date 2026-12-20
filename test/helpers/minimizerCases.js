"use strict";

/**
 * What the minimizer config cases share: a plugin emitting input files as
 * assets, each minified by a `MinimizerPlugin` of its own, and a matcher for
 * the head of what that plugin reports.
 */

const fs = require("fs");
const path = require("path");
const MinimizerPlugin = require("minimizer-webpack-plugin");

/** @import { Compiler, WebpackPluginInstance } from "../../" */
/** @import { BasePluginOptions, DefinedDefaultMinimizerAndOptions } from "minimizer-webpack-plugin" */

/**
 * @param {string} text literal text
 * @returns {string} it as a RegExp source matching it alone
 */
const quoteMeta = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * @template T
 * @typedef {Omit<BasePluginOptions, "test" | "parallel"> & DefinedDefaultMinimizerAndOptions<T>} AssetMinimizerOptions
 */

/**
 * @template T
 * @typedef {object} MinifiedAsset
 * @property {string} name what the asset is emitted and minified as
 * @property {string} input the file in the case's directory it copies
 * @property {"text" | "buffer" | "mapped"=} source a `RawSource` of the text (the default), of its bytes, or an `OriginalSource` carrying a map
 * @property {AssetMinimizerOptions<T>} minimizer the options of the `MinimizerPlugin` minifying this asset alone
 */

/**
 * A plugin emitting every asset at `PROCESS_ASSETS_STAGE_ADDITIONAL` and
 * minifying each by a `MinimizerPlugin` of its own, run in this process.
 * @template T
 * @param {string} dir the case's directory, holding the inputs
 * @param {MinifiedAsset<T>[]} assets the assets
 * @returns {WebpackPluginInstance} the plugin, for `optimization.minimizer`
 */
const minifyEmittedAssets = (dir, assets) => ({
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap("emit-inputs", (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: "emit-inputs",
					stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL
				},
				() => {
					for (const { name, input, source } of assets) {
						const file = path.join(dir, input);
						compilation.emitAsset(
							name,
							source === "buffer"
								? new sources.RawSource(fs.readFileSync(file))
								: source === "mapped"
									? new sources.OriginalSource(
											fs.readFileSync(file, "utf8"),
											input
										)
									: new sources.RawSource(fs.readFileSync(file, "utf8"))
						);
					}
				}
			);
		});
		for (const { name, minimizer } of assets) {
			new MinimizerPlugin({
				...minimizer,
				test: new RegExp(`^${quoteMeta(name)}$`),
				// Keep coverage counters in the process running the tests.
				parallel: false
			}).apply(compiler);
		}
	}
});

/**
 * Matches the head of what `MinimizerPlugin` reports about an asset, whatever
 * ends that line: Bun appends ` [file:line,col]` to it.
 * @param {string} file the asset
 * @returns {RegExp} the matcher of the message's head
 */
const reportedFor = (file) =>
	new RegExp(`^${quoteMeta(file)} from minimizer-webpack-plugin\\s`);

module.exports = { minifyEmittedAssets, reportedFor };
