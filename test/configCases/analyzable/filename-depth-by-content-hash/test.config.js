"use strict";

const fs = require("fs");
const path = require("path");

/** @import { Configuration } from "../../../../" */

/**
 * @param {string} directory where to look
 * @param {string} name the file to find
 * @returns {string | undefined} its path from `directory`
 */
const find = (directory, name) => {
	for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
		if (entry.name === name) return name;
		const found =
			entry.isDirectory() && find(path.join(directory, entry.name), name);
		if (found) return `${entry.name}/${found}`;
	}
};

module.exports = {
	/**
	 * @param {number} i the index of the configuration
	 * @param {Configuration} options its options
	 * @returns {string} the bundle to run
	 */
	findBundle: (i, options) => {
		const { path: outputPath } =
			/** @type {NonNullable<Configuration["output"]>} */ (options.output);
		return `./${find(
			/** @type {string} */ (outputPath),
			`${options.name}.mjs`
		)}`;
	}
};
