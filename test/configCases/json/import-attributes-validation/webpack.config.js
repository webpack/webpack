"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	module: {
		rules: [
			{
				with: { mode: "raw" },
				type: "javascript/auto",
				use: require.resolve("./raw-loader")
			},
			{
				// a string condition matches as a prefix
				with: { type: "custom" },
				type: "javascript/auto",
				use: require.resolve("./raw-loader")
			},
			{
				// an empty condition matches only an empty value; the query keeps
				// this rule away from the imports here
				with: { type: "" },
				resourceQuery: /^\?never$/,
				type: "javascript/auto"
			},
			{
				// a file URL condition matches as its path, not as the URL
				with: { type: "file:///C:/url-type" },
				resourceQuery: /^\?never$/,
				type: "javascript/auto"
			}
		]
	}
};
