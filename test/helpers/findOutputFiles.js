"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @param {{ output: { path: string } }} options options
 * @param {RegExp} regexp regexp
 * @param {string=} subpath path in output directory
 * @returns {string[]} files
 */
module.exports = function findOutputFiles(options, regexp, subpath) {
	const files = fs.readdirSync(
		subpath ? path.join(options.output.path, subpath) : options.output.path
	);

	// A minimized build writes `<asset>.LICENSE.txt` beside an asset: never a match.
	return files.filter(
		(file) => !file.endsWith(".LICENSE.txt") && regexp.test(file)
	);
};
