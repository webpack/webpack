"use strict";

/** @import { Configuration } from "../../../../../" */

/** @type {Configuration} */
module.exports = {
	target: "web",
	mode: "production",
	output: {
		pathinfo: false
	},
	optimization: {
		minimize: {
			css: {
				extractComments: false,
				// One option says which comments survive: this pattern stands in for
				// the banner rule, so a `/*!` banner it does not name goes with the
				// rest — as the JavaScript minifier's `format.comments` does.
				comments: /keep:/
			}
		},
		// `"..."` keeps the default minimizer, which is what reads
		// `optimization.minimize.css` and hands it to `cssMinify`.
		minimizer: ["..."]
	},
	experiments: {
		css: true
	}
};
