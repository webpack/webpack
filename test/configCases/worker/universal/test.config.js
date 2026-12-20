"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	// The case reads the worker URLs webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.URL = URL;
		scope.fs = fs;
		scope.path = path;
	}
};
