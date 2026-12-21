"use strict";

const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {undefined} env test environment
 * @param {{ testPath: string }} options test options
 * @returns {Configuration[]} configurations
 */
module.exports = (env, { testPath }) =>
	["a", "b"].map((directory) => ({
		context: path.join(__dirname, directory),
		entry: "./entry.js",
		target: "node",
		devtool: "source-map",
		output: {
			path: path.join(testPath, directory),
			filename: "bundle.js"
		},
		node: {
			__dirname: false
		},
		resolve: {
			alias: {
				"ignored-module": false,
				"./ignored-local": false,
				"../ignored-parent": false
			}
		}
	}));
