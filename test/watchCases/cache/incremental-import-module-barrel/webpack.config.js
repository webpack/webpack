"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	entry: "./index.js",
	module: {
		rules: [
			{
				test: /generated\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			},
			{ test: /[\\/]barrel[\\/]/, sideEffects: false }
		]
	}
};
