"use strict";

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = ["node", "async-node"].map((target, index) => ({
	target,
	entry: {
		base: { import: "./base.js", filename: `base/${index}.js?v=[contenthash]` },
		main: {
			import: "./index.js",
			dependOn: "base",
			filename: `main/${index}.js#main`
		}
	},
	node: { __filename: false },
	output: { filename: `[name]-${index}.js?v=1#runtime` },
	optimization: { runtimeChunk: "single" },
	plugins: [new DefinePlugin({ INDEX: index })]
}));
