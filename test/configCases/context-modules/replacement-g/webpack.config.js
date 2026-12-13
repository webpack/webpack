"use strict";

const webpack = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	plugins: [
		new webpack.ContextReplacementPlugin(/folder$/g, (context) => {
			// beforeResolve has no resolved resource yet
			if ("resource" in context) context.resource = "./sub";
		})
	]
};
