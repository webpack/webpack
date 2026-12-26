"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	env: "jsdom",
	moduleScope(scope, options) {
		// Lets the test read what the build emitted.
		const { path: outputPath } = options.output;
		scope.window.__outputFiles__ = () => fs.readdirSync(outputPath);
		scope.window.__readOutput__ = (file) =>
			fs.readFileSync(path.join(outputPath, file), "utf8");
		// Counts reloads, so the test can tell the page asked for one.
		scope.window.location.reload = () => {
			scope.window.location.__reloadCount__ =
				(scope.window.location.__reloadCount__ || 0) + 1;
		};
	}
};
