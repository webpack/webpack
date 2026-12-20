"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: { main: "./index.js", other: "./other.js" },
	output: { filename: "[name].js" },
	optimization: {
		splitChunks: {
			minSize: 0,
			cacheGroups: {
				shared: {
					test: /[\\/][ms]\.js$/,
					name: "shared",
					chunks: "initial",
					minChunks: 2,
					enforce: true
				}
			}
		}
	}
};
