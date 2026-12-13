"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;

module.exports = /** @type {import("../../../../").Configuration} */ ({
	output: {
		chunkFilename: "[id].js"
	},
	optimization: {
		chunkIds: "named",
		moduleIds: "named"
	},
	plugins: [
		new ModuleFederationPlugin({
			name: "container",
			library: { type: "commonjs-module" },
			filename: "container.js",
			exposes: ["./module", "./recover"],
			remotes: {
				remote: "./container.js",
				invalid: "./invalid.js"
			}
		})
	]
});
