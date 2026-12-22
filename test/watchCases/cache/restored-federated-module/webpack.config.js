"use strict";

const { ModuleFederationPlugin } = require("../../../../").container;

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "none",
	cache: { type: "filesystem" },
	target: "node",
	output: { filename: "[name].js" },
	plugins: [
		new ModuleFederationPlugin({
			name: "container",
			library: { type: "commonjs-module" },
			exposes: ["./exposed"],
			remotes: {
				container: ["./no-container.js", "./container.js"]
			},
			shared: {
				lib: {
					import: "./lib",
					shareKey: "lib",
					version: "1.2.0",
					requiredVersion: "^1.0.0"
				},
				"./lib2": {
					shareKey: "lib",
					version: "1.2.3"
				}
			}
		})
	]
};
