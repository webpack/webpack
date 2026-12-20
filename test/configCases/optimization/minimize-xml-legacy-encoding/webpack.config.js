"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "production",
	optimization: {
		minimize: true,
		minimizer: ["..."],
		minimizeOptions: { xml: {} }
	},
	module: {
		rules: [
			{
				test: /source\.bin$/,
				type: "asset/resource",
				generator: { filename: "legacy.svg" }
			}
		]
	}
};
