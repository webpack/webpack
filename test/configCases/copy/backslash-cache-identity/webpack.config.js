"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

const PLUGIN_NAME = "BuildTreePlugin";

/**
 * Builds two files whose paths only differ by `/` and `\`, which cannot be
 * checked out on Windows, so the tree is built next to the suite's output.
 * @param {string} source where the tree is built
 * @returns {void}
 */
const buildTree = (source) => {
	fs.mkdirSync(path.join(source, "a"), { recursive: true });
	fs.writeFileSync(path.join(source, "a", "b.txt"), "slash");
	fs.writeFileSync(path.join(source, "a\\b.txt"), "backslash");
};

/** @type {(env: ConfigurationEnv | undefined, argv: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => {
	const source = `${testPath}-source`;
	return {
		output: {
			copy: [{ from: source }]
		},
		plugins: [
			(compiler) => {
				compiler.hooks.environment.tap(PLUGIN_NAME, () => buildTree(source));
			}
		]
	};
};
