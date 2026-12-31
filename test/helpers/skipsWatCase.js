"use strict";

// cspell:word wabt

// WORKAROUND(wast-loader): on Node.js 16 and 18 builds that use it timed out in
// about one CI job of eight, late in a long Jest process. Its 2018 `wabt` is the
// likely cause, not proven; drop this with either version or once it is fixed.

const fs = require("fs");
const path = require("path");

const isAffected = /^v1[68]\./.test(process.version);

/**
 * Whether a directory holds a `.wat` file.
 * @param {string} directory the directory
 * @returns {boolean} true, when it does at any depth
 */
const hasWat = (directory) =>
	fs
		.readdirSync(directory, { withFileTypes: true })
		.some((entry) =>
			entry.isDirectory()
				? hasWat(path.join(directory, entry.name))
				: entry.name.endsWith(".wat")
		);

/**
 * Whether a case runs `wast-loader`. A `test/cases/` case has no configuration,
 * and its template applies the loader to every `.wat` file.
 * @param {string} directory the case's directory
 * @returns {boolean} true, when it does
 */
const usesWastLoader = (directory) => {
	const configPath = path.join(directory, "webpack.config.js");
	return fs.existsSync(configPath)
		? fs.readFileSync(configPath, "utf8").includes("wast-loader")
		: hasWat(directory);
};

/**
 * Whether to skip a case because this Node.js version can stall building it.
 * @param {string} directory the case's directory
 * @returns {boolean} true, when the case must not run
 */
module.exports = function skipsWatCase(directory) {
	return isAffected && usesWastLoader(directory);
};
