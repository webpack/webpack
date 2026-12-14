"use strict";

module.exports = {
	mode: "development",
	devtool: false,
	output: {
		cssChunkFilename: "[name]%50.[contenthash].css"
	},
	experiments: {
		css: true
	}
};
