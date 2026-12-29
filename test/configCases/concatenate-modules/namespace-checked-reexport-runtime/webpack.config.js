"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	target: "node",
	entry: {
		a: "./a.js",
		b: "./b.js",
		c: "./c.js"
	},
	output: {
		filename: "[name].js"
	},
	optimization: {
		concatenateModules: true,
		splitChunks: {
			chunks: "all",
			minSize: 0,
			cacheGroups: {
				default: false,
				defaultVendors: false,
				shared: {
					test: /(?:shared|barrel|umd)\.js$/,
					name: "shared",
					enforce: true
				}
			}
		}
	}
};
