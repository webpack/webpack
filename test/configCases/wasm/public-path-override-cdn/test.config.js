"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.fs = fs;
		scope.path = path;
	}
};
