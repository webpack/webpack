"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.fs = fs;
		scope.path = path;
	},
	findBundle(index, options) {
		const dir = /** @type {string} */ (options.output.path);
		const names = fs.readdirSync(dir);
		return [
			`./${names.find((name) => !name.endsWith(".LICENSE.txt") && name.startsWith("runtime."))}`,
			`./${names.find((name) => name.startsWith("main.") && name.endsWith(".mjs"))}`
		];
	}
};
