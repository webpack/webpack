"use strict";

const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	resolve: {
		alias: {
			ignored: false
		}
	},
	plugins: [new webpack.ContextReplacementPlugin(/main$/g, "../override")]
};
