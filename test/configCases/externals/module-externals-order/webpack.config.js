"use strict";

const path = require("path");

const { DefinePlugin } = require("../../../../");

/** @import { Configuration } from "../../../../" */

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @returns {Configuration} config
 */
const config = (concatenateModules) => {
	const filename = `bundle${concatenateModules ? 0 : 1}.mjs`;
	return {
		target: "node",
		mode: "production",
		devtool: false,
		output: {
			module: true,
			filename
		},
		externalsType: "module",
		externals: ["node:os", "node:fs"],
		optimization: { concatenateModules, minimize: false },
		plugins: [
			(compiler) => {
				const bundle = path.join(
					/** @type {string} */ (compiler.options.output.path),
					filename
				);
				new DefinePlugin({ BUNDLE: JSON.stringify(bundle) }).apply(compiler);
			}
		]
	};
};

module.exports = [config(true), config(false)];
