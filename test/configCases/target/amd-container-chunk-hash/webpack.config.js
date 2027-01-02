"use strict";

const webpack = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * Creates a config for one AMD mode and container name.
 * @param {string} label output filename prefix
 * @param {NonNullable<Configuration["output"]>["library"]} library library options
 * @param {string=} entry entry request
 * @returns {Configuration} webpack configuration
 */
const makeConfig = (label, library, entry = "./index.js") => ({
	target: ["web", "es2020"],
	entry,
	externals: { "amd-external": "amd-async amd-module" },
	output: {
		filename: `${label}.[chunkhash].js`,
		library
	},
	plugins: [
		new webpack.BannerPlugin({
			raw: true,
			banner:
				"var stub = { define: function() { arguments[arguments.length - 1](); }, require: function(deps, fn) { fn(deps[0]); } };\n" +
				"var containerA = stub;\n" +
				"var containerB = stub;\n"
		})
	]
});

/** @type {Configuration[]} */
module.exports = [
	makeConfig("unnamed-a", { type: "amd", amdContainer: "containerA" }),
	makeConfig("unnamed-b", { type: "amd", amdContainer: "containerB" }),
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
	makeConfig("require-b", { type: "amd-require", amdContainer: "containerB" }),
	makeConfig(
		"external-a",
		{ type: "var", name: "myLib", amdContainer: "containerA" },
		"./external.js"
	),
	makeConfig(
		"external-b",
		{ type: "var", name: "myLib", amdContainer: "containerB" },
		"./external.js"
	)
];
