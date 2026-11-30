"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		new webpack.DefinePlugin({
			CONDITIONAL_REQUEST: "Math.random() > 2 ? './a.js' : './b.js'"
		})
	]
};
