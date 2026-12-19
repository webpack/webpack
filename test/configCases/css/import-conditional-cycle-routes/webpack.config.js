"use strict";

const webpack = require("../../../../");

/** @import { Configuration, EntryObject } from "../../../../" */

const builds = ["link", "text", "shared", "conflict", "agree"];

/** @type {Configuration[]} */
module.exports = builds.map((name, i) => ({
	target: "web",
	mode: "development",
	devtool: false,
	entry: /** @type {EntryObject} */ (
		name === "link"
			? {
					main: "./link.js",
					order: "./order.css",
					witness: "./witness.css",
					roots: "./roots.js",
					nested: "./nested.js",
					weak: "./weak.js",
					async: "./async.js"
				}
			: name === "shared"
				? { main: "./shared.js", other: "./roots.js" }
				: name === "conflict"
					? { main: "./shared.js", other: "./roots-reversed.js" }
					: name === "agree"
						? { main: "./shared.js", other: "./roots-agree.js" }
						: { main: "./text.js" }
	),
	output: {
		uniqueName: `routes-${name}`,
		filename: `bundle${i}-[name].js`,
		chunkFilename: `bundle${i}-[name].js`,
		cssFilename: `bundle${i}-[name].css`,
		cssChunkFilename: `bundle${i}-[name].css`
	},
	module: {
		rules: [
			{
				test: /\.css$/,
				type: "css",
				parser: { exportType: name === "text" ? "text" : "link" }
			}
		]
	},
	// both entries load the roots from one chunk, so it belongs to two groups
	optimization:
		name === "shared" || name === "conflict" || name === "agree"
			? {
					splitChunks: {
						cacheGroups: {
							roots: {
								test: /roots-[a-z]\.css$/,
								type: "css",
								chunks: "all",
								name: "shared-roots",
								enforce: true
							}
						}
					}
				}
			: undefined,
	plugins: [new webpack.DefinePlugin({ EXPORT_TYPE: JSON.stringify(name) })],
	node: { __dirname: false },
	experiments: { css: true }
}));
