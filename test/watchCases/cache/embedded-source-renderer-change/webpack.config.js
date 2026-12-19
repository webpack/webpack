"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	// WHY: cacheUnaffected assumes renderers never change within one watch session.
	cache: { type: "memory", cacheUnaffected: false },
	experiments: { css: true },
	module: {
		rules: [
			{ test: /\.css$/, type: "css/auto", parser: { exportType: "text" } }
		]
	},
	plugins: [
		// A renderer whose output and hash follow its marker, as a minimizer's do its
		// options; the marker changes while the stylesheet does not. It is a `/*!`
		// comment, which a minimizer rendering after this keeps.
		(compiler) => {
			const marker = () => ["first", "second"][Number(currentWatchStep.step)];
			compiler.hooks.compilation.tap("MarkerMinifier", (compilation) => {
				compilation.hooks.renderEmbeddedSource.tap(
					"MarkerMinifier",
					(source) =>
						new compiler.webpack.sources.RawSource(
							`/*!${marker()}*/${/** @type {string} */ (source.source())}`
						)
				);
				compilation.hooks.embeddedSourceHash.tap(
					"MarkerMinifier",
					(_module, hash) => hash.update(marker())
				);
			});
		}
	]
};
