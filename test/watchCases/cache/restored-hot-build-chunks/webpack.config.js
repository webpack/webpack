"use strict";

const { HotModuleReplacementPlugin } = require("../../../../");
const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "none",
	cache: { type: "filesystem" },
	target: "node",
	optimization: {
		splitChunks: {
			chunks: "async",
			minSize: 0,
			cacheGroups: {
				shared: { test: /shared/, name: "shared", enforce: true }
			}
		}
	},
	plugins: [
		(compiler) => {
			// Only the middle build is hot, and it fills the cache the last one reads.
			if (currentWatchStep.step === "1") {
				new HotModuleReplacementPlugin().apply(compiler);
			}
		}
	]
};
