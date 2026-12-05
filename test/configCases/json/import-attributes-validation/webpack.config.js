"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	module: {
		rules: [
			{
				with: { mode: "raw" },
				type: "javascript/auto",
				use: require.resolve("./raw-loader")
			}
		]
	}
};
