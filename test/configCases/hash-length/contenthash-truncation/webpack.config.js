"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	target: "node",
	output: {
		chunkFilename: "[name].[contenthash:1].js"
	},
	optimization: {
		realContentHash: false
	}
};
