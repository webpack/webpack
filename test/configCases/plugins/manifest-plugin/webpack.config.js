"use strict";

const { RawSource } = require("webpack-sources");
const webpack = require("../../../../");

/** @import { Compiler, Configuration } from "../../../../" */

class CopyPlugin {
	/**
	 * Apply the plugin
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const hookOptions = {
			name: "MockCopyPlugin",
			stage: webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONS
		};

		compiler.hooks.thisCompilation.tap(hookOptions, (compilation) => {
			compilation.hooks.processAssets.tap(hookOptions, () => {
				const output = "// some compilation result\n";
				compilation.emitAsset("third.party.js", new RawSource(output));
			});
		});
	}
}

/** @type {Configuration[]} */
module.exports = [
	{
		entry: "./index-1.js",
		output: {
			publicPath: () => "/app/",
			chunkFilename: "[name].[contenthash].js",
			assetModuleFilename: "[name].[contenthash][ext][query]"
		},
		optimization: {
			chunkIds: "named"
		},
		plugins: [
			new CopyPlugin(),
			new webpack.ManifestPlugin({
				filename: "foo.json"
			})
		],
		module: {
			rules: [
				{
					test: /\.txt$/,
					type: "asset/resource"
				},
				{
					test: /\.png$/,
					loader: "file-loader",
					options: {
						name: "file-loader.[ext]"
					}
				}
			]
		}
	},
	{
		target: "web",
		entry: {
			"nested-shared": {
				import: "./nested-shared.js"
			},
			shared: {
				dependOn: "nested-shared",
				import: "./shared.js?foo=bar"
			},
			foo: {
				dependOn: "shared",
				import: "./index-2.js"
			}
		},
		output: {
			publicPath: "auto",
			filename: "[name].js",
			chunkFilename: "[name].[contenthash].js",
			cssChunkFilename: "[name].[contenthash].css",
			assetModuleFilename: "[name].[contenthash][ext][query]"
		},
		devtool: "source-map",
		module: {
			rules: [
				{
					test: /\.txt$/,
					type: "asset/resource"
				},
				{
					test: /\.png$/,
					loader: "file-loader",
					options: {
						name: "file-loader.[ext]"
					}
				}
			]
		},
		plugins: [
			new CopyPlugin(),
			new webpack.ManifestPlugin({
				filename: "other.json",
				filter(item) {
					return !/file-loader.png/.test(item.file);
				},
				generate: (manifest) => {
					manifest.custom = "value";
					return manifest;
				},
				prefix: "/nested[publicpath]",
				serialize: (manifest) => JSON.stringify(manifest)
			})
		],
		experiments: {
			css: true
		},
		optimization: {
			chunkIds: "named",
			splitChunks: {
				cacheGroups: {
					commons: {
						enforce: true,
						test: /dependency\.js$/,
						chunks: "initial"
					}
				}
			},
			runtimeChunk: { name: (entrypoint) => `runtime~${entrypoint.name}` }
		}
	},
	{
		target: "web",
		entry: { first: "./index-3.js", second: "./shared.js" },
		experiments: { css: true },
		output: {
			filename: "[name].js",
			cssFilename: "[contenthash].css"
		},
		plugins: [new webpack.ManifestPlugin({ prefix: "" })]
	},
	{
		entry: "./index-4.js",
		output: {
			filename: "[name].js",
			chunkFilename: "chunks/[id].[contenthash:8].js"
		},
		optimization: {
			chunkIds: "size"
		},
		plugins: [
			new webpack.ManifestPlugin({
				filename: "chunk-id-zero.json"
			})
		]
	}
];
