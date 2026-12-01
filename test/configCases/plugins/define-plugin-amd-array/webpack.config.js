"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.DefinePlugin({
			DEPS: '["./a", "./b"]',
			MIXED: '["./a", Math.random() > 2 ? "./a" : "./b"]'
		})
	]
};
