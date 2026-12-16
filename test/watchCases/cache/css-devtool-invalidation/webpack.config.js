"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, WebpackOptionsNormalized } from "../../../../" */

/**
 * @param {string} name transition name
 * @param {WebpackOptionsNormalized["devtool"]} initial initial devtool
 * @param {WebpackOptionsNormalized["devtool"]} next devtool after restarting
 * @param {string=} template changed module filename template
 * @returns {Configuration} webpack configuration
 */
const createConfig = (name, initial, next, template) => ({
	name,
	mode: "development",
	target: "web",
	devtool: initial,
	experiments: { css: true },
	cache: { type: "filesystem" },
	// Parallel children share the output directory.
	output: { filename: `${name}.js`, clean: false },
	module: {
		rules: [
			{
				test: /\.css$/,
				type: "css/auto",
				parser: { exportType: "text" }
			}
		]
	},
	plugins: [
		(compiler) => {
			const changed = currentWatchStep.step === "1";
			compiler.options.devtool = changed ? next : initial;
			compiler.options.output.devtoolModuleFilenameTemplate =
				changed && template
					? template
					: "webpack://[namespace]/[resource-path]";
		}
	]
});

module.exports = [
	createConfig("inline-to-hidden", "source-map", "hidden-source-map"),
	createConfig("hidden-to-inline", "hidden-source-map", "source-map"),
	createConfig(
		"map-template",
		"source-map",
		"source-map",
		"webpack://custom/[resource-path]"
	),
	createConfig("nosources", "source-map", "nosources-source-map")
];
