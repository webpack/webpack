"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /shared\.js$/,
					name: "shared",
					// decides by something no module holds, here the watch step
					chunks: () => currentWatchStep.step === "0",
					minSize: 0,
					enforce: true
				}
			}
		}
	}
};
