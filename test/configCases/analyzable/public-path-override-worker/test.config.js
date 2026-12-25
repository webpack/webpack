"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// The case reads the url webpack generates.
	unminified: true,
	moduleScope(scope) {
		// `web` resolves no node builtin, and the case has to read what was emitted.
		scope.readBundle = (name) =>
			fs.readFileSync(path.join(scope.__STATS__.outputPath, name), "utf8");
		scope.Worker = class {
			terminate() {}
		};
	}
};
