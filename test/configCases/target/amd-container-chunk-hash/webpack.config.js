"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * Creates a config for one AMD mode and container name.
 * @param {string} label output filename prefix
 * @param {NonNullable<Configuration["output"]>["library"]} library library options
 * @returns {Configuration} webpack configuration
 */
const makeConfig = (label, library) => ({
	output: {
		filename: `${label}.[chunkhash].js`,
		library
	},
	plugins: [
		new webpack.BannerPlugin({
			raw: true,
			banner:
				"var stub = { define: function(_n, _d, fn) { fn(); }, require: function(_d, fn) { fn(); } };\n" +
				"var containerA = stub;\n" +
				"var containerB = stub;\n"
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	makeConfig("named-a", {
		type: "amd",
		name: "myLib",
		amdContainer: "containerA"
	}),
	makeConfig("named-b", {
		type: "amd",
		name: "myLib",
		amdContainer: "containerB"
	}),
	makeConfig("require-a", { type: "amd-require", amdContainer: "containerA" }),
	makeConfig("require-b", { type: "amd-require", amdContainer: "containerB" })
];
