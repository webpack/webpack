"use strict";

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} target target
 * @param {{ node: boolean, hasOwn: boolean, chunkLoading: string }} expected expected defaults
 * @returns {Configuration} configuration
 */
const createConfig = (target, { node, hasOwn, chunkLoading }) => ({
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
	})
];
