"use strict";

module.exports = /** @type {import("../../../../").Configuration} */ ({
	mode: "development",
	target: "web",
	devtool: false,
	cache: { type: "memory" },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	experiments: { css: true }
});
