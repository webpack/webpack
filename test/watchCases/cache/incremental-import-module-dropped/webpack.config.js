"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			},
			{
				test: /run\.js$/,
				use: path.resolve(__dirname, "run-loader.js")
			}
		]
	}
};
