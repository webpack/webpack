"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	target: "node",
	entry: {
		bundle0: {
			import: "./index.js",
			layer: "app"
		}
	},
	module: {
		rules: [
			{
				test: /other\.js$/,
				layer: "other-layer"
			}
		]
	},
	performance: {
		hints: "warning",
		unusedConfig: true
	},
	externals: [
		{
			// Normal externals alongside byLayer
			os: "commonjs os",
			"unused-normal": "commonjs unused-normal",
			// Object byLayer: active layers, shared external across layers,
			// unused external in an active layer, and an unused layer
			byLayer: {
				app: {
					path: "commonjs path",
					shared: "commonjs os",
					"unused-in-layer": "commonjs unused-in-layer"
				},
				"other-layer": {
					shared: "commonjs os",
					url: "commonjs url"
				},
				"unused-layer": {
					"never-used-layer-ext": "commonjs never-used-layer-ext"
				}
			}
		},
		{
			// Function byLayer: decides dynamically per layer, so "byLayer" itself
			// must not be reported as an external request.
			byLayer: (layer) => (layer === "app" ? { fs: "commonjs fs" } : undefined)
		}
	]
};
