"use strict";

const MinimizerPlugin = require("minimizer-webpack-plugin");
const jsMinify = require("../../../../../lib/javascript/js-minify");

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	// Has `import()`, an ES2020 feature, but no ES2020 syntax.
	target: "browserslist:chrome 70",
	output: { filename: "bundle0.js" },
	optimization: {
		minimize: true,
		minimizer: [
			// No `ecma`: the plugin reads it off `output.environment`.
			new MinimizerPlugin({
				// Keep coverage counters in the process running the tests.
				parallel: false,
				minify: jsMinify,
				extractComments: false,
				minimizerOptions: { compress: { passes: 2 } }
			})
		]
	}
};
