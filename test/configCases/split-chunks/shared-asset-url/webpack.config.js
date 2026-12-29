"use strict";

const path = require("path");
const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
const configurations = [];

// Code is generated per set of runtimes. One of the asset and its consumer is in a
// chunk both entries load, the other one is in the chunk of each.
for (const consumer of ["url", "imported", "style", "page"]) {
	for (const module of [true, false]) {
		for (const shared of [
			/image\.png$/,
			/(url|imported|style|page)\.(js|css|html)$/
		]) {
			for (const folder of ["", "[runtime]/"]) {
				const index = configurations.length;
				configurations.push({
					mode: "development",
					devtool: false,
					target: ["web", "es2022"],
					entry: { first: "./first.js", second: "./second.js" },
					externals: { fs: "node-commonjs fs", path: "node-commonjs path" },
					output: {
						module,
						publicPath: module ? undefined : "https://example.com/public/",
						filename: `${index}/[name].${module ? "mjs" : "js"}`,
						assetModuleFilename: `${index}/${folder}[name][ext]`
					},
					resolve: {
						alias: { consumer$: path.join(__dirname, `${consumer}.js`) }
					},
					module: {
						rules: [
							{ test: /\.png$/, type: "asset/resource" },
							{
								test: /\.css$/,
								type: "css/auto",
								parser: { exportType: "text" }
							},
							{ test: /\.html$/, type: "html" }
						]
					},
					experiments: { css: true, html: true },
					optimization: {
						splitChunks: {
							cacheGroups: {
								default: false,
								defaultVendors: false,
								shared: {
									name: "shared",
									chunks: "all",
									enforce: true,
									test: shared
								}
							}
						}
					},
					plugins: [
						new webpack.DefinePlugin({
							FOLDER: JSON.stringify(String(index)),
							PRELOADS: consumer === "url"
						})
					]
				});
			}
		}
	}
}

module.exports = configurations;
