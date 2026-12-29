"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} target target
 * @param {{ node: boolean, hasOwn: boolean, chunkLoading: string }} expected expected defaults
 * @param {string=} directory directory of the browserslist config
 * @returns {Configuration} configuration
 */
const createConfig = (
	target,
	{ node, hasOwn, chunkLoading },
	directory = "."
) => ({
	context: path.join(__dirname, directory),
	entry: path.join(__dirname, "index.js"),
	target,
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("Test", ({ options }) => {
				expect(options.externalsPresets.node).toBe(node);
				expect(options.externalsPresets.web).toBe(!node);
				expect(options.output.environment.hasOwn).toBe(hasOwn);
				expect(options.output.chunkLoading).toBe(chunkLoading);
			});
		}
	]
});

module.exports = [
	// an explicit query ignores the config
	createConfig("browserslist:Node >= 18", {
		node: true,
		hasOwn: true,
		chunkLoading: "require"
	}),
	// a declared environment
	createConfig("browserslist:modern", {
		node: false,
		hasOwn: true,
		chunkLoading: "jsonp"
	}),
	// neither an environment nor a query reads the default environment
	createConfig("browserslist:missing", {
		node: false,
		hasOwn: false,
		chunkLoading: "jsonp"
	}),
	// an environment of the extended config, even when its name is a query too
	createConfig(
		"browserslist:node 18",
		{ node: false, hasOwn: true, chunkLoading: "jsonp" },
		"extends-environments"
	),
	// a query the extended config declares no environment for
	createConfig(
		"browserslist:node 20",
		{ node: true, hasOwn: true, chunkLoading: "require" },
		"extends-environments"
	),
	// an extended list of queries has no environments
	createConfig(
		"browserslist:node 18",
		{ node: true, hasOwn: true, chunkLoading: "require" },
		"extends-queries"
	)
];
