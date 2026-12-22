"use strict";

const { ConsumeSharedPlugin, ProvideSharedPlugin } =
	require("../../../../").sharing;

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "none",
	target: "async-node",
	output: {
		chunkFilename: "[id].js"
	},
	optimization: {
		chunkIds: "natural"
	},
	plugins: [
		new ProvideSharedPlugin({
			provides: {
				"./provided": { shareKey: "shared", version: "1.0.0" }
			}
		}),
		new ConsumeSharedPlugin({
			consumes: {
				shared: { import: "./fallback", requiredVersion: "^1.0.0" }
			}
		})
	]
};
