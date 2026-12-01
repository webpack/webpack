"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {boolean} futureDefaults whether to enable `experiments.futureDefaults`
 * @returns {Configuration} configuration
 */
const config = (futureDefaults) => ({
	target: "web",
	output: {
		assetModuleFilename: "[name][ext]"
	},
	experiments: {
		futureDefaults
	},
	plugins: [
		new webpack.DefinePlugin({
			FUTURE_DEFAULTS: JSON.stringify(futureDefaults)
		})
	]
});

/** @type {Configuration[]} */
module.exports = [config(false), config(true)];
