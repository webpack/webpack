"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	findBundle() {
		return ["main.mjs"];
	},
	moduleScope(scope) {
		scope.fs = fs;
		scope.path = path;
	}
};
