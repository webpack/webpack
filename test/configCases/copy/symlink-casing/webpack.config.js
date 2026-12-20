"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration, ConfigurationEnv } from "../../../../" */

const PLUGIN_NAME = "BuildLinkPlugin";

/**
 * Builds a link named like the bundle in other casing; links cannot be checked
 * out everywhere, so it is built next to the suite's output.
 * @param {string} source where the link is built
 * @returns {void}
 */
const buildTree = (source) => {
	fs.mkdirSync(source, { recursive: true });
	const link = path.join(source, "BUNDLE0.JS");
	try {
		fs.unlinkSync(link);
	} catch (_err) {
		// nothing was there
	}
	fs.writeFileSync(path.join(source, "other.txt"), "other");
	fs.symlinkSync("other.txt", link, "file");
};

/** @type {(env: ConfigurationEnv | undefined, argv: { testPath: string }) => Configuration} */
module.exports = (env, { testPath }) => {
	const source = `${testPath}-source`;
	return {
		output: {
			copy: [
				{
					from: path.join(source, "BUNDLE0.JS"),
					globOptions: { followSymlinks: false }
				}
			]
		},
		plugins: [
			(compiler) => {
				compiler.hooks.environment.tap(PLUGIN_NAME, () => buildTree(source));
			}
		]
	};
};
