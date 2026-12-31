"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	resolve: { extensions: [".js", ".txt"] },
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			}
		]
	}
};
