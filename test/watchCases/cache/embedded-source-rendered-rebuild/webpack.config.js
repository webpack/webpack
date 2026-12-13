"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	experiments: { css: true },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	plugins: [
		// A renderer as a minimizer is: same output for the same input, so the
		// stylesheet's code generation is cached and restored on the next step.
		(compiler) => {
			compiler.hooks.compilation.tap("MarkerMinifier", (compilation) => {
				compilation.hooks.renderEmbeddedSource.tap(
					"MarkerMinifier",
					(source) =>
						new compiler.webpack.sources.RawSource(
							`/*!rendered*/${/** @type {string} */ (source.source())}`
						)
				);
			});
		}
	]
};
