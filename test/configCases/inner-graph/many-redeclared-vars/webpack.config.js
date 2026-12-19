"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	module: {
		rules: [
			{
				test: /redeclarations\.js$/,
				loader: require.resolve("./loader")
			}
		]
	},
	optimization: {
		innerGraph: true,
		minimize: false
	}
};
