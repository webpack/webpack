"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;

module.exports = {
	optimization: {
		chunkIds: "named",
		moduleIds: "named"
	},
	plugins: [
		new ModuleFederationPlugin({
			name: "container",
			library: { type: "commonjs-module" },
			filename: "container.js",
			exposes: ["./module"],
			remotes: {
				remote: "./container.js",
				invalid: "./invalid.js"
			}
		})
	]
};
