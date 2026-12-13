"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [{ test: /tbody\.html$/, parser: { as: "tbody" } }]
	},
	experiments: {
		html: true
	},
	plugins: [
		// Marks the page with the context it was handed, as a minifier reads it.
		(compiler) => {
			compiler.hooks.compilation.tap("MarkContext", (compilation) => {
				compilation.hooks.renderEmbeddedSource.tap(
					"MarkContext",
					(source, info) =>
						info.type === "html"
							? new compiler.webpack.sources.RawSource(
									`<!--as:${info.as}-->${/** @type {string} */ (source.source())}`
								)
							: source
				);
			});
		}
	]
};
