"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

// A successful `test` moves `lastIndex` of a global or sticky regexp, so a
// second matching input used to be missed. Patterns match from index 0 for `y`.
/** @type {Configuration[]} */
module.exports = ["g", "y"].map((flags) => ({
	target: "node",
	externalsPresets: {
		node: false,
		nodeModules: { allowlist: [new RegExp("^allow-", flags)] }
	},
	externalsType: "commonjs",
	externals: new RegExp("^(?:fs|path)$", flags),
	module: {
		noParse: new RegExp(".*not-parsed-", flags)
	},
	optimization: {
		splitChunks: {
			cacheGroups: {
				split: {
					test: new RegExp(".*split-me-", flags),
					name: "split",
					chunks: "async",
					minSize: 0,
					enforce: true
				}
			}
		}
	},
	plugins: [
		new webpack.NormalModuleReplacementPlugin(
			new RegExp("^\\./replace-[ab]$", flags),
			"./replaced.js"
		),
		new webpack.ContextReplacementPlugin(
			/[/\\]ctx$/,
			new RegExp("^\\./[a-c]", flags)
		)
	]
}));
