"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	optimization: { nodeEnv: false },
	plugins: [
		new DefinePlugin({
			"process.env": { NODE_ENV: JSON.stringify("test") }
		})
	]
};
