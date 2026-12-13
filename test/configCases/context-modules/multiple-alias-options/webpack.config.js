"use strict";

const webpack = require("../../../../");

// the same fixture built once per variant
module.exports = [
	require("./multiple-alias.config"),
	require("./multiple-alias-2.config"),
	{
		...require("./multiple-alias-2.config"),
		plugins: [new webpack.ContextReplacementPlugin(/main$/g, "../override")]
	}
];
