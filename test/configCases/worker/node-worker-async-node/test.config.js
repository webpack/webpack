"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle() {
		return "./bundle.js";
	},
	afterExecute(options) {
		const workerCode = fs.readFileSync(
			path.resolve(options.output.path, "./worker_js.bundle.js"),
			"utf8"
		);

		// a minimizer drops the runtime module's banner comment, so match its code
		const loader =
			/require\(["'`]fs["'`]\)\.readFile\([\s\S]*require\(["'`]vm["'`]\)\.runInThisContext\(/;
		if (!loader.test(workerCode)) {
			throw new Error(
				"require('fs').readFile(...) and require('vm').runInThisContext were not found in the worker code for loading async chunks"
			);
		}
	}
};
