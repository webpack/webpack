"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		concatenateModules: false,
		minimize: false,
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /shared\.js$/,
					name: "shared",
					chunks: "all",
					minSize: 10
				}
			}
		}
	}
};
