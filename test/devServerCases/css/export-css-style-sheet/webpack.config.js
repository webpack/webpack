"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	experiments: { css: true },
	module: {
		rules: [
			{
				test: /\.css$/,
				type: "css/auto",
				parser: { exportType: "css-style-sheet" }
			}
		]
	}
};
