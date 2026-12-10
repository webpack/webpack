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

		// minified, the runtime module's banner comment is gone: match its code
		const loader = process.env.WEBPACK_TEST_MINIMIZE
			? /require\(["'`]fs["'`]\)\.readFile\([\s\S]*require\(["'`]vm["'`]\)\.runInThisContext\(/
			: /ReadFile \+ VM\.run chunk loading for javascript/;
		if (!loader.test(workerCode)) {
			throw new Error(
				"require('fs').readFile(...) and require('vm').runInThisContext were not found in the worker code for loading async chunks"
			);
		}
	}
};
